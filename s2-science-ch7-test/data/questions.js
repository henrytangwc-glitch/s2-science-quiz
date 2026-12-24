// 2026–2027 Form 2 Science (First Term) — Chapter 7 Test
// All 50 original marks converted into 36 interactive multiple-choice questions scaled x2 = 100 marks.

const CH7_DIAGRAMS = {
  mouseGasExchange: `
    <div class="diagram-card">
      <svg viewBox="0 0 360 156" class="science-svg" role="img" aria-label="Experimental set-up studying gas exchange in a mouse with soda lime, limewater, mouse chamber, and hydrogencarbonate indicator">
        <rect x="4" y="4" width="352" height="148" rx="16" fill="#FCF9FF" stroke="#EADCF8" stroke-width="2" />
        <!-- Air in arrow -->
        <text x="16" y="34" font-size="11" font-weight="800" fill="#5D4878">air</text>
        <path d="M14 21 H42" stroke="#FF78BE" stroke-width="2.5" stroke-linecap="round" />
        <polyline points="36,16 43,21 36,26" fill="none" stroke="#FF78BE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Vacuum pump arrow -->
        <path d="M276 21 H318" stroke="#9B7EDE" stroke-width="2.5" stroke-linecap="round" />
        <polyline points="312,16 319,21 312,26" fill="none" stroke="#9B7EDE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <text x="290" y="37" font-size="10.2" font-weight="800" fill="#5D4878">to vacuum</text>
        <text x="290" y="49" font-size="10.2" font-weight="800" fill="#5D4878">pump</text>

        <!-- Connecting glass tubes -->
        <g fill="none" stroke="#7A6A94" stroke-width="2.6" stroke-linejoin="round">
          <path d="M46 21 H64 V46" />
          <path d="M98 46 V21 H142 V94" />
          <path d="M154 68 V21 H206 V68" />
          <path d="M220 68 V21 H264 V94" />
          <path d="M276 68 V21" />
        </g>

        <!-- 1. U-tube with soda lime -->
        <path d="M58 46 V88 C58 106 104 106 104 88 V46" fill="none" stroke="#8C7AA8" stroke-width="14" stroke-linecap="round" />
        <path d="M58 46 V88 C58 106 104 106 104 88 V46" fill="none" stroke="#F4ECFF" stroke-width="10" stroke-linecap="round" />
        <!-- Soda lime granules -->
        <path d="M60 72 V88 C60 102 102 102 102 88 V72" fill="none" stroke="#B6A8CF" stroke-width="8" stroke-dasharray="3,2" />
        <text x="81" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#46335C">soda lime</text>

        <!-- 2. Limewater bottle -->
        <rect x="128" y="54" width="44" height="60" rx="8" fill="#FFFFFF" stroke="#8C7AA8" stroke-width="2.2" />
        <rect x="130" y="80" width="40" height="32" rx="5" fill="#E3F5FF" />
        <rect x="138" y="44" width="24" height="12" rx="3" fill="#E9DCF8" stroke="#8C7AA8" stroke-width="2" />
        <circle cx="144" cy="94" r="2.6" fill="#FFFFFF" stroke="#78BCE0" stroke-width="1" />
        <circle cx="151" cy="87" r="2.2" fill="#FFFFFF" stroke="#78BCE0" stroke-width="1" />
        <text x="150" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#46335C">limewater</text>

        <!-- 3. Mouse jar -->
        <rect x="190" y="54" width="48" height="60" rx="8" fill="#FFFFFF" stroke="#8C7AA8" stroke-width="2.2" />
        <rect x="201" y="44" width="26" height="12" rx="3" fill="#E9DCF8" stroke="#8C7AA8" stroke-width="2" />
        <!-- Cute mouse silhouette -->
        <ellipse cx="215" cy="103" rx="12" ry="7" fill="#D5C8E4" stroke="#6F5B88" stroke-width="1.6" />
        <circle cx="225" cy="98" r="4" fill="#FFD1E8" stroke="#6F5B88" stroke-width="1.3" />
        <circle cx="223" cy="102" r="1.3" fill="#3A2B4C" />
        <path d="M203 105 Q196 108 194 102" fill="none" stroke="#6F5B88" stroke-width="1.6" stroke-linecap="round" />
        <text x="208" y="132" text-anchor="middle" font-size="10.2" font-weight="800" fill="#46335C">mouse</text>

        <!-- 4. Hydrogencarbonate indicator bottle -->
        <rect x="252" y="54" width="44" height="60" rx="8" fill="#FFFFFF" stroke="#8C7AA8" stroke-width="2.2" />
        <rect x="254" y="80" width="40" height="32" rx="5" fill="#FFD3DE" />
        <rect x="262" y="44" width="24" height="12" rx="3" fill="#E9DCF8" stroke="#8C7AA8" stroke-width="2" />
        <circle cx="268" cy="95" r="2.5" fill="#FFFFFF" stroke="#E07596" stroke-width="1" />
        <circle cx="275" cy="87" r="2" fill="#FFFFFF" stroke="#E07596" stroke-width="1" />
        <text x="288" y="129" text-anchor="middle" font-size="8.8" font-weight="800" fill="#46335C">hydrogencarbonate</text>
        <text x="288" y="141" text-anchor="middle" font-size="8.8" font-weight="800" fill="#46335C">indicator</text>
      </svg>
    </div>
  `,

  twoDestarchedPlants: `
    <div class="diagram-card">
      <svg viewBox="0 0 340 164" class="science-svg" role="img" aria-label="Plant X placed in sunlight and Plant Y placed inside a light-proof container">
        <rect x="4" y="4" width="332" height="156" rx="16" fill="#FFFBF2" stroke="#EADCF8" stroke-width="2" />
        <line x1="22" y1="142" x2="318" y2="142" stroke="#D8C8EE" stroke-width="2.5" stroke-linecap="round" />

        <!-- Sunlight arrows for Plant X -->
        <circle cx="42" cy="34" r="14" fill="#FFD86B" />
        <g stroke="#EFA624" stroke-width="2.3" stroke-linecap="round">
          <line x1="58" y1="42" x2="84" y2="58" />
          <polyline points="77,60 85,59 81,51" fill="none" />
          <line x1="50" y1="53" x2="76" y2="69" />
          <polyline points="69,71 77,70 73,62" fill="none" />
        </g>
        <text x="42" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B5720C">sunlight</text>

        <!-- Plant X -->
        <text x="118" y="30" text-anchor="middle" font-size="12.5" font-weight="900" fill="#3A2B4C">Plant X</text>
        <polygon points="98,112 138,112 132,141 104,141" fill="#E39774" stroke="#B66B4C" stroke-width="2" />
        <rect x="94" y="106" width="48" height="8" rx="4" fill="#EEAA88" stroke="#B66B4C" stroke-width="2" />
        <path d="M118 106 V60" stroke="#369A6B" stroke-width="3.5" stroke-linecap="round" />
        <ellipse cx="101" cy="88" rx="17" ry="8" transform="rotate(-20 101 88)" fill="#62C78B" stroke="#2F8558" stroke-width="1.8" />
        <ellipse cx="135" cy="88" rx="17" ry="8" transform="rotate(20 135 88)" fill="#62C78B" stroke="#2F8558" stroke-width="1.8" />
        <ellipse cx="104" cy="68" rx="16" ry="8" transform="rotate(-15 104 68)" fill="#72D49A" stroke="#2F8558" stroke-width="1.8" />
        <ellipse cx="132" cy="68" rx="16" ry="8" transform="rotate(15 132 68)" fill="#72D49A" stroke="#2F8558" stroke-width="1.8" />

        <!-- Plant Y inside light-proof container -->
        <text x="234" y="30" text-anchor="middle" font-size="12.5" font-weight="900" fill="#3A2B4C">Plant Y</text>
        <path d="M188 142 V76 C188 44 280 44 280 76 V142 Z" fill="#463D57" fill-opacity="0.2" stroke="#3A2B4C" stroke-width="3" />
        <polygon points="214,112 254,112 248,141 220,141" fill="#E39774" stroke="#B66B4C" stroke-width="2" />
        <rect x="210" y="106" width="48" height="8" rx="4" fill="#EEAA88" stroke="#B66B4C" stroke-width="2" />
        <path d="M234 106 V64" stroke="#369A6B" stroke-width="3.5" stroke-linecap="round" />
        <ellipse cx="218" cy="90" rx="15" ry="7.5" transform="rotate(-20 218 90)" fill="#62C78B" stroke="#2F8558" stroke-width="1.8" />
        <ellipse cx="250" cy="90" rx="15" ry="7.5" transform="rotate(20 250 90)" fill="#62C78B" stroke="#2F8558" stroke-width="1.8" />
        <ellipse cx="221" cy="71" rx="14" ry="7" transform="rotate(-15 221 71)" fill="#72D49A" stroke="#2F8558" stroke-width="1.8" />
        <ellipse cx="247" cy="71" rx="14" ry="7" transform="rotate(15 247 71)" fill="#72D49A" stroke="#2F8558" stroke-width="1.8" />

        <!-- Label -->
        <line x1="278" y1="84" x2="292" y2="84" stroke="#3A2B4C" stroke-width="1.6" />
        <text x="309" y="81" text-anchor="middle" font-size="9.5" font-weight="800" fill="#3A2B4C">light-proof</text>
        <text x="309" y="93" text-anchor="middle" font-size="9.5" font-weight="800" fill="#3A2B4C">container</text>
      </svg>
    </div>
  `,

  variegatedPlant: `
    <div class="diagram-card">
      <svg viewBox="0 0 350 162" class="science-svg" role="img" aria-label="Table lamp shining on a potted variegated plant and zoomed-in Leaf X showing green outer part and non-green inner part">
        <rect x="4" y="4" width="342" height="154" rx="16" fill="#FFFDF5" stroke="#EADCF8" stroke-width="2" />
        <!-- Table lamp -->
        <ellipse cx="42" cy="134" rx="22" ry="7" fill="#D5C2F5" stroke="#8464B8" stroke-width="2" />
        <path d="M36 128 Q26 94 48 76" fill="none" stroke="#8464B8" stroke-width="4" stroke-linecap="round" />
        <path d="M44 66 L76 54 L88 84 L56 96 Z" fill="#FFB2DA" stroke="#C75A95" stroke-width="2" />
        <polygon points="82,62 124,48 124,112 70,92" fill="#FFF2A8" opacity="0.45" />
        <text x="48" y="30" text-anchor="middle" font-size="10.2" font-weight="800" fill="#5D4878">table lamp</text>
        <text x="48" y="42" text-anchor="middle" font-size="10.2" font-weight="800" fill="#5D4878">turned on</text>

        <!-- Potted variegated plant -->
        <polygon points="124,110 168,110 161,140 131,140" fill="#E39774" stroke="#B66B4C" stroke-width="2" />
        <rect x="120" y="103" width="52" height="8" rx="4" fill="#EEAA88" stroke="#B66B4C" stroke-width="2" />
        <path d="M146 103 V52" stroke="#2E9666" stroke-width="3.5" stroke-linecap="round" />
        <!-- Variegated leaves -->
        <g>
          <ellipse cx="128" cy="84" rx="18" ry="9" transform="rotate(-22 128 84)" fill="#4BBF80" stroke="#2D8054" stroke-width="1.6" />
          <ellipse cx="128" cy="84" rx="9" ry="4" transform="rotate(-22 128 84)" fill="#F9F4D6" />
          <ellipse cx="164" cy="84" rx="18" ry="9" transform="rotate(20 164 84)" fill="#4BBF80" stroke="#2D8054" stroke-width="1.6" />
          <ellipse cx="164" cy="84" rx="9" ry="4" transform="rotate(20 164 84)" fill="#F9F4D6" />
          <ellipse cx="146" cy="56" rx="17" ry="11" fill="#4BBF80" stroke="#2D8054" stroke-width="1.6" />
          <ellipse cx="146" cy="56" rx="8" ry="5" fill="#F9F4D6" />
        </g>
        <text x="146" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#46335C">variegated plant</text>

        <!-- Arrow to zoomed Leaf X -->
        <path d="M188 76 H216" stroke="#FF78BE" stroke-width="2.8" stroke-linecap="round" />
        <polyline points="210,70 218,76 210,82" fill="none" stroke="#FF78BE" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Zoomed Leaf X -->
        <path d="M274 128 V116" stroke="#2E9666" stroke-width="3.5" stroke-linecap="round" />
        <path d="M274 34 C308 46, 314 96, 274 118 C234 96, 240 46, 274 34 Z" fill="#42B576" stroke="#2A7A4E" stroke-width="2.4" />
        <path d="M274 52 C292 60, 294 88, 274 102 C254 88, 256 60, 274 52 Z" fill="#FAF6DC" stroke="#D5CEA8" stroke-width="1.5" />
        <text x="274" y="144" text-anchor="middle" font-size="11.5" font-weight="900" fill="#3A2B4C">leaf X</text>

        <!-- Labels on Leaf X -->
        <line x1="276" y1="68" x2="294" y2="28" stroke="#3A2B4C" stroke-width="1.4" />
        <text x="302" y="22" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5D4878">non-green part</text>
        <line x1="298" y1="90" x2="314" y2="108" stroke="#3A2B4C" stroke-width="1.4" />
        <text x="316" y="121" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2A7A4E">green part</text>
      </svg>
    </div>
  `,

  starchTestSteps: `
    <div class="diagram-card">
      <svg viewBox="0 0 360 142" class="science-svg" role="img" aria-label="Four steps of iodine starch test: Step 1 hot alcohol with question mark underneath, Step 2 boiling water over Bunsen burner, Step 3 hot water, Step 4 iodine solution">
        <rect x="4" y="4" width="352" height="134" rx="16" fill="#FCF9FF" stroke="#EADCF8" stroke-width="2" />

        <!-- Step 1: Hot alcohol in water bath -->
        <g transform="translate(8, 10)">
          <text x="40" y="12" text-anchor="middle" font-size="11" font-weight="900" fill="#6E47B5">step 1</text>
          <rect x="20" y="34" width="40" height="44" rx="4" fill="#E8F6FF" stroke="#7A6A94" stroke-width="2" />
          <rect x="33" y="20" width="14" height="50" rx="6" fill="#FFF2F8" stroke="#7A6A94" stroke-width="1.8" />
          <ellipse cx="40" cy="54" rx="4" ry="9" fill="#5EC28A" />
          <!-- Tripod + ? -->
          <line x1="16" y1="78" x2="64" y2="78" stroke="#7A6A94" stroke-width="2.5" />
          <line x1="20" y1="78" x2="16" y2="112" stroke="#7A6A94" stroke-width="2" />
          <line x1="60" y1="78" x2="64" y2="112" stroke="#7A6A94" stroke-width="2" />
          <text x="40" y="106" text-anchor="middle" font-size="22" font-weight="900" fill="#E855A3">?</text>
          <text x="40" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#46335C">hot alcohol</text>
        </g>

        <!-- Step 2: Boiling water over Bunsen burner -->
        <g transform="translate(96, 10)">
          <text x="40" y="12" text-anchor="middle" font-size="11" font-weight="900" fill="#6E47B5">step 2</text>
          <rect x="20" y="34" width="40" height="44" rx="4" fill="#DCF4FF" stroke="#7A6A94" stroke-width="2" />
          <ellipse cx="40" cy="58" rx="9" ry="5" transform="rotate(-25 40 58)" fill="#4BBF80" />
          <line x1="16" y1="78" x2="64" y2="78" stroke="#7A6A94" stroke-width="2.5" />
          <line x1="20" y1="78" x2="16" y2="112" stroke="#7A6A94" stroke-width="2" />
          <line x1="60" y1="78" x2="64" y2="112" stroke="#7A6A94" stroke-width="2" />
          <!-- Bunsen burner & flame -->
          <path d="M40 81 C45 87 43 93 40 95 C37 93 35 87 40 81 Z" fill="#FF9F43" />
          <rect x="37" y="95" width="6" height="14" fill="#8C7AA8" />
          <rect x="30" y="108" width="20" height="4" rx="2" fill="#8C7AA8" />
          <text x="40" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#46335C">boiling water</text>
        </g>

        <!-- Step 3: Hot water rinse -->
        <g transform="translate(184, 10)">
          <text x="40" y="12" text-anchor="middle" font-size="11" font-weight="900" fill="#6E47B5">step 3</text>
          <rect x="18" y="42" width="44" height="58" rx="5" fill="#E8F8FF" stroke="#7A6A94" stroke-width="2" />
          <ellipse cx="40" cy="72" rx="11" ry="6" transform="rotate(-35 40 72)" fill="#F7F1D5" stroke="#B5A982" stroke-width="1.5" />
          <text x="40" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#46335C">hot water</text>
        </g>

        <!-- Step 4: Iodine solution -->
        <g transform="translate(272, 10)">
          <text x="40" y="12" text-anchor="middle" font-size="11" font-weight="900" fill="#6E47B5">step 4</text>
          <!-- Dropper -->
          <line x1="20" y1="30" x2="40" y2="54" stroke="#C27D38" stroke-width="5" stroke-linecap="round" />
          <circle cx="43" cy="64" r="3" fill="#B5712E" />
          <!-- Dish + leaf -->
          <ellipse cx="42" cy="92" rx="26" ry="11" fill="#FFFFFF" stroke="#8C7AA8" stroke-width="2" />
          <ellipse cx="42" cy="91" rx="14" ry="6" fill="#EAE2C5" stroke="#9B8D68" stroke-width="1.4" />
          <text x="40" y="124" text-anchor="middle" font-size="9.5" font-weight="800" fill="#46335C">iodine solution</text>
        </g>
      </svg>
    </div>
  `,

  snailLeafTubes: `
    <div class="diagram-card">
      <svg viewBox="0 0 360 166" class="science-svg" role="img" aria-label="Four stoppered test tubes A (snail), B (leaf), C (snail and leaf), D (indicator only) with red hydrogencarbonate indicator under bright table lamp">
        <rect x="4" y="4" width="352" height="158" rx="16" fill="#FFFDF8" stroke="#EADCF8" stroke-width="2" />

        <!-- Tube A: Snail -->
        <g transform="translate(28, 18)">
          <rect x="8" y="0" width="22" height="12" rx="3" fill="#D9C6EE" stroke="#7A6A94" stroke-width="1.8" />
          <path d="M8 12 V102 C8 114 30 114 30 102 V12 Z" fill="#FFFFFF" stroke="#7A6A94" stroke-width="2" />
          <path d="M9 84 V102 C9 112 29 112 29 102 V84 Z" fill="#FF9AB2" />
          <!-- Cute snail -->
          <circle cx="20" cy="60" r="7" fill="#E3B58F" stroke="#9E6E49" stroke-width="1.5" />
          <path d="M12 67 Q20 69 27 65" stroke="#B68B6B" stroke-width="2.5" stroke-linecap="round" />
          <text x="19" y="130" text-anchor="middle" font-size="12" font-weight="900" fill="#3A2B4C">A</text>
          <text x="19" y="142" text-anchor="middle" font-size="9" font-weight="800" fill="#6C5A82">snail</text>
        </g>

        <!-- Tube B: Leaf -->
        <g transform="translate(86, 18)">
          <rect x="8" y="0" width="22" height="12" rx="3" fill="#D9C6EE" stroke="#7A6A94" stroke-width="1.8" />
          <path d="M8 12 V102 C8 114 30 114 30 102 V12 Z" fill="#FFFFFF" stroke="#7A6A94" stroke-width="2" />
          <path d="M9 84 V102 C9 112 29 112 29 102 V84 Z" fill="#FF9AB2" />
          <!-- Hanging green leaf -->
          <line x1="19" y1="12" x2="19" y2="30" stroke="#7A6A94" stroke-width="1.4" />
          <path d="M19 30 C27 38, 27 56, 19 64 C11 56, 11 38, 19 30 Z" fill="#55C484" stroke="#2D8054" stroke-width="1.6" />
          <text x="19" y="130" text-anchor="middle" font-size="12" font-weight="900" fill="#3A2B4C">B</text>
          <text x="19" y="142" text-anchor="middle" font-size="9" font-weight="800" fill="#6C5A82">leaf</text>
        </g>

        <!-- Tube C: Snail + Leaf -->
        <g transform="translate(144, 18)">
          <rect x="8" y="0" width="22" height="12" rx="3" fill="#D9C6EE" stroke="#7A6A94" stroke-width="1.8" />
          <path d="M8 12 V102 C8 114 30 114 30 102 V12 Z" fill="#FFFFFF" stroke="#7A6A94" stroke-width="2" />
          <path d="M9 84 V102 C9 112 29 112 29 102 V84 Z" fill="#FF9AB2" />
          <!-- Leaf + Snail -->
          <line x1="19" y1="12" x2="19" y2="26" stroke="#7A6A94" stroke-width="1.4" />
          <path d="M19 26 C26 34, 26 50, 19 56 C12 50, 12 34, 19 26 Z" fill="#55C484" stroke="#2D8054" stroke-width="1.5" />
          <circle cx="20" cy="68" r="6.5" fill="#E3B58F" stroke="#9E6E49" stroke-width="1.5" />
          <text x="19" y="130" text-anchor="middle" font-size="12" font-weight="900" fill="#3A2B4C">C</text>
          <text x="19" y="142" text-anchor="middle" font-size="9" font-weight="800" fill="#6C5A82">snail+leaf</text>
        </g>

        <!-- Tube D: Control (indicator only) -->
        <g transform="translate(202, 18)">
          <rect x="8" y="0" width="22" height="12" rx="3" fill="#D9C6EE" stroke="#7A6A94" stroke-width="1.8" />
          <path d="M8 12 V102 C8 114 30 114 30 102 V12 Z" fill="#FFFFFF" stroke="#7A6A94" stroke-width="2" />
          <path d="M9 84 V102 C9 112 29 112 29 102 V84 Z" fill="#FF9AB2" />
          <text x="19" y="130" text-anchor="middle" font-size="12" font-weight="900" fill="#3A2B4C">D</text>
          <text x="19" y="142" text-anchor="middle" font-size="9" font-weight="800" fill="#6C5A82">empty</text>
        </g>

        <!-- Lamp shining onto tubes -->
        <g transform="translate(262, 24)">
          <ellipse cx="48" cy="106" rx="22" ry="7" fill="#D5C2F5" stroke="#8464B8" stroke-width="2" />
          <path d="M52 100 Q64 62 42 40" fill="none" stroke="#8464B8" stroke-width="4" stroke-linecap="round" />
          <path d="M44 26 L16 38 L24 64 L52 52 Z" fill="#FFB2DA" stroke="#C75A95" stroke-width="2" />
          <polygon points="18,40 -18,22 -18,86 24,62" fill="#FFF2A8" opacity="0.45" />
          <text x="44" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5D4878">bright light</text>
        </g>

        <!-- Indicator caption -->
        <text x="275" y="114" text-anchor="middle" font-size="8.8" font-weight="800" fill="#C43B68">red indicator</text>
      </svg>
    </div>
  `
};

function makeVariegatedLeafSVG(outerColor, innerColor, outerLabel, innerLabel) {
  return `
    <div class="leaf-option-wrap">
      <svg viewBox="0 0 140 112" class="leaf-svg" role="img" aria-label="Variegated leaf with outer green part ${outerLabel} and inner non-green part ${innerLabel}">
        <path d="M70 104 V92" stroke="#6B5B7B" stroke-width="3.5" stroke-linecap="round" />
        <!-- Outer originally green part -->
        <path d="M70 12 C108 26, 114 76, 70 94 C26 76, 32 26, 70 12 Z" fill="${outerColor}" stroke="#3A2B4C" stroke-width="2.4" />
        <!-- Inner originally non-green part -->
        <path d="M70 30 C89 39, 91 66, 70 80 C49 66, 51 39, 70 30 Z" fill="${innerColor}" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3,2" />
      </svg>
      <div class="leaf-caption">
        <span>Green part: <strong>${outerLabel}</strong></span>
        <span>Non-green: <strong>${innerLabel}</strong></span>
      </div>
    </div>
  `;
}

function makeGasComboHTML(lime, hc) {
  return `
    <div class="combo-opt">
      <span>Limewater: <strong>${lime}</strong></span>
      <span>Indicator: <strong>${hc}</strong></span>
    </div>
  `;
}

function makeAirPercentHTML(co2, n2, o2, noble) {
  return `
    <div class="air-grid-opt">
      <span>CO₂ <strong>${co2}</strong></span>
      <span>N₂ <strong>${n2}</strong></span>
      <span>O₂ <strong>${o2}</strong></span>
      <span>Noble <strong>${noble}</strong></span>
    </div>
  `;
}

window.QUIZ_QUESTIONS = [
  // ================= SECTION A: Multiple Choice (10 x 4 = 40 marks) =================
  {
    id: 'A1',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'Which of the following are noble gases?\n(1) Water vapor   (2) Neon   (3) Helium',
    options: [
      { id: 'A', label: 'A', text: '(1) and (2) only' },
      { id: 'B', label: 'B', text: '(1) and (3) only' },
      { id: 'C', label: 'C', text: '(2) and (3) only' },
      { id: 'D', label: 'D', text: '(1), (2) and (3)' }
    ],
    correctId: 'C',
    explanation: 'Neon and helium are noble gases (along with argon). Water vapor is not a noble gas.'
  },
  {
    id: 'A2',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'A student tests an unknown gas with a glowing splint and limewater. The glowing splint relights and the limewater remains colorless. What is the unknown gas?',
    options: [
      { id: 'A', label: 'A', text: 'Nitrogen' },
      { id: 'B', label: 'B', text: 'Carbon dioxide' },
      { id: 'C', label: 'C', text: 'Oxygen' },
      { id: 'D', label: 'D', text: 'Argon' }
    ],
    correctId: 'C',
    explanation: 'Oxygen relights a glowing splint and does not turn colorless limewater milky.'
  },
  {
    id: 'A3',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    context: 'The experimental set-up below is used to study gas exchange in animals.',
    diagramHtml: CH7_DIAGRAMS.mouseGasExchange,
    prompt: 'What is the use of the soda lime in the U-tube?',
    options: [
      { id: 'A', label: 'A', text: 'To provide oxygen' },
      { id: 'B', label: 'B', text: 'To absorb water vapor' },
      { id: 'C', label: 'C', text: 'To absorb nutrients' },
      { id: 'D', label: 'D', text: 'To absorb carbon dioxide' }
    ],
    correctId: 'D',
    explanation: 'Soda lime absorbs carbon dioxide from the incoming air so that any carbon dioxide detected after the mouse must come from the mouse.'
  },
  {
    id: 'A4',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    context: 'Refer to the mouse gas-exchange set-up again.',
    diagramHtml: CH7_DIAGRAMS.mouseGasExchange,
    prompt: 'Which combination of the colours of limewater and hydrogencarbonate indicator is correct at the end of the experiment?',
    options: [
      { id: 'A', label: 'A', html: makeGasComboHTML('Colourless', 'Yellow'), reviewText: 'Limewater: Colourless | Indicator: Yellow' },
      { id: 'B', label: 'B', html: makeGasComboHTML('Milky', 'Red'), reviewText: 'Limewater: Milky | Indicator: Red' },
      { id: 'C', label: 'C', html: makeGasComboHTML('Milky', 'Yellow'), reviewText: 'Limewater: Milky | Indicator: Yellow' },
      { id: 'D', label: 'D', html: makeGasComboHTML('Colourless', 'Red'), reviewText: 'Limewater: Colourless | Indicator: Red' }
    ],
    correctId: 'A',
    explanation: 'Soda lime removes carbon dioxide from the incoming air, so the limewater stays colourless. The mouse releases carbon dioxide during respiration, turning the hydrogencarbonate indicator yellow.'
  },
  {
    id: 'A5',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'Which of the following states the raw materials needed for photosynthesis?',
    options: [
      { id: 'A', label: 'A', text: 'Water and glucose' },
      { id: 'B', label: 'B', text: 'Oxygen and carbon dioxide' },
      { id: 'C', label: 'C', text: 'Glucose and oxygen' },
      { id: 'D', label: 'D', text: 'Carbon dioxide and water' }
    ],
    correctId: 'D',
    explanation: 'Plants use carbon dioxide and water as the raw materials for photosynthesis (with light energy absorbed by chlorophyll) to make glucose and oxygen.'
  },
  {
    id: 'A6',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    context: 'Two destarched plants are treated under different conditions as shown below. After the experiment, only plant X turns iodine solution from brown to blue-black.',
    diagramHtml: CH7_DIAGRAMS.twoDestarchedPlants,
    prompt: 'Which of the following conclusions can be drawn from the experiment?',
    options: [
      { id: 'A', label: 'A', text: 'Chlorophyll is necessary for photosynthesis to take place.' },
      { id: 'B', label: 'B', text: 'Light is necessary for photosynthesis to take place.' },
      { id: 'C', label: 'C', text: 'Carbon dioxide is necessary for photosynthesis to take place.' },
      { id: 'D', label: 'D', text: 'Water is necessary for photosynthesis to take place.' }
    ],
    correctId: 'B',
    explanation: 'Only plant X (exposed to sunlight) produced starch, while plant Y (inside the light-proof container) did not. Therefore, light is necessary for photosynthesis.'
  },
  {
    id: 'A7',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'Which of the following substances is the by-product of photosynthesis?',
    options: [
      { id: 'A', label: 'A', text: 'Carbon dioxide' },
      { id: 'B', label: 'B', text: 'Oxygen' },
      { id: 'C', label: 'C', text: 'Water' },
      { id: 'D', label: 'D', text: 'Starch' }
    ],
    correctId: 'B',
    explanation: 'Glucose (stored as starch) is the food produced by photosynthesis, and oxygen is released as the by-product.'
  },
  {
    id: 'A8',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'Which of the following shows the correct percentages of different gases in air?',
    options: [
      { id: 'A', label: 'A', html: makeAirPercentHTML('78%', '21%', '0.9%', '0.03%'), reviewText: 'CO₂: 78%, N₂: 21%, O₂: 0.9%, Noble gases: 0.03%' },
      { id: 'B', label: 'B', html: makeAirPercentHTML('0.03%', '78%', '21%', '0.9%'), reviewText: 'CO₂: 0.03%, N₂: 78%, O₂: 21%, Noble gases: 0.9%' },
      { id: 'C', label: 'C', html: makeAirPercentHTML('0.9%', '0.03%', '78%', '21%'), reviewText: 'CO₂: 0.9%, N₂: 0.03%, O₂: 78%, Noble gases: 21%' },
      { id: 'D', label: 'D', html: makeAirPercentHTML('21%', '0.9%', '0.03%', '78%'), reviewText: 'CO₂: 21%, N₂: 0.9%, O₂: 0.03%, Noble gases: 78%' }
    ],
    correctId: 'B',
    explanation: 'Air consists of about 78% nitrogen, 21% oxygen, 0.9% noble gases (mainly argon), and 0.03% carbon dioxide.'
  },
  {
    id: 'A9',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'Which of the following is the correct pathway of air entering the human breathing system?',
    options: [
      { id: 'A', label: 'A', text: 'air sacs → bronchioles → bronchi → trachea → nasal cavity' },
      { id: 'B', label: 'B', text: 'air sacs → trachea → bronchioles → bronchi → nasal cavity' },
      { id: 'C', label: 'C', text: 'nasal cavity → bronchi → bronchioles → trachea → air sacs' },
      { id: 'D', label: 'D', text: 'nasal cavity → trachea → bronchi → bronchioles → air sacs' }
    ],
    correctId: 'D',
    explanation: 'When we breathe in, air travels from the nasal cavity down the trachea, into the bronchi and smaller bronchioles, and finally reaches the air sacs.'
  },
  {
    id: 'A10',
    part: 'Section A',
    partLabel: 'Multiple Choice',
    partColor: 'rose',
    marks: 4,
    type: 'mc',
    prompt: 'Where does gas exchange take place in the human breathing system?',
    options: [
      { id: 'A', label: 'A', text: 'Air sacs' },
      { id: 'B', label: 'B', text: 'Trachea' },
      { id: 'C', label: 'C', text: 'Bronchi' },
      { id: 'D', label: 'D', text: 'Nasal cavity' }
    ],
    correctId: 'A',
    explanation: 'Gas exchange between air and blood takes place across the thin walls of the air sacs in the lungs.'
  },

  // ================= SECTION B: Matching (3 x 2 = 6 marks) =================
  {
    id: 'B1',
    part: 'Section B',
    partLabel: 'Matching',
    partColor: 'lavender',
    marks: 2,
    type: 'mc',
    context: 'Match each gas from air with its daily function.',
    prompt: 'Which function matches Helium?',
    options: [
      { id: 'A', label: 'A', text: 'Filling light bulbs' },
      { id: 'B', label: 'B', text: 'Filling balloons and airships' },
      { id: 'C', label: 'C', text: 'Filling food packages' }
    ],
    correctId: 'B',
    explanation: 'Helium has a very low density and does not burn, making it ideal for filling balloons and airships.'
  },
  {
    id: 'B2',
    part: 'Section B',
    partLabel: 'Matching',
    partColor: 'lavender',
    marks: 2,
    type: 'mc',
    context: 'Match each gas from air with its daily function.',
    prompt: 'Which function matches Nitrogen?',
    options: [
      { id: 'A', label: 'A', text: 'Filling light bulbs' },
      { id: 'B', label: 'B', text: 'Filling balloons and airships' },
      { id: 'C', label: 'C', text: 'Filling food packages' }
    ],
    correctId: 'C',
    explanation: 'Nitrogen is unreactive and is used to fill food packages to keep oxygen out and prevent food from going bad.'
  },
  {
    id: 'B3',
    part: 'Section B',
    partLabel: 'Matching',
    partColor: 'lavender',
    marks: 2,
    type: 'mc',
    context: 'Match each gas from air with its daily function.',
    prompt: 'Which function matches Argon?',
    options: [
      { id: 'A', label: 'A', text: 'Filling light bulbs' },
      { id: 'B', label: 'B', text: 'Filling balloons and airships' },
      { id: 'C', label: 'C', text: 'Filling food packages' }
    ],
    correctId: 'A',
    explanation: 'Argon is an unreactive noble gas commonly used to fill light bulbs to prevent the metal filament from burning out.'
  },

  // ================= SECTION C: Fill in the Blanks -> MC (5 x 2 = 10 marks) =================
  {
    id: 'C1',
    part: 'Section C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 2,
    type: 'mc',
    promptHtml: 'Before testing for photosynthesis, a plant is put in the dark to remove all <span class="blank-slot">(A)</span> from its leaves.',
    prompt: 'Before testing for photosynthesis, a plant is put in the dark to remove all (A) from its leaves.',
    options: [
      { id: 'A', label: 'A', text: 'starch' },
      { id: 'B', label: 'B', text: 'chlorophyll' },
      { id: 'C', label: 'C', text: 'oxygen' },
      { id: 'D', label: 'D', text: 'water' }
    ],
    correctId: 'A',
    explanation: 'Placing the plant in the dark removes existing starch from its leaves (destarching).'
  },
  {
    id: 'C2',
    part: 'Section C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 2,
    type: 'mc',
    promptHtml: 'During photosynthesis, light energy is absorbed by <span class="blank-slot">(B)</span>, a green pigment in chloroplast.',
    prompt: 'During photosynthesis, light energy is absorbed by (B), a green pigment in chloroplast.',
    options: [
      { id: 'A', label: 'A', text: 'thermal energy' },
      { id: 'B', label: 'B', text: 'chlorophyll' },
      { id: 'C', label: 'C', text: 'glucose' },
      { id: 'D', label: 'D', text: 'iodine' }
    ],
    correctId: 'B',
    explanation: 'Chlorophyll is the green pigment in chloroplasts that absorbs light energy for photosynthesis.'
  },
  {
    id: 'C3',
    part: 'Section C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 2,
    type: 'mc',
    promptHtml: 'In our bodies, the <span class="blank-slot">(C)</span> energy in food is converted into thermal energy by a process called (D).',
    prompt: 'In our bodies, the (C) energy in food is converted into thermal energy by a process called (D). What is (C)?',
    options: [
      { id: 'A', label: 'A', text: 'kinetic' },
      { id: 'B', label: 'B', text: 'light' },
      { id: 'C', label: 'C', text: 'chemical' },
      { id: 'D', label: 'D', text: 'sound' }
    ],
    correctId: 'C',
    explanation: 'Food stores chemical energy, which is released and converted into other useful forms such as thermal energy in our bodies.'
  },
  {
    id: 'C4',
    part: 'Section C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 2,
    type: 'mc',
    promptHtml: 'In our bodies, the chemical energy in food is converted into thermal energy by a process called <span class="blank-slot">(D)</span>.',
    prompt: 'In our bodies, the chemical energy in food is converted into thermal energy by a process called (D).',
    options: [
      { id: 'A', label: 'A', text: 'photosynthesis' },
      { id: 'B', label: 'B', text: 'respiration' },
      { id: 'C', label: 'C', text: 'evaporation' },
      { id: 'D', label: 'D', text: 'digestion' }
    ],
    correctId: 'B',
    explanation: 'Respiration takes place in living cells to break down food and convert chemical energy into thermal and other forms of energy.'
  },
  {
    id: 'C5',
    part: 'Section C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 2,
    type: 'mc',
    promptHtml: 'There is no test for nitrogen gas because it is <span class="blank-slot">(E)</span>.',
    prompt: 'There is no test for nitrogen gas because it is (E).',
    options: [
      { id: 'A', label: 'A', text: 'unreactive' },
      { id: 'B', label: 'B', text: 'flammable' },
      { id: 'C', label: 'C', text: 'heavy' },
      { id: 'D', label: 'D', text: 'green' }
    ],
    correctId: 'A',
    explanation: 'Nitrogen gas is very unreactive, so there is no simple chemical test to identify it directly.'
  },

  // ================= SECTION D Q1: Variegated Leaf Investigation (24 marks) =================
  {
    id: 'D1a',
    part: 'Section D',
    partLabel: 'Lab Q1 • Variegated Leaf',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Gary destarches a potted plant with variegated leaves and places it under a bright table lamp for four hours. Then he tests leaf X for starch.',
    diagramHtml: CH7_DIAGRAMS.variegatedPlant,
    prompt: 'What is the objective of this experiment?',
    options: [
      { id: 'A', label: 'A', text: 'To investigate whether light is needed for photosynthesis' },
      { id: 'B', label: 'B', text: 'To investigate whether chlorophyll is needed for photosynthesis' },
      { id: 'C', label: 'C', text: 'To investigate whether carbon dioxide is needed for photosynthesis' },
      { id: 'D', label: 'D', text: 'To investigate whether water is needed for photosynthesis' }
    ],
    correctId: 'B',
    explanation: 'A variegated leaf has both green parts (with chlorophyll) and non-green parts (without chlorophyll), so Gary is testing whether chlorophyll is needed for photosynthesis.'
  },
  {
    id: 'D1b',
    part: 'Section D',
    partLabel: 'Lab Q1 • Variegated Leaf',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Gary destarches the variegated plant before putting it under bright light.',
    prompt: 'Why should the plant be destarched before the experiment?',
    options: [
      { id: 'A', label: 'A', text: 'To make the leaf absorb more light energy' },
      { id: 'B', label: 'B', text: 'To remove all chlorophyll from the non-green part' },
      { id: 'C', label: 'C', text: 'To ensure no starch is present before the experiment so any starch found later is made during the experiment' },
      { id: 'D', label: 'D', text: 'To kill the bacteria on the surface of the leaves' }
    ],
    correctId: 'C',
    explanation: 'Destarching removes all pre-existing starch from the leaves, ensuring that any starch detected at the end was produced during the experiment. (Suggested model answer)'
  },
  {
    id: 'D1c',
    part: 'Section D',
    partLabel: 'Lab Q1 • Variegated Leaf',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Leaf X has a green outer part (contains chlorophyll) and a non-green inner part (no chlorophyll).',
    prompt: 'Which correctly identifies the experimental set-up and control set-up in leaf X?',
    options: [
      { id: 'A', label: 'A', text: 'Experimental: Green part (contains chlorophyll) | Control: Non-green part' },
      { id: 'B', label: 'B', text: 'Experimental: Non-green part | Control: Green part (contains chlorophyll)' },
      { id: 'C', label: 'C', text: 'Experimental: Whole leaf X | Control: Table lamp' },
      { id: 'D', label: 'D', text: 'Experimental: Potted soil | Control: Green part' }
    ],
    correctId: 'A',
    explanation: 'The green part contains chlorophyll (experimental set-up), while the non-green part lacks chlorophyll and serves as the control set-up for comparison.'
  },
  {
    id: 'D1d-i',
    part: 'Section D',
    partLabel: 'Lab Q1 • Variables',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Identify the variables in Gary’s variegated leaf experiment.',
    prompt: 'What is the independent variable in this experiment?',
    options: [
      { id: 'A', label: 'A', text: 'Presence of starch' },
      { id: 'B', label: 'B', text: 'Presence of chlorophyll' },
      { id: 'C', label: 'C', text: 'Light intensity' },
      { id: 'D', label: 'D', text: 'Room temperature' }
    ],
    correctId: 'B',
    explanation: 'The independent variable is the factor being tested/compared between the two parts of the leaf — the presence of chlorophyll.'
  },
  {
    id: 'D1d-ii',
    part: 'Section D',
    partLabel: 'Lab Q1 • Variables',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Identify the variables in Gary’s variegated leaf experiment.',
    prompt: 'What is the dependent variable in this experiment?',
    options: [
      { id: 'A', label: 'A', text: 'Presence of chlorophyll' },
      { id: 'B', label: 'B', text: 'Presence of starch' },
      { id: 'C', label: 'C', text: 'Water supply' },
      { id: 'D', label: 'D', text: 'Carbon dioxide concentration' }
    ],
    correctId: 'B',
    explanation: 'The dependent variable is the outcome we test and observe at the end — the presence of starch in each part of the leaf.'
  },
  {
    id: 'D1d-iii',
    part: 'Section D',
    partLabel: 'Lab Q1 • Variables',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Identify the variables in Gary’s variegated leaf experiment.',
    prompt: 'Which of the following are control variables (kept the same) in this experiment?',
    options: [
      { id: 'A', label: 'A', text: 'Presence of chlorophyll and presence of starch' },
      { id: 'B', label: 'B', text: 'Light intensity, temperature, water supply, and carbon dioxide concentration' },
      { id: 'C', label: 'C', text: 'Only the colour of the leaf after the iodine test' },
      { id: 'D', label: 'D', text: 'Only the presence of chlorophyll' }
    ],
    correctId: 'B',
    explanation: 'To make it a fair test, light intensity, temperature, water supply, and carbon dioxide concentration must all be kept the same for both parts of the leaf.'
  },
  {
    id: 'D1e-i',
    part: 'Section D',
    partLabel: 'Lab Q1 • Starch Test',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'The diagrams below show the four steps involved in testing for starch in leaf X.',
    diagramHtml: CH7_DIAGRAMS.starchTestSteps,
    prompt: 'What is the correct sequence of the test?',
    options: [
      { id: 'A', label: 'A', text: '1 → 2 → 3 → 4' },
      { id: 'B', label: 'B', text: '1 → 4 → 2 → 3' },
      { id: 'C', label: 'C', text: '2 → 1 → 3 → 4' },
      { id: 'D', label: 'D', text: '3 → 2 → 1 → 4' }
    ],
    correctId: 'C',
    explanation: 'The correct order is: Step 2 (boiling water) → Step 1 (hot alcohol to remove chlorophyll) → Step 3 (hot water to soften and wash) → Step 4 (add iodine solution).'
  },
  {
    id: 'D1e-ii',
    part: 'Section D',
    partLabel: 'Lab Q1 • Starch Test',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.starchTestSteps,
    prompt: 'What is the purpose of Step 2 (putting the leaf in boiling water)?',
    options: [
      { id: 'A', label: 'A', text: 'To remove all chlorophyll from the leaf' },
      { id: 'B', label: 'B', text: 'To destroy the cell membranes of the leaf cells so alcohol and iodine can enter easily' },
      { id: 'C', label: 'C', text: 'To wash away excess iodine solution' },
      { id: 'D', label: 'D', text: 'To add starch to the leaf' }
    ],
    correctId: 'B',
    explanation: 'Boiling water destroys the cell membranes of the leaf cells so that hot alcohol and iodine solution can enter the cells easily. (Suggested model answer)'
  },
  {
    id: 'D1e-iii',
    part: 'Section D',
    partLabel: 'Lab Q1 • Starch Test',
    partColor: 'peach',
    marks: 4,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.starchTestSteps,
    prompt: 'Should Gary turn on the Bunsen burner in Step 1 (heating alcohol)? Explain why.',
    options: [
      { id: 'A', label: 'A', text: 'Yes, because alcohol needs direct flame to boil faster' },
      { id: 'B', label: 'B', text: 'Yes, because the leaf must stay green' },
      { id: 'C', label: 'C', text: 'No, because alcohol is flammable and may catch fire easily' },
      { id: 'D', label: 'D', text: 'No, because alcohol freezes when heated' }
    ],
    correctId: 'C',
    explanation: 'The Bunsen burner must be turned off when heating alcohol in a hot water bath because alcohol is flammable and can easily catch fire.'
  },
  {
    id: 'D1e-iv',
    part: 'Section D',
    partLabel: 'Lab Q1 • Starch Test',
    partColor: 'peach',
    marks: 4,
    type: 'mc-visual',
    context: 'Gary adds iodine solution to variegated leaf X in Step 4.',
    prompt: 'Which diagram correctly shows the result of the iodine test in leaf X?',
    options: [
      {
        id: 'A',
        label: 'A',
        html: makeVariegatedLeafSVG('#23325B', '#B7793B', 'Blue-black', 'Brown'),
        reviewText: 'Green part: blue-black; Non-green part: brown'
      },
      {
        id: 'B',
        label: 'B',
        html: makeVariegatedLeafSVG('#B7793B', '#23325B', 'Brown', 'Blue-black'),
        reviewText: 'Green part: brown; Non-green part: blue-black'
      },
      {
        id: 'C',
        label: 'C',
        html: makeVariegatedLeafSVG('#23325B', '#23325B', 'Blue-black', 'Blue-black'),
        reviewText: 'Entire leaf: blue-black'
      },
      {
        id: 'D',
        label: 'D',
        html: makeVariegatedLeafSVG('#B7793B', '#B7793B', 'Brown', 'Brown'),
        reviewText: 'Entire leaf: brown'
      }
    ],
    correctId: 'A',
    explanation: 'Only the green part contained chlorophyll and carried out photosynthesis to make starch, so it turns blue-black. The non-green part made no starch and stays brown.'
  },

  // ================= SECTION D Q2: Snail & Leaf Gas Exchange (20 marks) =================
  {
    id: 'D2a',
    part: 'Section D',
    partLabel: 'Lab Q2 • Gas Exchange',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    context: 'Chris uses four stoppered test tubes with red hydrogencarbonate indicator under bright light to study gas exchange in a snail and a leaf.',
    diagramHtml: CH7_DIAGRAMS.snailLeafTubes,
    prompt: 'Which gas is tested by hydrogencarbonate indicator?',
    options: [
      { id: 'A', label: 'A', text: 'Oxygen' },
      { id: 'B', label: 'B', text: 'Carbon dioxide' },
      { id: 'C', label: 'C', text: 'Nitrogen' },
      { id: 'D', label: 'D', text: 'Water vapour' }
    ],
    correctId: 'B',
    explanation: 'Hydrogencarbonate indicator changes colour according to the level of carbon dioxide (red at ~0.03%, yellow when higher, purple when lower).'
  },
  {
    id: 'D2b-i',
    part: 'Section D',
    partLabel: 'Lab Q2 • Gas Exchange',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.snailLeafTubes,
    prompt: 'For the investigation of gas exchange in a SNAIL, which test tubes are the experimental set-up and control set-up?',
    options: [
      { id: 'A', label: 'A', text: 'Experimental: Tube A | Control: Tube D' },
      { id: 'B', label: 'B', text: 'Experimental: Tube B | Control: Tube A' },
      { id: 'C', label: 'C', text: 'Experimental: Tube C | Control: Tube B' },
      { id: 'D', label: 'D', text: 'Experimental: Tube D | Control: Tube A' }
    ],
    correctId: 'A',
    explanation: 'Tube A contains only the snail (experimental set-up), and Tube D has no living organism (control set-up) to show the indicator does not change colour on its own.'
  },
  {
    id: 'D2b-ii',
    part: 'Section D',
    partLabel: 'Lab Q2 • Gas Exchange',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.snailLeafTubes,
    prompt: 'For the investigation of gas exchange in a LEAF, which test tubes are the experimental set-up and control set-up?',
    options: [
      { id: 'A', label: 'A', text: 'Experimental: Tube C | Control: Tube D' },
      { id: 'B', label: 'B', text: 'Experimental: Tube B | Control: Tube D' },
      { id: 'C', label: 'C', text: 'Experimental: Tube B | Control: Tube A' },
      { id: 'D', label: 'D', text: 'Experimental: Tube A | Control: Tube C' }
    ],
    correctId: 'B',
    explanation: 'Tube B contains only the leaf (experimental set-up), and Tube D has only indicator with no organism (control set-up).'
  },
  {
    id: 'D2c-i',
    part: 'Section D',
    partLabel: 'Lab Q2 • Indicator Colours',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.snailLeafTubes,
    prompt: 'All four tubes start with RED indicator. What colour is the indicator in Test Tube A (snail) after three hours?',
    options: [
      { id: 'A', label: 'A', text: 'Yellow' },
      { id: 'B', label: 'B', text: 'Purple' },
      { id: 'C', label: 'C', text: 'Red' },
      { id: 'D', label: 'D', text: 'Blue-black' }
    ],
    correctId: 'A',
    explanation: 'The snail releases carbon dioxide through respiration, raising the carbon dioxide level and turning the indicator yellow.'
  },
  {
    id: 'D2c-ii',
    part: 'Section D',
    partLabel: 'Lab Q2 • Indicator Colours',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.snailLeafTubes,
    prompt: 'What colour is the indicator in Test Tube B (leaf under bright light) after three hours?',
    options: [
      { id: 'A', label: 'A', text: 'Yellow' },
      { id: 'B', label: 'B', text: 'Purple' },
      { id: 'C', label: 'C', text: 'Red' },
      { id: 'D', label: 'D', text: 'Green' }
    ],
    correctId: 'B',
    explanation: 'Under bright light, the leaf’s rate of photosynthesis is higher than its rate of respiration, so there is a net uptake of carbon dioxide and the indicator turns purple.'
  },
  {
    id: 'D2c-iii',
    part: 'Section D',
    partLabel: 'Lab Q2 • Indicator Colours',
    partColor: 'peach',
    marks: 2,
    type: 'mc',
    diagramHtml: CH7_DIAGRAMS.snailLeafTubes,
    prompt: 'What colour is the indicator in Test Tube D (empty control tube) after three hours?',
    options: [
      { id: 'A', label: 'A', text: 'Yellow' },
      { id: 'B', label: 'B', text: 'Purple' },
      { id: 'C', label: 'C', text: 'Red' },
      { id: 'D', label: 'D', text: 'Green' }
    ],
    correctId: 'C',
    explanation: 'Tube D has no living organism, so the carbon dioxide level stays unchanged (~0.03%) and the indicator remains red.'
  },
  {
    id: 'D2d',
    part: 'Section D',
    partLabel: 'Lab Q2 • Explanation',
    partColor: 'peach',
    marks: 4,
    type: 'mc',
    context: 'In Test Tube A (containing only the snail), the indicator turns from red to yellow.',
    prompt: 'Which statement best explains the colour change of the indicator in Test Tube A?',
    options: [
      { id: 'A', label: 'A', text: 'The snail absorbs carbon dioxide during photosynthesis, lowering the carbon dioxide level' },
      { id: 'B', label: 'B', text: 'The snail only carries out respiration to release carbon dioxide, so the carbon dioxide level increases above 0.03%' },
      { id: 'C', label: 'C', text: 'The bright lamp directly turns red indicator yellow' },
      { id: 'D', label: 'D', text: 'The snail releases oxygen, which turns hydrogencarbonate indicator yellow' }
    ],
    correctId: 'B',
    explanation: 'The snail only carries out respiration and releases carbon dioxide. As the carbon dioxide concentration increases above 0.03%, the indicator turns yellow.'
  },
  {
    id: 'D2e',
    part: 'Section D',
    partLabel: 'Lab Q2 • Explanation',
    partColor: 'peach',
    marks: 4,
    type: 'mc',
    context: 'In Test Tube C (containing both the snail and the leaf under bright light), the indicator remains red after three hours.',
    prompt: 'Why does the indicator in Test Tube C remain red after three hours?',
    options: [
      { id: 'A', label: 'A', text: 'Neither the snail nor the leaf carries out respiration under bright light' },
      { id: 'B', label: 'B', text: 'The snail blocks all light from reaching the leaf' },
      { id: 'C', label: 'C', text: 'The rate of carbon dioxide uptake by the leaf for photosynthesis equals the rate of carbon dioxide release by the snail and leaf, so there is no net change in carbon dioxide level' },
      { id: 'D', label: 'D', text: 'The indicator in Tube C cannot change colour when a leaf is present' }
    ],
    correctId: 'C',
    explanation: 'In bright light, the carbon dioxide taken in by the leaf for photosynthesis balances the carbon dioxide released by respiration of the snail and leaf, keeping the carbon dioxide level unchanged (~0.03%) so the indicator stays red. (Suggested model answer)'
  }
];
