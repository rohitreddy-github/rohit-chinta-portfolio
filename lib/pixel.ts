/**
 * Turns an ASCII pixel map into a single SVG path ("X" = filled pixel).
 * Used for the RNRC monogram, pixel icons and illustrations so that every
 * glyph is crisp, tiny and needs no image request.
 */
export function pixelPath(rows: readonly string[], offsetX = 0, offsetY = 0): string {
  let d = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] === 'X') {
        let w = 1;
        while (row[x + w] === 'X') w++;
        d += `M${x + offsetX} ${y + offsetY}h${w}v1h-${w}z`;
        x += w;
      } else {
        x++;
      }
    }
  });
  return d;
}

const R = ['XXX.', 'X..X', 'XXX.', 'X.X.', 'X..X'];
const N = ['X..X', 'XX.X', 'X.XX', 'X..X', 'X..X'];
const C = ['.XXX', 'X...', 'X...', 'X...', '.XXX'];

/** 24x24 monogram: yellow square with a pixel notch (top-right), letters R N / R C. */
export const MONOGRAM = {
  size: 24,
  /** square minus a 4x4 notch in the top-right corner */
  plate: 'M0 0h20v4h4v20h-24z',
  letters: pixelPath(R, 7, 5) + pixelPath(N, 13, 5) + pixelPath(R, 7, 13) + pixelPath(C, 13, 13),
} as const;

export const ICON_SUN = [
  '....X....',
  '.X.....X.',
  '...XXX...',
  '..XXXXX..',
  'X.XXXXX.X',
  '..XXXXX..',
  '...XXX...',
  '.X.....X.',
  '....X....',
];

export const ICON_MOON = [
  '...XXX...',
  '..XX.....',
  '.XX......',
  '.XX......',
  '.XX......',
  '.XX......',
  '..XX...X.',
  '...XXXX..',
  '.........',
];
