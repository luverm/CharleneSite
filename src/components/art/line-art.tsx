/**
 * Original single-line illustrations for Charlène's site, drawn as SVG.
 *
 * Style: fine ink line on paper, lipstick-red lips as the only colour,
 * an occasional brass strand. Every stroke carries pathLength="1" and
 * `data-stroke` so <DrawOnView> can animate it; filled shapes carry
 * `data-fill` and fade in once the lines are done. Per-stroke timing is
 * set with the CSS variables --draw-delay / --draw-duration.
 */

type ArtProps = { className?: string; title?: string };

const INK = "var(--foreground)";
const LIP = "var(--accent)";
const LIP_LINE = "#5e0f17";
const BRASS = "var(--brass)";

function stroke(delay: number, duration = 2.2): React.CSSProperties {
  return {
    ["--draw-delay" as string]: `${delay}s`,
    ["--draw-duration" as string]: `${duration}s`,
  };
}

/** Woman in profile, eyes closed, hair streaming back in the wind. */
export function ProfileArt({ className, title }: ArtProps) {
  return (
    <svg
      viewBox="0 0 420 520"
      className={className}
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {/* face */}
      <path data-stroke pathLength={1} style={stroke(0, 1.8)} strokeWidth={1.6}
        d="M226 92 C196 96 176 116 171 146 C168 164 170 178 165 192 C160 205 147 219 143 229 C140 237 147 241 157 242" />
      <path data-stroke pathLength={1} style={stroke(1.2, 1.2)} strokeWidth={1.6}
        d="M161 279 C159 292 163 302 171 310 C184 321 204 324 222 318" />
      <path data-stroke pathLength={1} style={stroke(1.9, 0.8)} strokeWidth={1.4}
        d="M222 318 C240 314 262 306 276 300" />
      {/* brow, closed eye, lashes */}
      <path data-stroke pathLength={1} style={stroke(0.9, 0.7)} strokeWidth={1.2}
        d="M176 158 C186 151 200 151 211 156" />
      <path data-stroke pathLength={1} style={stroke(1.1, 0.6)} strokeWidth={1.4}
        d="M178 176 C186 184 198 185 206 178" />
      <path data-stroke pathLength={1} style={stroke(1.5, 0.4)} strokeWidth={1.1}
        d="M183 181 l-3 6 M189 183.5 l-1.5 6.5 M195 184 l0 6.5 M201 182.5 l1.6 6" />
      {/* neck & shoulder */}
      <path data-stroke pathLength={1} style={stroke(1.6, 1.4)} strokeWidth={1.6}
        d="M204 322 C203 360 198 400 186 452" />
      <path data-stroke pathLength={1} style={stroke(2.2, 1.6)} strokeWidth={1.6}
        d="M276 300 C280 345 292 390 318 436 C330 456 352 468 380 474" />
      {/* hair */}
      <path data-stroke pathLength={1} style={stroke(0.4, 2.6)} strokeWidth={1.6}
        d="M226 92 C268 80 318 92 338 134 C356 172 336 206 350 246 C364 286 398 300 392 352" />
      <path data-stroke pathLength={1} style={stroke(0.7, 2.6)} strokeWidth={1.2}
        d="M214 104 C258 98 300 112 314 150 C328 188 306 226 322 266 C336 302 370 322 366 370" />
      <path data-stroke pathLength={1} style={stroke(1, 2.4)} strokeWidth={1}
        d="M236 118 C270 116 292 136 296 168 C300 204 284 236 300 276 C312 306 336 330 330 372" />
      <path data-stroke pathLength={1} style={stroke(1.3, 2.2)} strokeWidth={0.9}
        d="M250 98 C296 92 344 120 352 172 C358 210 344 238 360 272" />
      <path data-stroke pathLength={1} style={stroke(1.6, 1.8)} strokeWidth={1.1}
        d="M300 96 C340 96 372 118 390 146 C404 168 410 176 418 178" />
      <path data-stroke pathLength={1} style={stroke(1.9, 1.8)} strokeWidth={0.8}
        d="M318 116 C352 124 372 150 388 182 C398 202 408 210 418 212" />
      <path data-stroke pathLength={1} style={stroke(2.2, 1.8)} strokeWidth={0.7} stroke={BRASS}
        d="M286 104 C330 110 360 140 378 176 C390 200 404 222 418 230" />
      {/* lips */}
      <g data-fill style={{ ["--fill-delay" as string]: "1.7s" }}>
        <path fill={LIP} stroke="none"
          d="M157 242 C152 245 147 249 147 253 C147 256 152 258 159 259 C153 261 148 265 149 270 C150 276 156 279 161 279 C165 274 165 266 163 259 C164 253 162 247 157 242 Z" />
        <path stroke={LIP_LINE} strokeWidth={1} d="M149 258.5 C153 259 157 259.5 161 259" />
      </g>
    </svg>
  );
}

/** Tilted head, neck and shoulder — a few lines and a red mouth. */
export function NeckArt({ className, title }: ArtProps) {
  return (
    <svg
      viewBox="0 0 320 420"
      className={className}
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path data-stroke pathLength={1} style={stroke(0, 1.2)} strokeWidth={1.5}
        d="M150 22 C128 50 108 78 104 96 C102 104 104 108 108 110" />
      <path data-stroke pathLength={1} style={stroke(0.8, 1.2)} strokeWidth={1.5}
        d="M120 128 C138 144 172 152 206 148 C214 147 220 150 222 156" />
      <path data-stroke pathLength={1} style={stroke(1.6, 0.6)} strokeWidth={1.3}
        d="M222 156 C232 150 240 138 236 126 C234 120 228 118 224 122" />
      <path data-stroke pathLength={1} style={stroke(1, 1.6)} strokeWidth={1.5}
        d="M128 136 C148 176 158 232 160 312" />
      <path data-stroke pathLength={1} style={stroke(1.4, 1.8)} strokeWidth={1.5}
        d="M212 196 C250 186 288 204 298 250 C306 288 306 332 312 380" />
      <path data-stroke pathLength={1} style={stroke(1.8, 1.4)} strokeWidth={1.3}
        d="M190 236 C182 280 186 330 194 376" />
      <path data-stroke pathLength={1} style={stroke(2, 0.8)} strokeWidth={1}
        d="M230 160 C236 176 248 190 266 198" />
      <g data-fill style={{ ["--fill-delay" as string]: "1s" }}
        transform="translate(92 98) rotate(-58) scale(0.3) translate(-60 -30)">
        <path fill={LIP} stroke="none" d={LIPS_D} />
        <path stroke={LIP_LINE} strokeWidth={3} d={LIPS_LINE_D} />
      </g>
    </svg>
  );
}

const LIPS_D =
  "M8 30 C22 14 36 8 48 14 C54 17 57 18 60 15 C63 18 66 17 72 14 C84 8 98 14 112 30 C98 46 82 54 60 54 C38 54 22 46 8 30 Z";
const LIPS_LINE_D = "M12 30 C30 34 44 32 60 30 C76 32 90 34 108 30";

/** Small red-lips mark: used as a signature next to the name and in menus. */
export function LipsMark({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden>
      <path fill={LIP} d={LIPS_D} />
      <path fill="none" stroke={LIP_LINE} strokeWidth={1.6} strokeLinecap="round" d={LIPS_LINE_D} />
    </svg>
  );
}

/** Three flowing strands of hair — a section divider. */
export function HairDivider({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 800 80"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      aria-hidden
    >
      <path data-stroke pathLength={1} style={stroke(0, 2.4)} strokeWidth={1.1}
        vectorEffect="non-scaling-stroke"
        d="M0 50 C120 20 220 70 340 44 C460 18 560 64 680 38 C730 28 770 30 800 36" />
      <path data-stroke pathLength={1} style={stroke(0.25, 2.4)} strokeWidth={0.8}
        vectorEffect="non-scaling-stroke"
        d="M30 58 C150 32 250 78 370 54 C490 30 590 72 710 48 C750 40 780 42 800 46" />
      <path data-stroke pathLength={1} style={stroke(0.5, 2.4)} strokeWidth={0.8}
        vectorEffect="non-scaling-stroke" stroke={BRASS}
        d="M60 64 C180 42 280 84 400 62 C520 40 620 80 740 58" />
    </svg>
  );
}
