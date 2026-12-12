'use client';

import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const links = [
  { id: 'overview', label: 'Overview' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Get in touch' },
];

export default function PortfolioFrame({
  children,
  contactIcon,
}: {
  children: ReactNode;
  contactIcon: ReactNode;
}) {
  const [menu, setMenu] = useState<'closed' | 'open' | 'closing'>('closed');
  const open = menu === 'open';
  const [active, setActive] = useState('overview');
  const page = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const destination = useRef<string | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id)!)
      .reverse();
    const mobile = window.matchMedia('(max-width: 760px)');
    function updateSection() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const section = sections.find(
        (element) =>
          element.offsetTop <= window.scrollY + window.innerHeight / 3,
      );
      setActive(atEnd ? 'contact' : (section?.id ?? 'overview'));
    }
    function closeMenu() {
      setMenu('closed');
    }
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    mobile.addEventListener('change', closeMenu);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
      mobile.removeEventListener('change', closeMenu);
    };
  }, []);

  useEffect(() => {
    if (menu === 'closed') {
      const id = destination.current;
      destination.current = null;
      if (!id) return;
      if (id === 'toggle') {
        toggle.current?.focus({ preventScroll: true });
        return;
      }
      // Restore native scrolling and upright geometry before following the link.
      const target = document.getElementById(id)!;
      if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      target.focus({ preventScroll: true });
      target.scrollIntoView();
      return;
    }
    if (menu !== 'open') return;
    close.current?.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenu('closing');
    }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [menu]);

  function openMenu() {
    // Stop any smooth anchor scroll before locking the viewport.
    window.scrollTo({ top: window.scrollY, behavior: 'instant' });
    // Pivot at the visible corner, even halfway through the long sticker track.
    page.current!.style.transformOrigin = `0 ${window.scrollY}px`;
    destination.current = 'toggle';
    setMenu('open');
  }

  return (
    <MotionConfig reducedMotion='user'>
      <aside
        id='mobile-menu'
        className='menu-panel'
        role='dialog'
        aria-modal='true'
        aria-label='Site navigation'
        hidden={menu === 'closed'}
        inert={!open}
      >
        <button
          className='dismiss-page'
          onClick={() => setMenu('closing')}
          tabIndex={-1}
          aria-label='Dismiss menu'
        />
        <button
          ref={close}
          className='menu-close'
          onClick={() => setMenu('closing')}
          aria-label='Close menu'
        >
          <svg
            width='28'
            height='28'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            aria-hidden='true'
          >
            <path d='M5 5l14 14M19 5 5 19' />
          </svg>
        </button>
        <nav aria-label='Mobile'>
          {links.map(({ id, label }, index) => (
            <motion.a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              initial={false}
              animate={{ opacity: open ? 1 : 0, x: open ? 0 : -16 }}
              transition={{
                duration: reduced ? 0 : 0.2,
                delay: open && !reduced ? 0.07 + index * 0.045 : 0,
              }}
              onClick={(event) => {
                event.preventDefault();
                destination.current = id;
                setMenu('closing');
              }}
            >
              <span className='mono' aria-hidden='true'>
                0{index + 1}
              </span>
              {label}
            </motion.a>
          ))}
        </nav>
      </aside>

      <motion.div
        ref={page}
        id='overview'
        tabIndex={-1}
        inert={menu !== 'closed'}
        aria-hidden={open}
        initial={false}
        animate={{ x: open ? '81vw' : '0vw', rotate: open && !reduced ? 8 : 0 }}
        transition={{
          duration: reduced ? 0 : 0.38,
          ease: [0.22, 0.8, 0.26, 1],
        }}
        onAnimationComplete={() => {
          if (menu === 'closing') setMenu('closed');
        }}
      >
        <header>
          <div className='wrap header-bar'>
            <a className='logo' href='#overview' aria-label='Dalibor Popovic, home'>
              <span className='keycap' aria-hidden='true'>D</span>
              <span className='keycap' aria-hidden='true'>P</span>
            </a>
            <motion.button
              ref={toggle}
              type='button'
              className='menu-toggle'
              aria-label='Open menu'
              aria-expanded={open}
              aria-controls='mobile-menu'
              whileTap={{ scale: 0.92 }}
              onClick={openMenu}
            >
              <svg
                width='27'
                height='27'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                aria-hidden='true'
              >
                <path d='M2 6h20M2 12h20M8 18h14' />
              </svg>
            </motion.button>
            <nav aria-label='Main'>
              {links.map(({ id, label }) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  className={id === 'contact' ? 'keycap contact' : undefined}
                  aria-current={active === id ? 'location' : undefined}
                  whileTap={id === 'contact' ? undefined : { scale: 0.97 }}
                >
                  {label}
                  {id === 'contact' && contactIcon}
                  {active === id && id !== 'contact' && (
                    <motion.span
                      className='nav-marker'
                      layoutId='nav-marker'
                      transition={{ duration: 0.22 }}
                    />
                  )}
                </motion.a>
              ))}
            </nav>
          </div>
        </header>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
