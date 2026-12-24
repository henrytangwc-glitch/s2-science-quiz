// Reward animations starring Lumi the Science Kitten: sparkle bursts, >90 cartoon theater, and 100-mark fireworks

window.QuizAnimations = (function () {
  function spawnSparkleBurst(originEl, pointsText) {
    const layer = document.getElementById('sparkle-layer');
    if (!layer) return;

    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const symbols = ['✨', '⭐', '💖', '🌸', '🫧'];
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('span');
      el.className = 'burst-particle';
      el.textContent = symbols[i % symbols.length];
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35;
      const dist = 46 + Math.random() * 64;
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--dy', `${Math.sin(angle) * dist - 22}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 180}deg`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }

    if (pointsText) {
      const badge = document.createElement('span');
      badge.className = 'burst-points';
      badge.textContent = pointsText;
      badge.style.left = `${cx}px`;
      badge.style.top = `${Math.max(70, cy - 18)}px`;
      layer.appendChild(badge);
      setTimeout(() => badge.remove(), 950);
    }
  }

  let cartoonTimers = [];

  function stopCartoon() {
    cartoonTimers.forEach((t) => clearTimeout(t));
    cartoonTimers = [];
  }

  function renderCartoonStage(container, score) {
    stopCartoon();
    container.innerHTML = `
      <div class="cartoon-card">
        <div class="cartoon-header">
          <span class="reward-pill pill-cartoon">🎬 Special Reward Cartoon Unlocked!</span>
          <button type="button" class="mini-replay-btn" id="replay-cartoon-btn">Replay ↻</button>
        </div>
        <div class="cartoon-stage scene-1" id="cartoon-stage">
          <svg viewBox="0 0 360 225" class="cartoon-svg" role="img" aria-label="Animated cartoon of Lumi the Science Kitten celebrating a high score">
            <defs>
              <linearGradient id="labSky" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFE6EE" />
                <stop offset="50%" stop-color="#F2E4FF" />
                <stop offset="100%" stop-color="#DCF8F0" />
              </linearGradient>
              <linearGradient id="potionPink" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FFB6E1" />
                <stop offset="100%" stop-color="#FF78C4" />
              </linearGradient>
              <linearGradient id="potionMint" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#9BF5DC" />
                <stop offset="100%" stop-color="#4BD4AF" />
              </linearGradient>
              <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#FF88C8" />
                <stop offset="50%" stop-color="#B08BFF" />
                <stop offset="100%" stop-color="#69D7C2" />
              </linearGradient>
            </defs>

            <rect width="360" height="225" rx="20" fill="url(#labSky)" />

            <g class="bg-twinkles">
              <path d="M36 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFD166" />
              <path d="M322 40l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#FF8AC9" />
              <path d="M294 24l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#9B7EDE" />
              <circle cx="70" cy="60" r="4" fill="#FFFFFF" opacity="0.85" />
              <circle cx="282" cy="72" r="5" fill="#FFFFFF" opacity="0.75" />
            </g>

            <rect x="0" y="178" width="360" height="47" fill="#FFFFFF" fill-opacity="0.72" />
            <line x1="0" y1="178" x2="360" y2="178" stroke="#E5D4FA" stroke-width="3" />

            <!-- Scene 2: Magical Potion Fountain & Balloons -->
            <g class="magic-fountain">
              <path d="M242 138h24v12l16 24a8 8 0 0 1-6.5 12.5h-43A8 8 0 0 1 226 174l16-24z" fill="#FFFFFF" stroke="#9B7EDE" stroke-width="3" />
              <path d="M234 164h40l7 10a5 5 0 0 1-4 8h-46a5 5 0 0 1-4-8z" fill="url(#ribbonGrad)" />
              <text x="242" y="128" font-size="18" class="fountain-item f1">✨</text>
              <text x="260" y="118" font-size="19" class="fountain-item f2">💖</text>
              <text x="228" y="114" font-size="18" class="fountain-item f3">⭐</text>
              <text x="272" y="106" font-size="17" class="fountain-item f4">🌸</text>
              <text x="250" y="96" font-size="20" class="fountain-item f5">🫧</text>
              <g class="cartoon-balloon b1">
                <ellipse cx="62" cy="116" rx="16" ry="20" fill="#FF9DD2" />
                <path d="M62 136 Q58 152 65 166" fill="none" stroke="#C8A2E8" stroke-width="2" />
              </g>
              <g class="cartoon-balloon b2">
                <ellipse cx="304" cy="108" rx="15" ry="19" fill="#85E8CF" />
                <path d="M304 127 Q308 144 301 160" fill="none" stroke="#C8A2E8" stroke-width="2" />
              </g>
              <g class="cartoon-balloon b3">
                <ellipse cx="94" cy="94" rx="13" ry="16" fill="#FFE084" />
                <path d="M94 110 Q90 124 96 138" fill="none" stroke="#C8A2E8" stroke-width="2" />
              </g>
            </g>

            <!-- Lumi the Science Kitten (positioned cleanly below the top banner) -->
            <g class="lumi-actor" transform="translate(140, 110)">
              <ellipse cx="0" cy="84" rx="32" ry="6.5" fill="#D4BCEF" opacity="0.55" />
              <!-- Cute tail -->
              <path d="M22 68 Q40 62 36 46" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" />
              <path d="M22 68 Q40 62 36 46" fill="none" stroke="#B695E8" stroke-width="2.5" stroke-linecap="round" />
              <!-- Lab coat body -->
              <path d="M-24 38 Q-28 76 -16 82 L16 82 Q28 76 24 38 Z" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" />
              <path d="M-4 40 L-9 80 M4 40 L9 80" stroke="#E4D2FA" stroke-width="2" />
              <circle cx="0" cy="54" r="3" fill="#FF8AC9" />
              <circle cx="0" cy="66" r="3" fill="#4FD1AC" />
              <!-- Kitten ears -->
              <polygon points="-28,-4 -24,-34 -4,-14" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" stroke-linejoin="round" />
              <polygon points="-22,-9 -20,-26 -10,-14" fill="#FFC4E3" />
              <polygon points="28,-4 24,-34 4,-14" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" stroke-linejoin="round" />
              <polygon points="22,-9 20,-26 10,-14" fill="#FFC4E3" />
              <!-- Head -->
              <ellipse cx="0" cy="10" rx="33" ry="27" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" />
              <!-- Mint goggles on forehead -->
              <circle cx="-12" cy="-7" r="9" fill="#ECFFF9" stroke="#4FD1AC" stroke-width="3" />
              <circle cx="12" cy="-7" r="9" fill="#ECFFF9" stroke="#4FD1AC" stroke-width="3" />
              <line x1="-3" y1="-7" x2="3" y2="-7" stroke="#4FD1AC" stroke-width="3" />
              <!-- Normal eyes -->
              <g class="lumi-eyes-normal">
                <circle cx="-11" cy="11" r="3.8" fill="#3D2B54" />
                <circle cx="-9.8" cy="9.5" r="1.3" fill="#FFFFFF" />
                <circle cx="11" cy="11" r="3.8" fill="#3D2B54" />
                <circle cx="12.2" cy="9.5" r="1.3" fill="#FFFFFF" />
              </g>
              <!-- Happy arc eyes in scene 3 -->
              <g class="lumi-eyes-star">
                <path d="M-16 12 Q-11 5 -6 12" fill="none" stroke="#3D2B54" stroke-width="3" stroke-linecap="round" />
                <path d="M6 12 Q11 5 16 12" fill="none" stroke="#3D2B54" stroke-width="3" stroke-linecap="round" />
              </g>
              <!-- Whiskers, blush & kitten smile -->
              <g stroke="#B695E8" stroke-width="1.8" stroke-linecap="round">
                <line x1="-38" y1="10" x2="-28" y2="12" />
                <line x1="-39" y1="18" x2="-28" y2="17" />
                <line x1="38" y1="10" x2="28" y2="12" />
                <line x1="39" y1="18" x2="28" y2="17" />
              </g>
              <ellipse cx="-20" cy="18" rx="5.5" ry="3.2" fill="#FFB5D8" opacity="0.75" />
              <ellipse cx="20" cy="18" rx="5.5" ry="3.2" fill="#FFB5D8" opacity="0.75" />
              <path d="M-6 19 q3 4 6 0 q3 4 6 0" fill="none" stroke="#3D2B54" stroke-width="2.4" stroke-linecap="round" />
              <!-- Paws + Flasks -->
              <g class="lumi-arm-l">
                <ellipse cx="-28" cy="52" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#B695E8" stroke-width="2.5" />
                <path d="M-44 38h10v7l8 12a4 4 0 0 1-3.2 6.5h-19.6a4 4 0 0 1-3.2-6.5l8-12z" fill="#FFFFFF" stroke="#FF78C4" stroke-width="2.2" />
                <path d="M-46 52h14l4 6a3 3 0 0 1-2.5 4.5h-17a3 3 0 0 1-2.5-4.5z" fill="url(#potionPink)" />
              </g>
              <g class="lumi-arm-r">
                <ellipse cx="28" cy="52" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#B695E8" stroke-width="2.5" />
                <path d="M34 38h10v7l8 12a4 4 0 0 1-3.2 6.5h-19.6a4 4 0 0 1-3.2-6.5l8-12z" fill="#FFFFFF" stroke="#4BD4AF" stroke-width="2.2" />
                <path d="M32 52h14l4 6a3 3 0 0 1-2.5 4.5h-17a3 3 0 0 1-2.5-4.5z" fill="url(#potionMint)" />
              </g>
            </g>

            <!-- Scene 3 Victory Banner -->
            <g class="victory-banner">
              <rect x="74" y="10" width="212" height="32" rx="16" fill="url(#ribbonGrad)" />
              <text x="180" y="31" text-anchor="middle" font-size="14.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.5">✨ SO PROUD OF YOU! ✨</text>
            </g>

            <!-- Speech Bubble -->
            <g class="cartoon-bubble">
              <rect x="202" y="56" width="144" height="38" rx="16" fill="#FFFFFF" stroke="#D9C2F5" stroke-width="2.2" />
              <polygon points="216,94 204,104 228,94" fill="#FFFFFF" stroke="#D9C2F5" stroke-width="2" />
              <text id="cartoon-speech-text" x="274" y="79" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4A3466">Purr-fect! ${score} marks!</text>
            </g>
          </svg>

          <div class="cartoon-dots" id="cartoon-dots">
            <span class="cdot active"></span>
            <span class="cdot"></span>
            <span class="cdot"></span>
          </div>
        </div>
        <p class="cartoon-caption" id="cartoon-caption">
          Lumi the Science Kitten is brewing a sparkle celebration just for you!
        </p>
      </div>
    `;

    const stage = document.getElementById('cartoon-stage');
    const speechText = document.getElementById('cartoon-speech-text');
    const caption = document.getElementById('cartoon-caption');
    const dots = container.querySelectorAll('.cdot');

    const runSequence = () => {
      stopCartoon();
      window.soundEngine.stopAll();
      window.soundEngine.playCartoonMusic();

      const setScene = (num, bubble, cap) => {
        stage.className = `cartoon-stage scene-${num}`;
        if (speechText) speechText.textContent = bubble;
        if (caption) caption.textContent = cap;
        dots.forEach((d, i) => d.classList.toggle('active', i === num - 1));
      };

      setScene(
        1,
        `Purr-fect! ${score} marks!`,
        'Scene 1: Lumi is thrilled by your awesome Chapter 7 score above 90!'
      );

      cartoonTimers.push(
        setTimeout(() => {
          setScene(
            2,
            'Sparkle magic! ✨',
            'Scene 2: Mixing glowing pastel potions — hearts, stars & balloons!'
          );
        }, 2200)
      );

      cartoonTimers.push(
        setTimeout(() => {
          setScene(
            3,
            "You're a superstar!",
            'Scene 3: Almost a perfect 100! Review your answers below to ace 100 next time!'
          );
        }, 4600)
      );
    };

    const replayBtn = document.getElementById('replay-cartoon-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        window.soundEngine.unlock();
        runSequence();
      });
    }

    runSequence();
  }

  // Full-Screen Fireworks & Confetti for 100 Marks
  let animFrameId = null;
  let fireworkTimers = [];

  function stopFireworks() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    fireworkTimers.forEach((t) => clearTimeout(t));
    fireworkTimers = [];
    const canvas = document.getElementById('celebration-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function launchPerfectCelebration() {
    stopFireworks();
    const canvas = document.getElementById('celebration-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#FF7BC2', '#FFD166', '#9B7EDE', '#63E2C6', '#FF9E7D', '#76D7FF', '#FFFFFF'];
    const particles = [];
    const confetti = [];

    const addBurst = (x, y, count = 42) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.8 + Math.random() * 4.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2.5 + Math.random() * 3.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          isStar: i % 4 === 0
        });
      }
    };

    for (let i = 0; i < 85; i++) {
      confetti.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 260,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.8 + Math.random() * 2.6,
        w: 7 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      });
    }

    [
      { delay: 80, x: 0.25, y: 0.24 },
      { delay: 320, x: 0.76, y: 0.2 },
      { delay: 680, x: 0.5, y: 0.16 },
      { delay: 1150, x: 0.22, y: 0.34 },
      { delay: 1550, x: 0.78, y: 0.32 },
      { delay: 2100, x: 0.5, y: 0.25 },
      { delay: 2700, x: 0.32, y: 0.2 },
      { delay: 3200, x: 0.68, y: 0.22 }
    ].forEach((b) => {
      fireworkTimers.push(
        setTimeout(() => addBurst(window.innerWidth * b.x, window.innerHeight * b.y, 44), b.delay)
      );
    });

    const startTime = performance.now();

    const drawStar = (x, y, r, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const b = a + Math.PI / 5;
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        ctx.lineTo(x + Math.cos(b) * r * 0.45, y + Math.sin(b) * r * 0.45);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        if (p.isStar) {
          drawStar(p.x, p.y, p.size * 1.5, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx + Math.sin(now * 0.004 + i) * 0.6;
        c.y += c.vy;
        c.rot += c.vrot;
        if (c.y > window.innerHeight + 30) {
          confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      if (particles.length > 0 || confetti.length > 0 || now - startTime < 3800) {
        animFrameId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        animFrameId = null;
      }
    };

    animFrameId = requestAnimationFrame(tick);
  }

  function renderPerfectStage(container) {
    container.innerHTML = `
      <div class="perfect-card">
        <div class="perfect-rays" aria-hidden="true"></div>
        <div class="perfect-header">
          <span class="reward-pill pill-perfect">👑 PERFECT 100 MARKS!</span>
          <button type="button" class="mini-replay-btn" id="replay-perfect-btn">Replay 🎆</button>
        </div>
        <div class="perfect-hero-stage">
          <div class="crown-float" aria-hidden="true">👑</div>
          <svg viewBox="0 0 220 175" class="perfect-svg" role="img" aria-label="Lumi the Science Kitten celebrating a perfect 100 score with a golden trophy">
            <defs>
              <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFE680" />
                <stop offset="50%" stop-color="#FFC233" />
                <stop offset="100%" stop-color="#F29B18" />
              </linearGradient>
              <linearGradient id="rainbowArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#FF8AC9" />
                <stop offset="33%" stop-color="#FFD166" />
                <stop offset="66%" stop-color="#7EE8CE" />
                <stop offset="100%" stop-color="#B08BFF" />
              </linearGradient>
            </defs>
            <path d="M24 146 A86 86 0 0 1 196 146" fill="none" stroke="url(#rainbowArc)" stroke-width="14" stroke-linecap="round" opacity="0.45" />
            <g fill="#FFFFFF" stroke="#E7D8FA" stroke-width="2.5">
              <circle cx="72" cy="148" r="18" />
              <circle cx="102" cy="142" r="24" />
              <circle cx="134" cy="146" r="20" />
              <rect x="66" y="146" width="76" height="20" rx="10" stroke="none" />
            </g>
            <!-- Celebratory Lumi Kitten -->
            <g class="perfect-lumi-bounce" transform="translate(106, 86)">
              <!-- Ears -->
              <polygon points="-28,-6 -24,-34 -5,-14" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" stroke-linejoin="round" />
              <polygon points="-22,-11 -20,-26 -10,-15" fill="#FFC4E3" />
              <polygon points="28,-6 24,-34 5,-14" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" stroke-linejoin="round" />
              <polygon points="22,-11 20,-26 10,-15" fill="#FFC4E3" />
              <!-- Body -->
              <path d="M-24 34 Q-26 62 -16 66 L16 66 Q26 62 24 34 Z" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" />
              <!-- Head -->
              <ellipse cx="0" cy="8" rx="33" ry="27" fill="#FFFFFF" stroke="#B695E8" stroke-width="3" />
              <!-- Happy eyes -->
              <path d="M-16 8 Q-11 1 -6 8" fill="none" stroke="#3D2B54" stroke-width="3.2" stroke-linecap="round" />
              <path d="M6 8 Q11 1 16 8" fill="none" stroke="#3D2B54" stroke-width="3.2" stroke-linecap="round" />
              <ellipse cx="-21" cy="16" rx="6" ry="3.5" fill="#FF9ED2" opacity="0.85" />
              <ellipse cx="21" cy="16" rx="6" ry="3.5" fill="#FF9ED2" opacity="0.85" />
              <path d="M-6 17 q3 4 6 0 q3 4 6 0" fill="none" stroke="#3D2B54" stroke-width="2.5" stroke-linecap="round" />
              <!-- Paws -->
              <ellipse cx="-28" cy="36" rx="9" ry="7" transform="rotate(-25 -28 36)" fill="#FFFFFF" stroke="#B695E8" stroke-width="2.5" />
              <ellipse cx="28" cy="36" rx="9" ry="7" transform="rotate(25 28 36)" fill="#FFFFFF" stroke="#B695E8" stroke-width="2.5" />
              <!-- Trophy -->
              <g transform="translate(46, 12)">
                <path d="M-14 -10 H14 V4 C14 14 7 20 0 20 C-7 20 -14 14 -14 4 Z" fill="url(#trophyGold)" stroke="#C47B0A" stroke-width="2" />
                <path d="M-14 -4 C-22 -4 -22 8 -13 10" fill="none" stroke="#F29B18" stroke-width="3" />
                <path d="M14 -4 C22 -4 22 8 13 10" fill="none" stroke="#F29B18" stroke-width="3" />
                <rect x="-4" y="20" width="8" height="10" fill="#F29B18" />
                <rect x="-12" y="29" width="24" height="6" rx="3" fill="#D9830B" />
                <text x="0" y="9" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">100</text>
              </g>
            </g>
            <text x="26" y="42" font-size="20" class="twinkle-s1">✨</text>
            <text x="176" y="46" font-size="22" class="twinkle-s2">🌟</text>
            <text x="34" y="102" font-size="18" class="twinkle-s2">💖</text>
            <text x="180" y="108" font-size="18" class="twinkle-s1">🎉</text>
          </svg>
        </div>
        <h3 class="perfect-headline">Chapter 7 Champion!</h3>
        <p class="perfect-message">
          100 out of 100 — every single one of the 36 questions mastered! You crushed the entire Chapter 7 Test like a brilliant young scientist!
        </p>
      </div>
    `;

    const triggerPerfect = () => {
      window.soundEngine.stopAll();
      window.soundEngine.playPerfectFanfare();
      window.soundEngine.speakEncouragement(
        'Incredible! One hundred marks! Perfect score on Chapter Seven! You are an unstoppable Science Superstar!'
      );
      launchPerfectCelebration();
    };

    const replayBtn = document.getElementById('replay-perfect-btn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        window.soundEngine.unlock();
        triggerPerfect();
      });
    }

    triggerPerfect();
  }

  function renderEncouragingStage(container, score) {
    let headline = 'Awesome Effort! Keep Glowing!';
    let subtext =
      'Review the correct answers below to master the tricky parts — then try again to unlock Lumi’s special cartoon above 90 marks!';
    let badge = '🌸 Science Explorer';

    if (score >= 75) {
      headline = 'So Close to 90+!';
      subtext =
        'You already know most of Chapter 7! Check the missed questions below and try once more to unlock Lumi’s celebration cartoon!';
      badge = '⭐ Rising Science Star';
    } else if (score >= 50) {
      headline = 'Great Progress! You’ve Got This!';
      subtext =
        'Every practice run makes your memory stronger! Check the clear explanations below and watch your score climb on the next try.';
      badge = '🌷 Bright Learner';
    }

    container.innerHTML = `
      <div class="encourage-card">
        <span class="reward-pill pill-encourage">${badge}</span>
        <div class="encourage-row">
          <div class="encourage-mascot" aria-hidden="true">🐱✨</div>
          <div class="encourage-copy">
            <h3>${headline}</h3>
            <p>${subtext}</p>
          </div>
        </div>
      </div>
    `;
  }

  return {
    spawnSparkleBurst,
    renderCartoonStage,
    renderPerfectStage,
    renderEncouragingStage,
    stopAll: () => {
      stopCartoon();
      stopFireworks();
    }
  };
})();
