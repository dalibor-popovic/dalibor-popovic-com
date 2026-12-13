export const sheets = [
  { title: 'Full Stack', tools: [] },
  { title: 'Backend', tools: ['C# / .NET', 'Node.js', 'NestJS'] },
  { title: 'Frontend', tools: ['React', 'Vue.js', 'Angular'] },
  { title: 'Databases', tools: ['SQL Server', 'PostgreSQL', 'SQLite'] },
  { title: 'BaaS', tools: ['Convex', 'Firebase', 'Supabase'] },
  { title: 'Cloud', tools: ['Azure', 'Cloudflare'] },
];

export type Artwork = { mountain: HTMLImageElement; icons: HTMLImageElement };

// Scale the whole word so the tilted letters keep their natural proportions.
function headline(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerY: number,
  maxHeight: number,
) {
  const letters = [...text];
  const widths = letters.map((letter) => ctx.measureText(letter).width);
  const width = widths.reduce((total, w) => total + w);
  const height = ctx.measureText('H').actualBoundingBoxAscent;
  const scale = Math.min(1000 / width, maxHeight / height);
  ctx.save();
  ctx.translate(600 - (width * scale) / 2, centerY);
  ctx.scale(scale, scale);
  letters.forEach((letter, i) => {
    ctx.save();
    ctx.translate(widths[i] / 2, 0);
    ctx.rotate([-0.036, 0.021, -0.019, 0.032, -0.012][i % 5]);
    ctx.fillText(letter, -widths[i] / 2, height / 2);
    ctx.restore();
    ctx.translate(widths[i], 0);
  });
  ctx.restore();
}

function brick(ctx: CanvasRenderingContext2D, y: number, color: string) {
  ctx.save();
  ctx.translate(172, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-36, -37, 26, 20, 4);
  ctx.roundRect(10, -37, 26, 20, 4);
  ctx.roundRect(-49, -22, 98, 57, 7);
  ctx.fill();
  ctx.restore();
}

export function printSheet(index: number, { mountain, icons }: Artwork) {
  const paper = document.createElement('canvas');
  paper.width = 1200;
  paper.height = 1440;
  const ctx = paper.getContext('2d')!;
  const style = getComputedStyle(document.body);
  const sans = style.getPropertyValue('--font-geist-sans');
  const mono = style.getPropertyValue('--font-geist-mono');
  const { title, tools } = sheets[index];
  const ink = style.getPropertyValue('--ink').trim();
  const blue = style.getPropertyValue('--blue').trim();
  const red = style.getPropertyValue('--red').trim();
  const yellow = style.getPropertyValue('--yellow').trim();
  ctx.fillStyle = style.getPropertyValue('--paper').trim();
  ctx.fillRect(0, 0, 1200, 1440);
  ctx.fillStyle = index % 2 ? red : blue;
  ctx.font = `900 300px ${sans}`;
  ctx.letterSpacing = '-4px';
  if (!index) {
    headline(ctx, 'FULL', 255, 280);
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.arc(745, 641, 208, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(mountain, 108, 500, 984, 435);
    ctx.fillStyle = red;
    headline(ctx, 'STACK', 1082, 194);
  } else {
    headline(ctx, title.toUpperCase(), 219, 174);
    ctx.drawImage(icons, 0, 520 * (index - 1), 1000, 520, 200, 355, 800, 416);
    ctx.font = `680 110px ${sans}`;
    ctx.fillStyle = ink;
    const colors = [blue, yellow, red];
    tools.forEach((tool, i) => {
      const y = 1055 + (i - (tools.length - 1) / 2) * 145;
      brick(ctx, y - 39, colors[i]);
      ctx.fillText(tool, 264, y, 810);
    });
  }
  ctx.strokeStyle = style.getPropertyValue('--line').trim();
  ctx.lineWidth = 6;
  ctx.setLineDash([18, 16]);
  ctx.beginPath();
  ctx.roundRect(36, 36, 1128, 1368, 58);
  ctx.moveTo(108, 1260);
  ctx.lineTo(1092, 1260);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = `600 52px ${mono}`;
  ctx.letterSpacing = '2px';
  ctx.fillText(`0${index + 1} / 0${sheets.length}`, 108, 1350);
  ctx.fillText('TECH STACK', 440, 1350);
  ctx.fillStyle = red;
  ctx.beginPath();
  ctx.arc(388, 1331, 15, 0, Math.PI * 2);
  ctx.fill();
  return paper;
}
