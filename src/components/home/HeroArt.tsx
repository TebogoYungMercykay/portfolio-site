/**
 * Original art: a hooded figure in a sculpted mask, drawn as pencil lines with
 * no fill. A light turbulence filter gives the strokes a hand-drawn wobble.
 * The only colour is the eye holes, which glow a soft, translucent blue
 * with no outline.
 * Transparent throughout, so it sits on either theme. Decorative: hidden from
 * assistive technology.
 */

const MASK =
  "M240 106 C208 106 182 116 172 138 C166 154 166 172 170 190 C174 214 186 238 202 262 C214 282 228 298 240 312 C252 298 266 282 278 262 C294 238 306 214 310 190 C314 172 314 154 308 138 C298 116 272 106 240 106 Z";
const INNER_RIM =
  "M240 80 C198 82 170 112 161 162 C154 206 157 250 175 284 C190 310 214 326 240 331 C266 326 290 310 305 284 C323 250 326 206 319 162 C310 112 282 82 240 80 Z";
const LEFT_EYE = "M182 176 C192 168 212 168 224 176 C212 184 192 184 182 176 Z";
const RIGHT_EYE = "M256 176 C268 168 288 168 298 176 C288 184 268 184 256 176 Z";

/** Shadow under the hood: the inner rim repeated, smaller, across the forehead only. */
const SHADOW_STEPS = [0.95, 0.9];

export default function HeroArt() {
  return (
    <svg className="hero-svg" viewBox="0 0 480 560" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ha-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.82" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="ha-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="560">
          <rect width="480" height="560" fill="url(#ha-fade)" />
        </mask>
        <clipPath id="ha-brow-shadow">
          <rect x="0" y="0" width="480" height="122" />
        </clipPath>
        <filter id="ha-pencil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ha-glow" x="-100%" y="-200%" width="300%" height="500%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <g className="ha-sketch" mask="url(#ha-mask)" filter="url(#ha-pencil)">
        {/* Hood: a broad dome */}
        <path
          className="ha-line ha-line-bold"
          d="M126 272 C112 230 110 170 124 128 C140 70 186 12 240 8 C294 12 340 70 356 128 C370 170 368 232 354 272"
        />
        {/* Shoulders sloping wide, arms dropping at the sides */}
        <path
          className="ha-line ha-line-bold"
          d="M126 272 C96 284 60 294 34 310 C12 324 4 346 4 372 C4 410 12 450 30 474 C46 492 66 500 84 506 L90 560"
        />
        <path
          className="ha-line ha-line-bold"
          d="M354 272 C384 284 420 294 446 310 C468 324 476 346 476 372 C476 410 468 450 450 474 C434 492 414 500 396 506 L390 560"
        />

        {/* Light across the crown, and the thickness of the hood's sides */}
        <path className="ha-line ha-line-soft" d="M172 58 C204 32 276 32 308 58" />
        <path className="ha-line ha-line-soft" d="M136 142 C128 182 128 230 140 266" />
        <path className="ha-line ha-line-soft" d="M344 142 C352 182 352 230 340 266" />

        {/* The opening: the hood's edge has thickness, so two lines */}
        <path
          className="ha-line"
          d="M240 66 C190 68 156 104 146 160 C138 206 142 256 162 292 C178 320 206 340 240 346 C274 340 302 320 318 292 C338 256 342 206 334 160 C324 104 290 68 240 66 Z"
        />
        <path className="ha-line" d={INNER_RIM} />
        <g className="ha-hatch" clipPath="url(#ha-brow-shadow)">
          {SHADOW_STEPS.map((k) => (
            <path key={k} d={INNER_RIM} transform={`translate(240 220) scale(${k}) translate(-240 -220)`} />
          ))}
        </g>

        {/* The hood's lower edge sweeping into a V on the chest */}
        <path className="ha-line" d="M134 276 C158 316 196 346 240 362 C284 346 322 316 346 276" />

        {/* Folds in the body and down the arms */}
        <path className="ha-line ha-line-soft" d="M58 336 C72 384 78 440 76 500" />
        <path className="ha-line ha-line-soft" d="M422 336 C408 384 402 440 404 500" />
        <path className="ha-line ha-line-soft" d="M120 312 C138 360 148 420 146 560" />
        <path className="ha-line ha-line-soft" d="M360 312 C342 360 332 420 334 560" />
        <path className="ha-line ha-line-soft" d="M240 362 L240 560" />

        {/* Drawstrings */}
        <path className="ha-line" d="M220 330 C216 392 212 446 210 498" />
        <path className="ha-line" d="M260 330 C264 392 268 446 270 498" />
        <rect className="ha-line" x="206" y="498" width="9" height="22" rx="3" />
        <rect className="ha-line" x="265" y="498" width="9" height="22" rx="3" />

        {/* The mask: broad forehead, sharp cheekbones, a pointed chin, and a stern, confident face */}
        <path className="ha-line ha-line-bold" d={MASK} />
        {/* Brows arched high at the outer ends and pressed down at the centre, with a frown between */}
        <path className="ha-line ha-line-bold" d="M172 156 C184 138 210 138 231 160" />
        <path className="ha-line ha-line-bold" d="M308 156 C296 138 270 138 249 160" />
        <path className="ha-line ha-line-soft" d="M180 162 C192 152 210 152 226 166" />
        <path className="ha-line ha-line-soft" d="M300 162 C288 152 270 152 254 166" />
        <path className="ha-line ha-line-soft" d="M236 150 C238 156 238 161 236 166" />
        <path className="ha-line ha-line-soft" d="M244 150 C242 156 242 161 244 166" />
        <path className="ha-line ha-line-soft" d="M188 188 C198 193 212 193 222 187" />
        <path className="ha-line ha-line-soft" d="M292 188 C282 193 268 193 258 187" />
        {/* Cheekbones: angular planes from the outer eye towards the mouth */}
        <path className="ha-line" d="M172 186 C180 204 194 220 214 230" />
        <path className="ha-line" d="M308 186 C300 204 286 220 266 230" />
        {/* Nose: bridge, wings and tip */}
        <path className="ha-line" d="M236 168 C234 190 232 208 227 225" />
        <path className="ha-line ha-line-soft" d="M246 186 C249 204 252 216 254 225" />
        <path className="ha-line" d="M227 225 C222 231 226 238 232 236 C236 240 244 240 248 236 C254 238 258 231 253 225" />
        {/* Folds from the nose to the mouth */}
        <path className="ha-line ha-line-soft" d="M214 236 C209 248 209 258 214 268" />
        <path className="ha-line ha-line-soft" d="M266 236 C271 248 271 258 266 268" />
        {/* A confident closed mouth, the corners just lifted */}
        <path className="ha-line ha-line-soft" d="M229 257 C233 255 237 257 240 258 C243 257 247 255 251 257" />
        <path className="ha-line" d="M215 261 C226 266 234 264 240 264 C246 264 254 266 265 261" />
        <path className="ha-line ha-line-soft" d="M228 273 C236 277 244 277 252 273" />
        <path className="ha-line ha-line-soft" d="M232 296 C237 300 243 300 248 296" />
      </g>

      {/* Eye holes: a soft blue light, with a blurred halo behind */}
      <g className="ha-eyes">
        <g className="ha-eye-glow" filter="url(#ha-glow)">
          <path d={LEFT_EYE} />
          <path d={RIGHT_EYE} />
        </g>
        <path d={LEFT_EYE} />
        <path d={RIGHT_EYE} />
      </g>
    </svg>
  );
}
