"use client"

import { useId, type CSSProperties, type ReactNode } from "react"
import { Droplet, GraduationCap, HandHeart } from "lucide-react"
import { useScene } from "@/components/motion"
import { cn } from "@/lib/utils"

/* Hand-drawn scenes in the logo's purple and pink. All decorative: aria-hidden,
   animated with the classes in globals.css, and still under reduced motion. */

const PURPLE = "#6c30cc"
const DEEP = "#4a1a96"
const INK = "#2a1248"
const PINK = "#cc68a4"
const CLAY = "#9a3d78"
const SUN = "#ffc56b"
const LILAC = "#eadcff"
const BLUSH = "#f8e6f4"

function vars(values: Record<string, string>): CSSProperties {
  return values as CSSProperties
}

/** Pins a transform origin to a point in the drawing instead of the shape's own box. */
function pivot(x: number, y: number, extra: Record<string, string> = {}): CSSProperties {
  return { transformBox: "view-box", transformOrigin: `${x}px ${y}px`, ...extra } as CSSProperties
}

const SPARKLE = "M0 -10 C1.6 -3 3 -1.6 10 0 C3 1.6 1.6 3 0 10 C-1.6 3 -3 1.6 -10 0 C-3 -1.6 -1.6 -3 0 -10Z"
const HEART = "M0 5 C-7 -1 -5 -7 0 -3 C5 -7 7 -1 0 5Z"

function At({ x, y, scale = 1, children }: { x: number; y: number; scale?: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>{children}</g>
}

function Sparkle({
  x,
  y,
  scale = 1,
  fill = SUN,
  delay = "0s",
  dur = "3.2s",
}: {
  x: number
  y: number
  scale?: number
  fill?: string
  delay?: string
  dur?: string
}) {
  return (
    <At x={x} y={y} scale={scale}>
      <path d={SPARKLE} fill={fill} className="anim-twinkle" style={vars({ "--d": delay, "--dur": dur })} />
    </At>
  )
}

function Plus({ x, y, size = 7, stroke = PURPLE, width = 3 }: { x: number; y: number; size?: number; stroke?: string; width?: number }) {
  return (
    <path
      d={`M${x - size} ${y} H${x + size} M${x} ${y - size} V${y + size}`}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
    />
  )
}

type SceneProps = { className?: string }

/** A bear with balloons, for the pediatrics card. Drawn for a dark background. */
export function KidsScene({ className }: SceneProps) {
  const scene = useScene<SVGSVGElement>()
  const paw = { x: 170, y: 170 }
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 340 220" className={className} aria-hidden="true">
      <g className="anim-sway" style={pivot(paw.x, paw.y, { "--sway": "-4deg", "--dur": "6.5s" })}>
        <path d="M170 170 C178 150 190 140 196 124" stroke={BLUSH} strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
        <ellipse cx="196" cy="96" rx="21" ry="26" fill={SUN} />
        <path d="M191 121 l5 7 l5 -7z" fill={SUN} />
        <ellipse cx="188" cy="86" rx="4.5" ry="8" fill="#fff" opacity="0.4" transform="rotate(-20 188 86)" />
      </g>
      <g className="anim-sway" style={pivot(paw.x, paw.y, { "--sway": "3.5deg", "--dur": "7.5s" })}>
        <path d="M170 170 C192 150 236 132 240 100" stroke={BLUSH} strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
        <ellipse cx="240" cy="64" rx="27" ry="33" fill="#e58cc4" />
        <path d="M234 96 l6 8 l6 -8z" fill="#e58cc4" />
        <ellipse cx="230" cy="52" rx="6" ry="10" fill="#fff" opacity="0.4" transform="rotate(-20 230 52)" />
      </g>
      <g className="anim-sway" style={pivot(paw.x, paw.y, { "--sway": "5deg", "--dur": "5.5s", "--d": "-2s" })}>
        <path d="M170 170 C212 160 272 150 288 120" stroke={BLUSH} strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
        <ellipse cx="288" cy="90" rx="23" ry="28" fill="#b596ff" />
        <path d="M283 117 l5 7 l5 -7z" fill="#b596ff" />
        <ellipse cx="280" cy="80" rx="5" ry="9" fill="#fff" opacity="0.4" transform="rotate(-20 280 80)" />
      </g>

      <ellipse cx="110" cy="206" rx="42" ry="38" fill="#d9c2f7" />
      <ellipse cx="110" cy="210" rx="25" ry="24" fill="#fff7fb" opacity="0.75" />
      <At x={110} y={204} scale={1.6}>
        <path d={HEART} fill="#e58cc4" className="anim-beat" />
      </At>
      <ellipse cx="70" cy="192" rx="12" ry="19" fill="#d9c2f7" transform="rotate(18 70 192)" />
      <path d="M140 188 L166 168" stroke="#d9c2f7" strokeWidth="22" strokeLinecap="round" />
      <circle cx="84" cy="110" r="15" fill="#d9c2f7" />
      <circle cx="84" cy="110" r="7.5" fill="#e58cc4" />
      <circle cx="136" cy="110" r="15" fill="#d9c2f7" />
      <circle cx="136" cy="110" r="7.5" fill="#e58cc4" />
      <circle cx="110" cy="138" r="37" fill="#d9c2f7" />
      <circle cx="89" cy="148" r="5" fill="#e58cc4" opacity="0.55" />
      <circle cx="131" cy="148" r="5" fill="#e58cc4" opacity="0.55" />
      <circle cx="97" cy="134" r="3.6" fill={INK} />
      <circle cx="123" cy="134" r="3.6" fill={INK} />
      <ellipse cx="110" cy="151" rx="14" ry="10.5" fill="#fff7fb" />
      <ellipse cx="110" cy="146.5" rx="4.6" ry="3.2" fill={INK} />
      <path d="M110 150 v3.5 M104.5 154 q5.5 4.5 11 0" stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />

      <Sparkle x={36} y={66} scale={0.9} />
      <Sparkle x={150} y={40} scale={0.6} fill="#fff" delay="-1s" />
      <Sparkle x={318} y={150} scale={0.8} fill="#e58cc4" delay="-2s" />
      <Sparkle x={306} y={30} scale={0.55} delay="-1.5s" />
      <circle cx="30" cy="150" r="3" fill="#b596ff" />
      <circle cx="262" cy="190" r="2.5" fill="#fff" opacity="0.6" />
    </svg>
  )
}

/** A lit window under a crescent moon, for the parent notes. */
export function NightScene({ className }: SceneProps) {
  const scene = useScene<SVGSVGElement>()
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 360 260" className={className} aria-hidden="true">
      <path
        d="M52 150 C40 80 110 26 190 30 C270 34 332 84 322 156 C314 214 256 246 180 244 C104 242 62 208 52 150Z"
        fill="#efe3fb"
      />
      <g className="anim-float" style={vars({ "--float": "-7px", "--dur": "7s" })}>
        <path d="M250 32 A40 40 0 1 0 290 72 A31 31 0 1 1 250 32Z" fill={SUN} />
      </g>
      <Sparkle x={96} y={58} scale={0.9} />
      <Sparkle x={156} y={36} scale={0.55} fill={PINK} delay="-1.2s" />
      <Sparkle x={316} y={128} scale={0.7} delay="-2s" />
      <Sparkle x={48} y={118} scale={0.6} fill={PURPLE} delay="-0.6s" />
      <Sparkle x={206} y={78} scale={0.45} delay="-1.8s" />

      <g className="anim-float" style={vars({ "--float": "-5px", "--dur": "8s", "--d": "-3s" })}>
        <rect x="56" y="88" width="50" height="16" rx="8" fill="#fff" />
        <circle cx="70" cy="88" r="11" fill="#fff" />
        <circle cx="88" cy="82" r="14" fill="#fff" />
      </g>
      <g className="anim-float" style={vars({ "--float": "-6px", "--dur": "9s", "--d": "-5s" })}>
        <rect x="262" y="150" width="44" height="14" rx="7" fill="#fff" />
        <circle cx="275" cy="150" r="9" fill="#fff" />
        <circle cx="290" cy="145" r="12" fill="#fff" />
      </g>

      <ellipse cx="172" cy="236" rx="118" ry="9" fill="#e2d0f5" />
      <rect x="208" y="104" width="16" height="34" rx="3" fill={DEEP} />
      <rect x="104" y="150" width="136" height="86" rx="10" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
      <path d="M94 156 L172 98 L250 156Z" fill={PURPLE} stroke={PURPLE} strokeWidth="9" strokeLinejoin="round" />
      <rect x="158" y="188" width="28" height="48" rx="7" fill={PINK} />
      <circle cx="180" cy="214" r="2.2" fill="#fff" />
      <rect x="118" y="172" width="28" height="26" rx="5" fill={SUN} className="anim-glow" />
      <path d="M132 172 v26 M118 185 h28" stroke="#fff" strokeWidth="2" />
      <rect x="198" y="172" width="28" height="26" rx="5" fill="#efe3fb" />
      <path d="M212 172 v26 M198 185 h28" stroke="#fff" strokeWidth="2" />

      {[0, 1, 2].map((index) => (
        <At key={index} x={216} y={100} scale={0.9}>
          <path d={HEART} fill={PINK} className="anim-rise-fade" style={vars({ "--d": `${index * 1.3}s` })} />
        </At>
      ))}
    </svg>
  )
}

/** The landmark the address depends on: the hospital faces RCM Church, not the petrol bunk. */
export function MapScene({ className, church, hospital }: SceneProps & { church: string; hospital: string }) {
  const scene = useScene<SVGSVGElement>()
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 420 280" className={className} aria-hidden="true">
      <rect width="420" height="280" rx="28" fill="#f3e9fa" />
      <path d="M0 60 H420 M0 220 H420 M70 0 V280 M210 0 V280 M350 0 V280" stroke="#e8dbf6" strokeWidth="1.5" />
      <circle cx="44" cy="232" r="30" fill={LILAC} />
      <circle cx="388" cy="40" r="26" fill={LILAC} />

      <path d="M-10 150 C100 120 200 176 430 136" stroke="#dccbf0" strokeWidth="54" fill="none" />
      <path d="M-10 150 C100 120 200 176 430 136" stroke="#fff" strokeWidth="46" fill="none" />
      <path
        d="M-10 150 C80 126 170 160 277 162"
        stroke={PINK}
        strokeWidth="4"
        strokeDasharray="2 10"
        strokeLinecap="round"
        fill="none"
        className="anim-march"
      />

      <g>
        <rect x="148" y="20" width="4" height="26" rx="2" fill={CLAY} />
        <rect x="141" y="27" width="18" height="4" rx="2" fill={CLAY} />
        <rect x="118" y="70" width="64" height="44" rx="5" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
        <path d="M112 74 L150 44 L188 74Z" fill={PINK} stroke={PINK} strokeWidth="6" strokeLinejoin="round" />
        <circle cx="150" cy="64" r="5.5" fill={BLUSH} />
        <path d="M141 114 v-16 a9 9 0 0 1 18 0 v16z" fill={CLAY} />
        <rect x="124" y="84" width="9" height="14" rx="4.5" fill={LILAC} />
        <rect x="167" y="84" width="9" height="14" rx="4.5" fill={LILAC} />
        <text x="106" y="97" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#5c4674">
          {church}
        </text>
      </g>

      <g opacity="0.75">
        <rect x="346" y="104" width="34" height="5" rx="2.5" fill="#c9bbd9" />
        <rect x="351" y="70" width="24" height="35" rx="4" fill="#d8cbe6" />
        <rect x="355" y="75" width="16" height="9" rx="2" fill="#f3e9fa" />
        <path d="M375 82 h6 v16" stroke="#c9bbd9" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <circle cx="384" cy="68" r="10.5" fill="#b4233a" />
      <path d="M380 64 l8 8 M388 64 l-8 8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />

      <g>
        <rect x="252" y="182" width="50" height="22" rx="6" fill={DEEP} />
        <rect x="222" y="196" width="110" height="74" rx="9" fill={PURPLE} />
        <Plus x={277} y={192} size={5.5} stroke="#fff" width={3} />
        {[0, 1, 2].map((col) => (
          <rect key={col} x={236 + col * 32} y="208" width="18" height="14" rx="3.5" fill={col === 1 ? SUN : BLUSH} />
        ))}
        <rect x="236" y="232" width="18" height="14" rx="3.5" fill={BLUSH} />
        <rect x="300" y="232" width="18" height="14" rx="3.5" fill={SUN} className="anim-glow" />
        <path d="M266 270 v-26 a5 5 0 0 1 5 -5 h12 a5 5 0 0 1 5 5 v26z" fill={BLUSH} />
        <text x="342" y="240" fontSize="12.5" fontWeight="700" fill={DEEP}>
          {hospital}
        </text>
      </g>

      <ellipse cx="277" cy="170" rx="11" ry="4.5" fill="none" stroke={PINK} strokeWidth="2" className="anim-pulse-ring" />
      <g className="anim-pin">
        <path d="M277 170 C263 151 257 143 257 134 a20 20 0 1 1 40 0 c0 9 -6 17 -20 36z" fill={PINK} />
        <circle cx="277" cy="134" r="7.5" fill="#fff" />
      </g>

      <g fill="#cdb8ea">
        <circle cx="232" cy="84" r="11" />
        <circle cx="200" cy="232" r="10" />
        <circle cx="392" cy="212" r="12" />
      </g>
      <path d="M232 92 v13 M200 240 v11 M392 222 v13" stroke="#b9a2d8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function Person({ x, y, bg, fg, delay }: { x: number; y: number; bg: string; fg: string; delay: string }) {
  return (
    <At x={x} y={y}>
      <g className="anim-float" style={vars({ "--float": "-6px", "--dur": "6s", "--d": delay })}>
        <circle r="19" fill={bg} stroke="#fff" strokeWidth="3" />
        <circle cy="-4.5" r="6" fill={fg} />
        <path d="M-11 12.5 a11 10 0 0 1 22 0z" fill={fg} />
      </g>
    </At>
  )
}

function Badge({ x, y, delay, children }: { x: number; y: number; delay: string; children: ReactNode }) {
  return (
    <At x={x} y={y}>
      <g className="anim-float" style={vars({ "--float": "-7px", "--dur": "7s", "--d": delay })}>
        <circle r="23" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
        {children}
      </g>
    </At>
  )
}

/** Blood donation, girls' education, and youth work around one heart. */
export function CommunityScene({ className }: SceneProps) {
  const scene = useScene<SVGSVGElement>()
  const gradient = useId()
  const icon = { x: -11, y: -11, width: 22, height: 22, strokeWidth: 2.2 }
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 360 280" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PURPLE} />
          <stop offset="1" stopColor={PINK} />
        </linearGradient>
      </defs>
      <circle cx="180" cy="140" r="74" fill={BLUSH} />
      <circle
        cx="180"
        cy="140"
        r="104"
        fill="none"
        stroke="#cdb8ea"
        strokeWidth="2"
        strokeDasharray="3 11"
        strokeLinecap="round"
        className="anim-spin"
        style={pivot(180, 140, { "--dur": "80s" })}
      />
      <circle cx="180" cy="140" r="40" fill="none" stroke={PINK} strokeWidth="2" className="anim-pulse-ring" style={vars({ "--dur": "3s" })} />
      <path
        d="M180 180 C150 158 134 140 134 122 C134 106 146 95 159 95 C168 95 176 100 180 108 C184 100 192 95 201 95 C214 95 226 106 226 122 C226 140 210 158 180 180Z"
        fill={`url(#${gradient})`}
        className="anim-beat"
        style={vars({ "--dur": "2.2s" })}
      />
      <Plus x={180} y={132} size={10} stroke="#fff" width={5} />

      <Badge x={180} y={36} delay="0s">
        <Droplet {...icon} color="#b4233a" />
      </Badge>
      <Person x={270} y={88} bg={LILAC} fg={PURPLE} delay="-1s" />
      <Badge x={270} y={192} delay="-2s">
        <GraduationCap {...icon} color={PURPLE} />
      </Badge>
      <Person x={180} y={244} bg="#ffe6bd" fg="#a8641a" delay="-3s" />
      <Badge x={90} y={192} delay="-4s">
        <HandHeart {...icon} color={CLAY} />
      </Badge>
      <Person x={90} y={88} bg="#f8d6ea" fg={CLAY} delay="-5s" />

      <Sparkle x={36} y={140} scale={0.7} />
      <Sparkle x={330} y={140} scale={0.6} fill={PINK} delay="-1.4s" />
    </svg>
  )
}

/** A bedside monitor and a stethoscope, for the care page. */
export function CareScene({ className }: SceneProps) {
  const scene = useScene<SVGSVGElement>()
  const trace = "M88 152 H126 l8 -10 l8 10 h16 l9 -36 l13 62 l11 -40 l7 14 H272"
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 360 260" className={className} aria-hidden="true">
      <path
        d="M46 140 C40 72 110 24 190 30 C262 36 326 84 320 150 C314 212 254 244 178 240 C106 236 52 200 46 140Z"
        fill="#efe3fb"
      />
      <rect x="74" y="70" width="216" height="140" rx="24" fill="#d9c6ee" opacity="0.5" />
      <rect x="70" y="62" width="216" height="140" rx="24" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
      <At x={100} y={92} scale={2}>
        <path d={HEART} fill={PINK} className="anim-beat" />
      </At>
      <rect x="120" y="84" width="64" height="7" rx="3.5" fill="#eadcf3" />
      <rect x="120" y="97" width="38" height="6" rx="3" fill="#f3e9fa" />
      <rect x="236" y="82" width="34" height="20" rx="10" fill={BLUSH} />
      <circle cx="246" cy="92" r="4" fill={PINK} className="anim-twinkle" style={vars({ "--dur": "1.6s" })} />
      <path d={trace} fill="none" stroke="#eadcf3" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d={trace}
        pathLength={1}
        fill="none"
        stroke={PURPLE}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-ecg"
      />

      <g className="anim-float" style={vars({ "--float": "-8px", "--dur": "7s" })}>
        <path d="M252 30 v30 a24 24 0 0 0 48 0 v-30" fill="none" stroke={DEEP} strokeWidth="6" strokeLinecap="round" />
        <circle cx="252" cy="28" r="5.5" fill={DEEP} />
        <circle cx="300" cy="28" r="5.5" fill={DEEP} />
        <path d="M276 84 C276 150 296 176 312 190" fill="none" stroke={DEEP} strokeWidth="6" strokeLinecap="round" />
        <circle cx="318" cy="198" r="19" fill={PINK} />
        <circle cx="318" cy="198" r="9" fill="#fff" />
      </g>

      <g transform="rotate(-28 62 214)" className="anim-float" style={vars({ "--float": "-6px", "--dur": "6s", "--d": "-2s" })}>
        <rect x="38" y="204" width="48" height="20" rx="10" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
        <path d="M62 204 h14 a10 10 0 0 1 0 20 h-14z" fill={PINK} />
      </g>
      <Plus x={40} y={74} size={8} stroke={PURPLE} width={4} />
      <Sparkle x={200} y={30} scale={0.7} />
      <Sparkle x={150} y={232} scale={0.55} fill={PINK} delay="-1.5s" />
    </svg>
  )
}

/** An OPD week, Monday to Saturday, with one day ticked. */
export function CalendarScene({ className }: SceneProps) {
  const scene = useScene<SVGSVGElement>()
  const cells = Array.from({ length: 28 }, (_, index) => ({ col: index % 7, row: Math.floor(index / 7) }))
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 360 260" className={className} aria-hidden="true">
      <path
        d="M44 136 C40 70 112 22 190 28 C264 34 326 84 318 152 C310 212 252 244 176 240 C104 236 48 198 44 136Z"
        fill="#efe3fb"
      />
      <rect x="84" y="56" width="200" height="172" rx="24" fill="#d9c6ee" opacity="0.5" />
      <rect x="80" y="48" width="200" height="172" rx="24" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
      <path d="M80 94 V72 a24 24 0 0 1 24 -24 h152 a24 24 0 0 1 24 24 v22z" fill={PURPLE} />
      <rect x="124" y="36" width="11" height="28" rx="5.5" fill={DEEP} />
      <rect x="225" y="36" width="11" height="28" rx="5.5" fill={DEEP} />
      <rect x="150" y="68" width="60" height="8" rx="4" fill="#fff" opacity="0.85" />
      {cells.map(({ col, row }) => {
        const picked = col === 3 && row === 1
        return (
          <rect
            key={`${col}-${row}`}
            x={93 + col * 26}
            y={108 + row * 26}
            width="18"
            height="18"
            rx="5"
            fill={picked ? PINK : col === 0 ? "#f6f0fb" : LILAC}
          />
        )
      })}
      <rect x="168" y="131" width="24" height="24" rx="7" fill="none" stroke={PINK} strokeWidth="2" className="anim-pulse-ring" />
      <path
        d="M175 143.5 l3.6 3.6 l6.4 -7"
        pathLength={1}
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-draw"
        style={vars({ "--d": "0.9s", "--dur": "0.6s" })}
      />

      <g className="anim-float" style={vars({ "--float": "-6px", "--dur": "7s" })}>
        <circle cx="274" cy="204" r="36" fill="#fff" stroke="#e2d0f5" strokeWidth="1.5" />
        <circle cx="274" cy="204" r="28" fill={BLUSH} />
        <path d="M274 204 L262 197" stroke={DEEP} strokeWidth="4" strokeLinecap="round" />
        <path
          d="M274 204 V183"
          stroke={PINK}
          strokeWidth="3"
          strokeLinecap="round"
          className="anim-spin"
          style={pivot(274, 204, { "--dur": "14s" })}
        />
        <circle cx="274" cy="204" r="3.5" fill={DEEP} />
      </g>
      <Sparkle x={52} y={84} scale={0.8} />
      <Sparkle x={316} y={96} scale={0.6} fill={PINK} delay="-1.2s" />
      <Plus x={58} y={196} size={7} stroke={PURPLE} width={3.5} />
    </svg>
  )
}

/** A soft curved edge between a pale section and a coloured band. */
export function Wave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className={cn("block h-8 w-full sm:h-14", flip && "rotate-180", className)}
      aria-hidden="true"
    >
      <path fill="currentColor" d="M0 44 C220 84 420 4 720 30 C1020 56 1220 12 1440 36 V72 H0Z" />
    </svg>
  )
}

/** The heartbeat line on the casualty card. */
export function Heartbeat({ className }: SceneProps) {
  const scene = useScene<SVGSVGElement>()
  const trace = "M0 20 H70 l8 -8 l8 8 h18 l9 -18 l12 34 l10 -24 l7 8 H210 l8 -8 l8 8 h18 l9 -18 l12 34 l10 -24 l7 8 H320"
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 320 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={trace} fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" strokeLinejoin="round" />
      <path
        d={trace}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-ecg"
      />
    </svg>
  )
}

/** Small drifting marks behind a section: pluses, hearts, sparkles, rings. */
export function Doodles({ className, tone = "light" }: SceneProps & { tone?: "light" | "dark" }) {
  const scene = useScene<SVGSVGElement>()
  const a = tone === "dark" ? "#b596ff" : PURPLE
  const b = tone === "dark" ? "#e58cc4" : PINK
  return (
    <svg ref={scene} data-scene="" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g opacity={tone === "dark" ? 0.5 : 0.55}>
        <g className="anim-float" style={vars({ "--dur": "9s" })}>
          <Plus x={90} y={120} size={9} stroke={a} width={3.5} />
        </g>
        <g className="anim-float" style={vars({ "--dur": "11s", "--d": "-4s" })}>
          <Plus x={1090} y={420} size={8} stroke={b} width={3.5} />
        </g>
        <g className="anim-float" style={vars({ "--dur": "8s", "--d": "-2s", "--float": "-14px" })}>
          <circle cx="1040" cy="110" r="9" fill="none" stroke={b} strokeWidth="3" />
        </g>
        <g className="anim-float" style={vars({ "--dur": "10s", "--d": "-6s", "--float": "-12px" })}>
          <circle cx="160" cy="470" r="7" fill="none" stroke={a} strokeWidth="3" />
        </g>
        <Sparkle x={620} y={60} scale={0.9} fill={SUN} />
        <Sparkle x={300} y={540} scale={0.7} fill={b} delay="-1.5s" />
        <Sparkle x={900} y={520} scale={0.6} fill={SUN} delay="-2.2s" />
        <At x={520} y={500} scale={1.6}>
          <path d={HEART} fill={b} className="anim-float" style={vars({ "--dur": "7s", "--d": "-3s" })} />
        </At>
        <At x={1150} y={250} scale={1.3}>
          <path d={HEART} fill={a} className="anim-float" style={vars({ "--dur": "8s", "--d": "-1s" })} />
        </At>
        <path
          d="M40 300 q10 -12 20 0 t20 0 t20 0"
          fill="none"
          stroke={b}
          strokeWidth="3"
          strokeLinecap="round"
          className="anim-float"
          style={vars({ "--dur": "9s", "--d": "-5s" })}
        />
      </g>
    </svg>
  )
}
