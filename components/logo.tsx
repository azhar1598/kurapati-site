import { cn } from "@/lib/utils"

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 312 424" className={className} aria-hidden="true">
      <g transform="translate(0,424) scale(0.1,-0.1)">
        <path
          fill="#6237C9"
          d="M1510 4163 c-45 -7 -124 -35 -182 -64 -137 -69 -255 -209 -303 -360 -20 -64 -25 -101 -25 -181 0 -179 55 -312 180 -439 83 -84 174 -136 289 -165 94 -23 255 -16 341 16 161 59 281 164 350 303 54 109 74 206 66 322 -6 105 -32 189 -84 273 -92 149 -215 240 -380 283 -70 18 -185 23 -252 12z M813 2950 c-196 -41 -395 -295 -477 -610 -80 -307 -43 -673 105 -1019 166 -388 439 -694 786 -878 272 -145 588 -195 898 -143 66 11 124 25 129 30 5 5 -9 13 -35 20 -397 103 -589 198 -795 393 -188 178 -329 399 -417 654 -61 176 -72 240 -72 428 1 150 4 179 24 245 95 304 287 498 629 636 56 23 105 43 108 46 2 3 -37 9 -88 13 -178 13 -294 42 -433 105 -173 78 -269 100 -362 80z"
        />
        <path
          fill="#B768A2"
          d="M1820 2589 c-124 -24 -244 -122 -303 -246 -29 -62 -32 -76 -32 -168 0 -121 18 -179 81 -265 51 -70 138 -131 219 -155 68 -19 182 -19 251 1 73 21 170 88 216 149 64 84 82 144 83 265 0 98 -2 110 -32 173 -89 188 -281 285 -483 246z M2365 1730 c-182 -41 -288 -112 -409 -274 -97 -130 -158 -188 -236 -225 -47 -22 -68 -26 -145 -25 -80 0 -98 4 -155 31 -36 17 -84 43 -107 58 -27 16 -43 21 -43 14 0 -22 108 -205 172 -291 247 -333 595 -524 993 -544 110 -6 121 -5 137 13 22 24 84 241 99 346 14 102 14 307 -1 418 -20 155 -68 316 -130 440 -28 54 -33 59 -63 58 -17 0 -68 -9 -112 -19z"
        />
      </g>
    </svg>
  )
}

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      <Mark className={large ? "h-24 w-auto shrink-0" : "h-16 w-auto shrink-0 sm:h-[4.75rem]"} />
      <span className="min-w-0">
        <span
          className={cn("block leading-none font-bold text-[#6237C9]", large ? "text-lg" : "text-sm sm:text-base")}
          style={{ fontFamily: "var(--font-telugu), 'Noto Sans Telugu', sans-serif" }}
        >
          శ్రీ
        </span>
        <span
          className={cn(
            "block font-heading leading-none font-extrabold tracking-tight text-[#6237C9] lowercase",
            large ? "mt-1 text-5xl" : "mt-0.5 text-[1.85rem] sm:text-[2.4rem]",
          )}
        >
          kurapati
        </span>
        <span
          className={cn(
            "mt-1.5 block font-bold tracking-[0.06em] text-[#6237C9] uppercase",
            large
              ? "text-sm leading-snug"
              : "max-w-[11.5rem] text-[11px] leading-snug sm:max-w-[17rem] sm:text-xs sm:leading-tight",
          )}
        >
          Children&apos;s and Multispeciality Hospital
        </span>
      </span>
    </span>
  )
}
