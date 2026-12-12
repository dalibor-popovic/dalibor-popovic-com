export const sheets = [
  { title: 'Full Stack', tools: [], stock: '#fff6dc' },
  {
    title: 'Backend',
    tools: ['C# / .NET', 'Node.js', 'NestJS'],
    stock: '#f8dfc5',
  },
  {
    title: 'Frontend',
    tools: ['React', 'Vue.js', 'Angular'],
    stock: '#dce7d6',
  },
  {
    title: 'Databases',
    tools: ['SQL Server', 'PostgreSQL', 'SQLite'],
    stock: '#f6e7be',
  },
  {
    title: 'BaaS',
    tools: ['Convex', 'Firebase', 'Supabase'],
    stock: '#d9e6de',
  },
  { title: 'Cloud', tools: ['Azure', 'Cloudflare'], stock: '#fff1ce' },
];

export type Artwork = { mountain: HTMLImageElement; icons: HTMLImageElement };

// Fit individual woodblock letters to the print area, including their ink overhang.
function headline(
  ctx: CanvasRenderingContext2D,
  text: string,
  top: number,
  height: number,
) {
  const advance = 1020 / text.length;
  [...text].forEach((letter, i) => {
    const m = ctx.measureText(letter);
    ctx.save();
    ctx.translate(90 + advance * (i + 0.5), top + height / 2);
    ctx.rotate([-0.036, 0.021, -0.019, 0.032, -0.012][i % 5]);
    ctx.scale(
      (advance - 15) / (m.actualBoundingBoxRight + m.actualBoundingBoxLeft),
      height / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent),
    );
    ctx.fillText(
      letter,
      (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
      (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    );
    ctx.restore();
  });
}

function seam(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.setLineDash([20, 16]);
  const outline = new Path2D();
  outline.roundRect(36, 36, 1128, 1368, 58);
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#48260942';
  ctx.stroke(outline);
  ctx.translate(0, -3);
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#fffdf2';
  ctx.stroke(outline);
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
  const { title, tools, stock } = sheets[index];
  const pine = style.getPropertyValue('--pine').trim();
  const rust = style.getPropertyValue('--rust').trim();
  ctx.fillStyle = stock;
  ctx.fillRect(0, 0, 1200, 1440);
  ctx.fillStyle = index % 2 ? rust : pine;
  ctx.font = `900 300px ${sans}`;
  if (!index) {
    headline(ctx, 'FULL', 93, 318);
    ctx.fillStyle = rust;
    ctx.beginPath();
    ctx.arc(745, 656, 208, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(mountain, 86, 541, 1028, 421);
    headline(ctx, 'STACK', 990, 268);
  } else {
    headline(ctx, title.toUpperCase(), 105, 250);
    ctx.drawImage(icons, 0, 520 * (index - 1), 1000, 520, 208, 380, 784, 408);
    ctx.font = `800 110px ${sans}`;
    ctx.letterSpacing = '-5px';
    tools.forEach((tool, i) => {
      const y = (tools.length === 2 ? 1010 : 940) + 148 * i;
      ctx.fillStyle = rust;
      ctx.fill(
        new Path2D(
          `M105 ${y - 46}l34 -8 -9 -35 32 22 23 -32 1 38 36 -4 -32 26 21 28 -38 -12 -13 34 -9 -38 -37 9 25 -24Z`,
        ),
      );
      ctx.fillStyle = pine;
      ctx.fillText(tool, 260, y, 800);
    });
  }
  ctx.fillStyle = pine;
  ctx.fillRect(96, 1292, 1008, 6);
  ctx.font = `750 48px ${mono}`;
  ctx.letterSpacing = '2px';
  ctx.fillText(`0${index + 1} / 0${sheets.length}    TECH STACK`, 100, 1362);
  ctx.fillStyle = rust;
  ctx.beginPath();
  ctx.arc(358, 1344, 16, 0, Math.PI * 2);
  ctx.fill();
  seam(ctx);
  return paper;
}
