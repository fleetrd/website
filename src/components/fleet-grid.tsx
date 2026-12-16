/**
 * The fleet grid: the brand's one graphic device. Square 48px modules on the
 * mark's 8px gutter stand in for nodes.
 *
 * Rules, from the design system:
 * - Tiles are `line`. Merged blocks are `fg` or `fg-muted`, the way the mark
 *   merges its L-blocks.
 * - Exactly one tile is `signal`: the node that needs a human.
 * - The grid bleeds off one or two edges and thins out toward any text. Never
 *   put words on tiles, and never round, rotate, gradient-fill or animate them.
 */

import type { CSSProperties } from "react";
import styles from "./fleet-grid.module.css";

const MODULE = 48;
const GUTTER = 8;
const PITCH = MODULE + GUTTER;

// One character per module, drawn as the grid sits on the page: it bleeds off
// the right and bottom edges and thins toward the text above and to the left.
//   t  tile (line)
//   S  merged slab (fg)
//   m  merged pair (fg-muted)
//   x  signal
//   .  empty
// Letters other than t mark one block each, drawn over their bounding box.
// The signal sits diagonal to the slab's lower-left corner, as the mark's
// centre square sits between its blocks. On narrow screens the page crops the
// grid just above the signal's row, so no merged block may cross that line.
const MAP = [
  "...............t",
  "..............t.",
  "............t.tt",
  "..........t.tttt",
  ".........tttt.tt",
  "........t.tttttt",
  "........tttSSS.t",
  ".......ttt.SSStt",
  "........mmtSSStt",
  "......t.ttxtt.tt",
  ".......ttttttttt",
  "...t..tt.tt.tttt",
  ".t...t.ttttttttt",
  "t.t...tttttttttt",
];

const BLOCK_FILL: Record<string, string> = {
  S: "fill-fg",
  m: "fill-fg-muted",
  x: "fill-signal",
};

type Rect = { x: number; y: number; width: number; height: number; fill: string };

function layout(map: string[]): Rect[] {
  const tiles: Rect[] = [];
  const bounds = new Map<string, { c0: number; r0: number; c1: number; r1: number }>();

  map.forEach((row, r) => {
    [...row].forEach((cell, c) => {
      if (cell === "t") {
        tiles.push({ x: c * PITCH, y: r * PITCH, width: MODULE, height: MODULE, fill: "fill-line" });
      } else if (cell in BLOCK_FILL) {
        const b = bounds.get(cell);
        bounds.set(
          cell,
          b
            ? { c0: Math.min(b.c0, c), r0: Math.min(b.r0, r), c1: Math.max(b.c1, c), r1: Math.max(b.r1, r) }
            : { c0: c, r0: r, c1: c, r1: r },
        );
      }
    });
  });

  const blocks = [...bounds].map(([cell, b]) => ({
    x: b.c0 * PITCH,
    y: b.r0 * PITCH,
    width: (b.c1 - b.c0 + 1) * PITCH - GUTTER,
    height: (b.r1 - b.r0 + 1) * PITCH - GUTTER,
    fill: BLOCK_FILL[cell],
  }));

  return [...tiles, ...blocks];
}

const RECTS = layout(MAP);
const WIDTH = MAP[0].length * PITCH - GUTTER;
const HEIGHT = MAP.length * PITCH - GUTTER;

// The grid bleeds half a module off the bottom and right edges. With that
// bleed, cropping the open top and left sides to whole pitches lands every
// cut in a gutter (bleed + gutter + bleed = one pitch), so no tile is sliced
// where the grid ends inside the page.
const BLEED = MODULE / 2;

/**
 * Fills its container with the grid, anchored to the bottom-right corner.
 * Give the container a size and `position: relative`.
 */
export function FleetGrid({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div
        className={styles.crop}
        style={{ "--pitch": `${PITCH}px`, "--bleed": `${BLEED}px` } as CSSProperties}
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          width={WIDTH}
          height={HEIGHT}
          className="absolute"
          style={{ right: -BLEED, bottom: -BLEED }}
        >
          {RECTS.map((r) => (
            <rect key={`${r.x},${r.y}`} x={r.x} y={r.y} width={r.width} height={r.height} className={r.fill} />
          ))}
        </svg>
      </div>
    </div>
  );
}
