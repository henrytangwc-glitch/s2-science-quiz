// S2 Science — Unit 7: Living Things and Air (Sections 7.1–7.2, Set A)
// All 20 original marks converted to 19 interactive multiple-choice questions scaled x5 = 100 marks.

const SVG_DIAGRAMS = {
  aquariumPlants: `
    <div class="diagram-card">
      <svg viewBox="0 0 320 170" class="science-svg" role="img" aria-label="Water plants in an aquarium with gas bubbles on the leaves">
        <defs>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#D8F5FF" />
            <stop offset="100%" stop-color="#A8E4F7" />
          </linearGradient>
          <linearGradient id="sunRay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFF7C2" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#FFF7C2" stop-opacity="0" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="304" height="154" rx="18" fill="url(#waterGrad)" stroke="#92D1EB" stroke-width="3" />
        <!-- Soft light beams -->
        <polygon points="55,10 120,10 165,155 85,155" fill="url(#sunRay)" />
        <polygon points="180,10 245,10 285,155 215,155" fill="url(#sunRay)" />
        <!-- Pebbles at bottom -->
        <path d="M10 140 Q80 130 160 142 T310 138 L310 160 L10 160 Z" fill="#F2D9C2" />
        <ellipse cx="62" cy="149" rx="12" ry="6" fill="#E3C0A8" />
        <ellipse cx="145" cy="151" rx="15" ry="6" fill="#DEC4DC" />
        <ellipse cx="235" cy="148" rx="14" ry="6" fill="#D5CBE8" />
        <!-- Water plants -->
        <g stroke="#2E9E6E" stroke-width="3" fill="#4FC98E">
          <!-- Left stem -->
          <path d="M88 145 Q80 105 92 64" fill="none" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="76" cy="120" rx="14" ry="6" transform="rotate(-25 76 120)" />
          <ellipse cx="101" cy="112" rx="14" ry="6" transform="rotate(20 101 112)" />
          <ellipse cx="75" cy="94" rx="15" ry="6" transform="rotate(-20 75 94)" />
          <ellipse cx="102" cy="86" rx="14" ry="6" transform="rotate(24 102 86)" />
          <ellipse cx="86" cy="64" rx="12" ry="6" transform="rotate(-40 86 64)" />
          <!-- Center stem -->
          <path d="M164 146 Q172 100 158 50" fill="none" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="148" cy="122" rx="16" ry="6.5" transform="rotate(-22 148 122)" />
          <ellipse cx="180" cy="116" rx="16" ry="6.5" transform="rotate(22 180 116)" />
          <ellipse cx="149" cy="94" rx="16" ry="6.5" transform="rotate(-26 149 94)" />
          <ellipse cx="178" cy="86" rx="16" ry="6.5" transform="rotate(22 178 86)" />
          <ellipse cx="148" cy="67" rx="14" ry="6" transform="rotate(-20 148 67)" />
          <ellipse cx="170" cy="58" rx="13" ry="6" transform="rotate(25 170 58)" />
          <!-- Right stem -->
          <path d="M236 144 Q228 106 242 68" fill="none" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="222" cy="118" rx="14" ry="6" transform="rotate(-25 222 118)" />
          <ellipse cx="249" cy="112" rx="14" ry="6" transform="rotate(22 249 112)" />
          <ellipse cx="223" cy="92" rx="14" ry="6" transform="rotate(-20 223 92)" />
          <ellipse cx="251" cy="84" rx="14" ry="6" transform="rotate(26 251 84)" />
        </g>
        <!-- Gas bubbles on leaves & rising -->
        <g fill="#FFFFFF" fill-opacity="0.88" stroke="#76C6E8" stroke-width="1.5">
          <circle cx="80" cy="85" r="4.5" />
          <circle cx="96" cy="72" r="3.5" />
          <circle cx="92" cy="48" r="5" />
          <circle cx="152" cy="84" r="4.5" />
          <circle cx="175" cy="76" r="5" />
          <circle cx="163" cy="42" r="6" />
          <circle cx="172" cy="28" r="4" />
          <circle cx="228" cy="82" r="4" />
          <circle cx="246" cy="64" r="5" />
          <circle cx="239" cy="40" r="4.5" />
        </g>
        <!-- Label -->
        <g>
          <line x1="171" y1="41" x2="210" y2="30" stroke="#4D3D66" stroke-width="1.6" stroke-dasharray="3,2" />
          <rect x="212" y="18" width="90" height="24" rx="12" fill="#FFFFFF" fill-opacity="0.92" stroke="#D3B9F0" stroke-width="1.5" />
          <text x="257" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4D3D66">gas bubbles</text>
        </g>
      </svg>
    </div>
  `,

  gasTestTable: `
    <div class="diagram-card table-card">
      <table class="science-table" aria-label="Alice's gas test results">
        <thead>
          <tr>
            <th>Test</th>
            <th>Gas X</th>
            <th>Gas Y</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Glowing splint</td>
            <td>Goes out</td>
            <td>Goes out</td>
          </tr>
          <tr>
            <td>Hydrogencarbonate indicator</td>
            <td><span class="color-pill pill-yellow">Yellow</span></td>
            <td><span class="color-pill pill-red">Red</span></td>
          </tr>
          <tr>
            <td>Dry cobalt chloride paper</td>
            <td><span class="color-pill pill-blue">Blue</span></td>
            <td><span class="color-pill pill-pink">Pink</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `,

  idaPlantSetup: `
    <div class="diagram-card">
      <svg viewBox="0 0 320 176" class="science-svg" role="img" aria-label="Potted plant with one leaf partly covered by black paper placed in sunlight">
        <defs>
          <linearGradient id="skySoft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF9E6" />
            <stop offset="100%" stop-color="#F6F0FF" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="308" height="164" rx="18" fill="url(#skySoft)" stroke="#E9DCF8" stroke-width="2.5" />
        <!-- Sun & Sunlight arrows -->
        <circle cx="268" cy="36" r="18" fill="#FFD86B" />
        <g stroke="#F2AE30" stroke-width="2.5" stroke-linecap="round">
          <line x1="242" y1="48" x2="212" y2="66" />
          <polyline points="219,68 211,67 215,59" fill="none" />
          <line x1="252" y1="60" x2="224" y2="78" />
          <polyline points="231,80 223,79 227,71" fill="none" />
        </g>
        <text x="266" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#B87616">sunlight</text>
        <!-- Pot -->
        <polygon points="94,126 146,126 138,160 102,160" fill="#E39774" stroke="#B66B4C" stroke-width="2.5" />
        <rect x="90" y="118" width="60" height="11" rx="5" fill="#EEAA88" stroke="#B66B4C" stroke-width="2.5" />
        <!-- Stem -->
        <path d="M120 118 L120 44" stroke="#3D9A6B" stroke-width="4.5" stroke-linecap="round" />
        <!-- Regular Leaves -->
        <ellipse cx="94" cy="96" rx="23" ry="11" transform="rotate(-18 94 96)" fill="#63C78C" stroke="#368A5C" stroke-width="2" />
        <ellipse cx="146" cy="98" rx="23" ry="11" transform="rotate(16 146 98)" fill="#63C78C" stroke="#368A5C" stroke-width="2" />
        <ellipse cx="96" cy="64" rx="24" ry="11" transform="rotate(-15 96 64)" fill="#63C78C" stroke="#368A5C" stroke-width="2" />
        <ellipse cx="120" cy="40" rx="16" ry="9" transform="rotate(-8 120 40)" fill="#77D49D" stroke="#368A5C" stroke-width="2" />
        <!-- Target leaf with black paper -->
        <ellipse cx="152" cy="68" rx="29" ry="13" transform="rotate(6 152 68)" fill="#63C78C" stroke="#368A5C" stroke-width="2" />
        <rect x="142" y="53" width="19" height="29" rx="3" transform="rotate(6 151 67)" fill="#2F2C38" stroke="#181520" stroke-width="2" />
        <!-- Label for black paper -->
        <line x1="163" y1="68" x2="196" y2="105" stroke="#3A2B4C" stroke-width="1.6" stroke-dasharray="3,2" />
        <rect x="196" y="96" width="96" height="26" rx="13" fill="#FFFFFF" stroke="#D5C2EE" stroke-width="1.5" />
        <text x="244" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="#3A2B4C">black paper</text>
      </svg>
    </div>
  `
};

function makeLeafResultSVG(outerColor, innerColor, outerLabel, innerLabel) {
  return `
    <div class="leaf-option-wrap">
      <svg viewBox="0 0 180 96" class="leaf-svg" role="img" aria-label="Leaf with outer parts ${outerLabel} and covered middle part ${innerLabel}">
        <!-- Stem -->
        <path d="M14 48 L36 48" stroke="#6B5B7B" stroke-width="3.5" stroke-linecap="round" />
        <!-- Clip for leaf shape -->
        <defs>
          <clipPath id="leafClip-${outerLabel.replace(/\W/g,'')}-${innerLabel.replace(/\W/g,'')}">
            <path d="M34 48 C54 14, 126 14, 162 48 C126 82, 54 82, 34 48 Z" />
          </clipPath>
        </defs>
        <g clip-path="url(#leafClip-${outerLabel.replace(/\W/g,'')}-${innerLabel.replace(/\W/g,'')})">
          <rect x="30" y="10" width="140" height="76" fill="${outerColor}" />
          <rect x="82" y="10" width="36" height="76" fill="${innerColor}" />
        </g>
        <!-- Leaf outline & dashed paper boundary -->
        <path d="M34 48 C54 14, 126 14, 162 48 C126 82, 54 82, 34 48 Z" fill="none" stroke="#3A2B4C" stroke-width="2.5" />
        <line x1="82" y1="22" x2="82" y2="74" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3,2" opacity="0.85" />
        <line x1="118" y1="22" x2="118" y2="74" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3,2" opacity="0.85" />
      </svg>
      <div class="leaf-caption">
        <span>Uncovered: <strong>${outerLabel}</strong></span>
        <span>Covered: <strong>${innerLabel}</strong></span>
      </div>
    </div>
  `;
}

function makeEquationHTML(left, right) {
  return `
    <div class="eq-box">
      <span class="eq-side">${left}</span>
      <span class="eq-arrow-wrap">
        <span class="eq-cond">light energy absorbed by chlorophyll</span>
        <span class="eq-arrow" aria-hidden="true">────────▶</span>
      </span>
      <span class="eq-side">${right}</span>
    </div>
  `;
}

window.QUIZ_QUESTIONS = [
  // ================= PART A: True or False (5 x 5 = 25 marks) =================
  {
    id: 'A1',
    part: 'Part A',
    partLabel: 'True or False',
    partColor: 'rose',
    marks: 5,
    type: 'tf',
    prompt: 'Nitrogen is the most abundant gas in air.',
    options: [
      { id: 'T', label: 'T', text: 'True' },
      { id: 'F', label: 'F', text: 'False' }
    ],
    correctId: 'T',
    explanation: 'Nitrogen makes up about 78% of air, making it the most abundant gas in air.'
  },
  {
    id: 'A2',
    part: 'Part A',
    partLabel: 'True or False',
    partColor: 'rose',
    marks: 5,
    type: 'tf',
    prompt: 'Water turns dry cobalt chloride paper from pink to blue.',
    options: [
      { id: 'T', label: 'T', text: 'True' },
      { id: 'F', label: 'F', text: 'False' }
    ],
    correctId: 'F',
    explanation: 'Dry cobalt chloride paper is blue. In the presence of water, it turns from blue to pink (not pink to blue).'
  },
  {
    id: 'A3',
    part: 'Part A',
    partLabel: 'True or False',
    partColor: 'rose',
    marks: 5,
    type: 'tf',
    prompt: 'Oxygen turns colourless limewater milky.',
    options: [
      { id: 'T', label: 'T', text: 'True' },
      { id: 'F', label: 'F', text: 'False' }
    ],
    correctId: 'F',
    explanation: 'Carbon dioxide turns colourless limewater milky, not oxygen.'
  },
  {
    id: 'A4',
    part: 'Part A',
    partLabel: 'True or False',
    partColor: 'rose',
    marks: 5,
    type: 'tf',
    prompt: 'Helium is used to fill food packages to help prevent food from going bad.',
    options: [
      { id: 'T', label: 'T', text: 'True' },
      { id: 'F', label: 'F', text: 'False' }
    ],
    correctId: 'F',
    explanation: 'Nitrogen (not helium) is used to fill food packages to keep oxygen out and prevent food from going bad.'
  },
  {
    id: 'A5',
    part: 'Part A',
    partLabel: 'True or False',
    partColor: 'rose',
    marks: 5,
    type: 'tf',
    prompt: 'In iodine test, a leaf is placed in hot alcohol to remove its chlorophyll.',
    options: [
      { id: 'T', label: 'T', text: 'True' },
      { id: 'F', label: 'F', text: 'False' }
    ],
    correctId: 'T',
    explanation: 'Hot alcohol dissolves and removes the green chlorophyll from the leaf so the colour change of iodine solution is easy to see.'
  },

  // ================= PART B: Multiple-Choice (5 x 5 = 25 marks) =================
  {
    id: 'B1',
    part: 'Part B',
    partLabel: 'Multiple Choice',
    partColor: 'lavender',
    marks: 5,
    type: 'mc',
    prompt: 'Which of the following tests can we use to identify oxygen?',
    options: [
      { id: 'A', label: 'A', text: 'Smelling the gas' },
      { id: 'B', label: 'B', text: 'Using a glowing splint' },
      { id: 'C', label: 'C', text: 'Observing the colour change of limewater' },
      { id: 'D', label: 'D', text: 'Observing the colour change of hydrogencarbonate indicator' }
    ],
    correctId: 'B',
    explanation: 'Oxygen relights a glowing splint. Limewater and hydrogencarbonate indicator are used to test for carbon dioxide.'
  },
  {
    id: 'B2',
    part: 'Part B',
    partLabel: 'Multiple Choice',
    partColor: 'lavender',
    marks: 5,
    type: 'mc',
    prompt: 'Iris wants to test for starch in a green leaf. She first puts the leaf in boiling water. What is the purpose of this step?',
    options: [
      { id: 'A', label: 'A', text: 'To soften the leaf' },
      { id: 'B', label: 'B', text: 'To remove the colour of the leaf' },
      { id: 'C', label: 'C', text: 'To destroy the nucleus' },
      { id: 'D', label: 'D', text: 'To destroy the cell membrane' }
    ],
    correctId: 'D',
    explanation: 'Placing the leaf in boiling water destroys the cell membrane of the leaf cells so alcohol and iodine solution can enter the cells easily.'
  },
  {
    id: 'B3',
    part: 'Part B',
    partLabel: 'Multiple Choice',
    partColor: 'lavender',
    marks: 5,
    type: 'mc',
    prompt: 'John observes that there are some gas bubbles on the leaves of the water plants in the aquarium. Which of the following gases is produced by the plants?',
    diagramHtml: SVG_DIAGRAMS.aquariumPlants,
    options: [
      { id: 'A', label: 'A', text: 'Oxygen' },
      { id: 'B', label: 'B', text: 'Carbon dioxide' },
      { id: 'C', label: 'C', text: 'Nitrogen' },
      { id: 'D', label: 'D', text: 'Oxygen and nitrogen' }
    ],
    correctId: 'A',
    explanation: 'Water plants carry out photosynthesis in the light and release oxygen gas, which forms bubbles on the leaves.'
  },
  {
    id: 'B4',
    part: 'Part B',
    partLabel: 'Multiple Choice',
    partColor: 'lavender',
    marks: 5,
    type: 'mc',
    prompt: 'Which of the following is NOT a necessary factor for photosynthesis?',
    options: [
      { id: 'A', label: 'A', text: 'Light' },
      { id: 'B', label: 'B', text: 'Oxygen' },
      { id: 'C', label: 'C', text: 'Chlorophyll' },
      { id: 'D', label: 'D', text: 'Carbon dioxide' }
    ],
    correctId: 'B',
    explanation: 'Light, chlorophyll, carbon dioxide, and water are needed for photosynthesis. Oxygen is a product released by photosynthesis, not a necessary factor.'
  },
  {
    id: 'B5',
    part: 'Part B',
    partLabel: 'Multiple Choice',
    partColor: 'lavender',
    marks: 5,
    type: 'mc-equation',
    prompt: 'Which of the following is the correct word equation for photosynthesis?',
    options: [
      {
        id: 'A',
        label: 'A',
        html: makeEquationHTML('carbon dioxide', 'glucose + water'),
        reviewText: 'carbon dioxide → (light energy absorbed by chlorophyll) → glucose + water'
      },
      {
        id: 'B',
        label: 'B',
        html: makeEquationHTML('carbon dioxide + water', 'energy + oxygen'),
        reviewText: 'carbon dioxide + water → (light energy absorbed by chlorophyll) → energy + oxygen'
      },
      {
        id: 'C',
        label: 'C',
        html: makeEquationHTML('carbon dioxide + water', 'glucose + oxygen'),
        reviewText: 'carbon dioxide + water → (light energy absorbed by chlorophyll) → glucose + oxygen'
      },
      {
        id: 'D',
        label: 'D',
        html: makeEquationHTML('oxygen + water', 'glucose + carbon dioxide'),
        reviewText: 'oxygen + water → (light energy absorbed by chlorophyll) → glucose + carbon dioxide'
      }
    ],
    correctId: 'C',
    explanation: 'During photosynthesis, plants use carbon dioxide and water, with light energy absorbed by chlorophyll, to produce glucose (food) and oxygen.'
  },

  // ================= PART C: Fill in the Blanks -> MC (3 x 5 = 15 marks) =================
  {
    id: 'C1',
    part: 'Part C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 5,
    type: 'mc',
    promptHtml: 'Photosynthesis helps maintain the <span class="blank-slot">_____</span> of oxygen and carbon dioxide in Nature.',
    prompt: 'Photosynthesis helps maintain the _____ of oxygen and carbon dioxide in Nature.',
    options: [
      { id: 'A', label: 'A', text: 'balance' },
      { id: 'B', label: 'B', text: 'temperature' },
      { id: 'C', label: 'C', text: 'pressure' },
      { id: 'D', label: 'D', text: 'colour' }
    ],
    correctId: 'A',
    explanation: 'Photosynthesis absorbs carbon dioxide and releases oxygen, helping maintain the natural balance of these two gases in Nature.'
  },
  {
    id: 'C2',
    part: 'Part C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 5,
    type: 'mc',
    promptHtml: '<span class="blank-slot">_____</span> is a noble gas commonly used to fill light bulbs.',
    prompt: '_____ is a noble gas commonly used to fill light bulbs.',
    options: [
      { id: 'A', label: 'A', text: 'Oxygen' },
      { id: 'B', label: 'B', text: 'Argon' },
      { id: 'C', label: 'C', text: 'Carbon dioxide' },
      { id: 'D', label: 'D', text: 'Nitrogen' }
    ],
    correctId: 'B',
    explanation: 'Argon is an unreactive noble gas commonly used to fill light bulbs so the filament does not burn out quickly.'
  },
  {
    id: 'C3',
    part: 'Part C',
    partLabel: 'Fill in the Blank',
    partColor: 'mint',
    marks: 5,
    type: 'mc',
    promptHtml: 'The layer of air surrounding the Earth is called the <span class="blank-slot">_____</span>.',
    prompt: 'The layer of air surrounding the Earth is called the _____.',
    options: [
      { id: 'A', label: 'A', text: 'hydrosphere' },
      { id: 'B', label: 'B', text: 'biosphere' },
      { id: 'C', label: 'C', text: 'atmosphere' },
      { id: 'D', label: 'D', text: 'lithosphere' }
    ],
    correctId: 'C',
    explanation: 'The layer of air surrounding the Earth is called the atmosphere.'
  },

  // ================= PART D: Lab Questions -> MC (35 marks total) =================
  {
    id: 'D1a-i',
    part: 'Part D',
    partLabel: 'Lab Investigation',
    partColor: 'peach',
    marks: 5,
    type: 'mc',
    context: 'Alice is given two unknown gases. She carries out three simple tests to find out what the gases are.',
    diagramHtml: SVG_DIAGRAMS.gasTestTable,
    prompt: 'According to the test results, what is Gas X?',
    options: [
      { id: 'A', label: 'A', text: 'Oxygen' },
      { id: 'B', label: 'B', text: 'Carbon dioxide' },
      { id: 'C', label: 'C', text: 'Water vapour' },
      { id: 'D', label: 'D', text: 'Nitrogen' }
    ],
    correctId: 'B',
    explanation: 'Gas X turns hydrogencarbonate indicator yellow and puts out a glowing splint, which confirms that Gas X is carbon dioxide.'
  },
  {
    id: 'D1a-ii',
    part: 'Part D',
    partLabel: 'Lab Investigation',
    partColor: 'peach',
    marks: 5,
    type: 'mc',
    context: 'Look at Alice’s gas test results table again.',
    diagramHtml: SVG_DIAGRAMS.gasTestTable,
    prompt: 'According to the test results, what is Gas Y?',
    options: [
      { id: 'A', label: 'A', text: 'Oxygen' },
      { id: 'B', label: 'B', text: 'Carbon dioxide' },
      { id: 'C', label: 'C', text: 'Water vapour' },
      { id: 'D', label: 'D', text: 'Argon' }
    ],
    correctId: 'C',
    explanation: 'Gas Y turns dry cobalt chloride paper from blue to pink while keeping hydrogencarbonate indicator red, proving that Gas Y is water vapour.'
  },
  {
    id: 'D1b',
    part: 'Part D',
    partLabel: 'Lab Investigation',
    partColor: 'peach',
    marks: 5,
    type: 'mc',
    context: 'Gas X from Alice’s experiment is carbon dioxide.',
    prompt: 'Which of the following is a daily application of Gas X?',
    options: [
      { id: 'A', label: 'A', text: 'Used in fire extinguishers and to make dry ice' },
      { id: 'B', label: 'B', text: 'Used to help patients with breathing difficulties in hospitals' },
      { id: 'C', label: 'C', text: 'Used to fill party balloons so they float in air' },
      { id: 'D', label: 'D', text: 'Used to fill light bulbs as a noble gas' }
    ],
    correctId: 'A',
    explanation: 'Carbon dioxide does not support burning and is denser than air, so it is used in fire extinguishers. Solid carbon dioxide is also used as dry ice.'
  },
  {
    id: 'D2a',
    part: 'Part D',
    partLabel: 'Lab Investigation',
    partColor: 'peach',
    marks: 5,
    type: 'mc',
    context: 'Ida places a potted plant in darkness for 48 hours. She then covers the upper and lower surfaces of one leaf with black paper, puts the plant in sunlight for about 4 hours, and performs an iodine test on the leaf.',
    diagramHtml: SVG_DIAGRAMS.idaPlantSetup,
    prompt: 'What is the purpose of placing the plant in darkness for two days (48 hours) before the experiment?',
    options: [
      { id: 'A', label: 'A', text: 'To help the plant grow more green leaves' },
      { id: 'B', label: 'B', text: 'To ensure the plant does not contain any starch before the investigation' },
      { id: 'C', label: 'C', text: 'To remove all chlorophyll from the plant' },
      { id: 'D', label: 'D', text: 'To stop the leaf from absorbing carbon dioxide' }
    ],
    correctId: 'B',
    explanation: 'Keeping the plant in darkness for 48 hours destarches it, ensuring no starch is present before the investigation begins.'
  },
  {
    id: 'D2b',
    part: 'Part D',
    partLabel: 'Lab Investigation',
    partColor: 'peach',
    marks: 10,
    type: 'mc-visual',
    context: 'Ida finishes the iodine test on the leaf that was partly covered with black paper in sunlight.',
    prompt: 'Which diagram correctly shows the colour of the leaf after the iodine test? (10 marks)',
    options: [
      {
        id: 'A',
        label: 'A',
        html: makeLeafResultSVG('#23325B', '#B7793B', 'Blue-black', 'Brown'),
        reviewText: 'Uncovered parts: blue-black; Covered middle part: brown'
      },
      {
        id: 'B',
        label: 'B',
        html: makeLeafResultSVG('#B7793B', '#23325B', 'Brown', 'Blue-black'),
        reviewText: 'Uncovered parts: brown; Covered middle part: blue-black'
      },
      {
        id: 'C',
        label: 'C',
        html: makeLeafResultSVG('#23325B', '#23325B', 'Blue-black', 'Blue-black'),
        reviewText: 'Entire leaf: blue-black'
      },
      {
        id: 'D',
        label: 'D',
        html: makeLeafResultSVG('#B7793B', '#B7793B', 'Brown', 'Brown'),
        reviewText: 'Entire leaf: brown'
      }
    ],
    correctId: 'A',
    explanation: 'The uncovered parts received sunlight and made starch, turning iodine solution blue-black. The covered part received no sunlight and made no starch, so iodine remained brown.'
  },
  {
    id: 'D2c',
    part: 'Part D',
    partLabel: 'Lab Investigation',
    partColor: 'peach',
    marks: 5,
    type: 'mc',
    context: 'Based on Ida’s iodine test results on the partly covered leaf:',
    prompt: 'What can we conclude from the experiment?',
    options: [
      { id: 'A', label: 'A', text: 'Chlorophyll is needed for photosynthesis' },
      { id: 'B', label: 'B', text: 'Carbon dioxide is needed for photosynthesis' },
      { id: 'C', label: 'C', text: 'Light is needed for photosynthesis' },
      { id: 'D', label: 'D', text: 'Water is needed for photosynthesis' }
    ],
    correctId: 'C',
    explanation: 'Because starch was only produced in the parts of the leaf exposed to sunlight, we can conclude that light is needed for photosynthesis.'
  }
];
