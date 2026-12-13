'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { printSheet, sheets } from './sheets';
import type { createRenderer } from './paper-renderer';

const last = sheets.length - 1;

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Belgrade',
      timeStyle: 'medium',
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className='location'>
      <svg
        width='21'
        height='21'
        viewBox='0 0 24 24'
        stroke='currentColor'
        strokeWidth='1.45'
        fill='none'
        aria-hidden='true'
      >
        <circle cx='12' cy='12' r='9.5' />
        <ellipse cx='12' cy='12' rx='4.5' ry='9.5' />
        <path d='M3 9h18M3 15h18' />
      </svg>
      Belgrade, Serbia <time className='mono'>{time}</time>
    </div>
  );
}

function scrollRange(track: HTMLElement) {
  const stage = track.children[0];
  // Layout offsets stay stable while the mobile menu tilts the page.
  const start =
    track.offsetTop - window.scrollY - parseFloat(getComputedStyle(stage).top);
  const step = (track.offsetHeight - stage.clientHeight) / last;
  return { start, step };
}

function scrollToSheet(section: HTMLElement, index: number) {
  const { start, step } = scrollRange(section);
  window.scrollTo({
    top: window.scrollY + start + index * step,
    behavior: 'instant',
  });
}

export default function PaperStack({ children }: { children: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const papers = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const preview = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = track.current!;
    const stack = papers.current!;
    const surface = canvas.current!;
    const still = preview.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: ReturnType<typeof createRenderer> = null;
    let position = 0;
    let target = 0;
    let offset = 0;
    let hover = 0;
    let lift = 0;
    let drag: { x: number; y: number; index: number; id: number } | undefined;
    let moved = false;
    let wheelDirection = 0;
    let wheelUntil = 0;
    let touch: Touch | undefined;
    let swiped = false;
    let lastTime = 0;
    let frame = 0;
    let settleTimer = 0;
    let disposed = false;
    let printed = -1;
    const artwork = { mountain: new Image(), icons: new Image() };
    artwork.mountain.src = '/summit.webp';
    artwork.icons.src = '/stickers.svg';
    let ready = false;

    function draw(time: number) {
      frame = 0;
      const elapsed = Math.min(32, time - lastTime);
      lastTime = time;
      const ease = motion.matches
        ? 1
        : 1 - Math.exp(-elapsed / (drag ? 25 : 320));
      position =
        Math.abs(target - position) > 1.5
          ? target
          : position + (target - position) * ease;
      hover += (lift - hover) * ease;
      if (Math.abs(target - position) < 0.001) position = target;
      if (Math.abs(lift - hover) < 0.001) hover = lift;
      if (position !== target || hover !== lift) update();
      const current = Math.round(position);
      setActive(current);
      if (renderer) {
        renderer.draw(
          motion.matches ? current : position,
          motion.matches ? 0 : hover,
        );
        still.hidden = true;
      } else if (ready && current !== printed) {
        const paper = printSheet(current, artwork);
        still.getContext('2d')!.drawImage(paper, 0, 0);
        printed = current;
      }
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function onScroll() {
      if (drag && moved) return;
      const { start, step } = scrollRange(section);
      const next = Math.max(0, Math.min(last, -start / step));
      // Finish the curl when scrolling stops, without changing the scroll position.
      if (next !== offset)
        target =
          next > offset ? Math.max(next, target) : Math.min(next, target);
      offset = next;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        target = Math.round(offset);
        update();
      }, 180);
      update();
    }

    function peel(direction: number) {
      const { start, step } = scrollRange(section);
      // Allow for fractional scroll positions at the two ends of the sticky stage.
      if (start > 1 || -start > last * step + 1) return false;
      const next = Math.round(-start / step) + direction;
      if (next < 0 || next > last) return false;
      scrollToSheet(section, next);
      return true;
    }

    function onWheel(event: WheelEvent) {
      if (
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        drag ||
        section.closest('[inert]')
      )
        return;

      // Consume the whole momentum tail, even when this peel reaches the last sheet.
      const direction = Math.sign(event.deltaY);
      if (direction !== wheelDirection || event.timeStamp > wheelUntil) {
        if (!peel(direction)) return;
        wheelDirection = direction;
      }
      wheelUntil = event.timeStamp + 180;
      event.preventDefault();
    }

    function startSwipe(event: TouchEvent) {
      touch = event.touches.length === 1 ? event.touches[0] : undefined;
      swiped = false;
    }

    function onSwipe(event: TouchEvent) {
      if (!event.cancelable || event.defaultPrevented || event.touches.length > 1)
        return;
      if (touch) {
        // Short swipes can reach touchend without a single touchmove.
        const current = event.changedTouches[0];
        const dx = touch.clientX - current.clientX;
        const dy = touch.clientY - current.clientY;
        if (Math.hypot(dx, dy) < 6) return;
        touch = undefined;
        if (Math.abs(dy) <= Math.abs(dx) || (drag && moved)) return;
        swiped = peel(Math.sign(dy));
        if (swiped && drag) {
          drag = undefined;
          moved = true;
        }
      }
      if (swiped) event.preventDefault();
    }

    function startDrag(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      moved = false;
      drag = {
        x: event.clientX,
        y: event.clientY,
        index: Math.round(position),
        id: event.pointerId,
      };
      stack.setPointerCapture(event.pointerId);
    }

    function move(event: PointerEvent) {
      if (!event.isPrimary) return;
      const rect = stack.getBoundingClientRect();
      if (drag) {
        const dx = drag.x - event.clientX;
        const dy = drag.y - event.clientY;
        if (!moved && Math.hypot(dx, dy) < 6) return;
        if (
          event.pointerType === 'touch' &&
          !moved &&
          Math.abs(dy) > Math.abs(dx)
        )
          return;
        moved = true;
        window.clearTimeout(settleTimer);
        const delta = Math.max(
          -1,
          Math.min(1, (dx + 0.65 * dy) / (rect.width * 0.85)),
        );
        target = Math.max(0, Math.min(last, drag.index + delta));
        lift = 0;
      } else if (event.pointerType === 'mouse') {
        const distance = Math.hypot(
          event.clientX - rect.right,
          event.clientY - rect.bottom,
        );
        lift = Math.max(0, 1 - distance / (0.7 * rect.width));
      }
      update();
    }

    function leave() {
      lift = 0;
      update();
    }

    function endDrag(event: PointerEvent) {
      if (event.pointerId !== drag?.id) return;
      const { index } = drag;
      drag = undefined;
      if (event.type === 'pointercancel') {
        onScroll();
      } else if (moved) {
        const delta = target - index;
        const commit = Math.abs(delta) >= 0.3;
        target = index + (commit ? Math.sign(delta) : 0);
        offset = target;
        scrollToSheet(section, target);
      }
      leave();
    }

    function suppressDragClick(event: MouseEvent) {
      if (moved && event.detail) event.stopPropagation();
    }

    async function init() {
      await Promise.all([
        artwork.mountain.decode(),
        artwork.icons.decode(),
        document.fonts.ready,
      ]);
      if (disposed) return;
      ready = true;
      onScroll();
      const { createRenderer } = await import('./paper-renderer');
      if (disposed) return;
      renderer = createRenderer(surface, artwork);
      update();
    }
    init();
    const controller = new AbortController();
    const { signal } = controller;
    stack.addEventListener('pointerdown', startDrag, { signal });
    stack.addEventListener('pointermove', move, { signal });
    stack.addEventListener('pointerleave', leave, { signal });
    stack.addEventListener('pointerup', endDrag, { signal });
    stack.addEventListener('pointercancel', endDrag, { signal });
    stack.addEventListener('click', suppressDragClick, { signal });
    section.addEventListener('touchstart', startSwipe, { passive: true, signal });
    section.addEventListener('touchmove', onSwipe, { passive: false, signal });
    section.addEventListener('touchend', onSwipe, { passive: false, signal });
    window.addEventListener('wheel', onWheel, { passive: false, signal });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    motion.addEventListener('change', update);
    return () => {
      disposed = true;
      controller.abort();
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      renderer?.dispose();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      motion.removeEventListener('change', update);
    };
  }, []);

  function goTo(index: number) {
    scrollToSheet(track.current!, index);
  }

  return (
    <section
      className='track'
      ref={track}
      style={{ '--steps': last } as CSSProperties}
      aria-label='Introduction and technology stack'
    >
      <div className='stage'>
        <div className='wrap hero'>
          <div className='hero-main'>
            {children}
            <div className='scene'>
              <div className='sr-only'>
                <h2>Technology stack</h2>
                <ul>
                  {sheets.slice(1).map(({ title, tools }) => (
                    <li key={title}>{title}: {tools.join(', ')}</li>
                  ))}
                </ul>
              </div>
              <button
                ref={papers}
                className='papers'
                onClick={() => goTo(active === last ? 0 : active + 1)}
                aria-label={
                  active === last
                    ? 'Return to stack cover'
                    : 'Peel to next technology sheet'
                }
              >
                <span className='sheet base' />
                <span className='sheet accent' />
                <span className='sheet divider' />
                <span className='sheet page-behind' />
                <canvas
                  className='sheet still'
                  width='1200'
                  height='1440'
                  ref={preview}
                />
                <canvas className='three' ref={canvas} />
              </button>
              <p className='sr-only' role='status'>
                {[sheets[active].title, ...sheets[active].tools].join(' · ')}
              </p>
            </div>
          </div>
          <div className='rail'>
            <LocalTime />
            <button
              className='scroll-hint mono'
              onClick={() => {
                if (active === last)
                  document.getElementById('work')!.scrollIntoView();
                else goTo(active + 1);
              }}
            >
              <svg
                width='18'
                height='25'
                viewBox='0 0 18 25'
                fill='none'
                aria-hidden='true'
              >
                <rect
                  x='1.5'
                  y='1.5'
                  width='15'
                  height='22'
                  rx='7.5'
                  stroke='currentColor'
                  strokeWidth='1.5'
                />
                <path
                  d='M9 7v4'
                  stroke='var(--red)'
                  strokeWidth='2.2'
                  strokeLinecap='round'
                />
              </svg>
              {active === last ? (
                'Scroll to work'
              ) : (
                <span>
                  Scroll <span className='drag-hint'>or drag </span>to peel
                </span>
              )}
            </button>
            <div
              className='controls'
              role='group'
              aria-label='Technology sheets'
            >
              <button
                className='keycap'
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label='Previous sheet'
              >
                <svg
                  width='22'
                  height='22'
                  viewBox='0 0 24 24'
                  fill='none'
                  aria-hidden='true'
                >
                  <path
                    d='M21 12H3m7-7-7 7 7 7'
                    stroke='currentColor'
                    strokeWidth='1.7'
                  />
                </svg>
              </button>
              <div className='progress'>
                {sheets.map((sheet, index) => (
                  <button
                    key={sheet.title}
                    aria-label={`Show ${sheet.title}`}
                    aria-pressed={active === index}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
              <button
                className='keycap'
                onClick={() => goTo(active + 1)}
                disabled={active === last}
                aria-label='Next sheet'
              >
                <svg
                  width='22'
                  height='22'
                  viewBox='0 0 24 24'
                  fill='none'
                  aria-hidden='true'
                >
                  <path
                    d='M3 12h18m-7-7 7 7-7 7'
                    stroke='currentColor'
                    strokeWidth='1.7'
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
