/* ============================================================
   NOUR'S 17TH BIRTHDAY — INTERACTIVE SCRIPT
   - Online 5-song YouTube IFrame Player (per-section switching)
   - Blooming Animated Heart Tree + Typewriter Note
   - Interactive Scratch-to-Reveal Polaroids & Lightbox
   - Interactive Birthday Cake, Starry Night Canvas, 3D Flip Cards, Sky Lanterns
   ============================================================ */
(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || SITE_CONFIG;

  /* ----------------------------------------------------------
     1. BIND CONFIG TEXT & HERO POLAROIDS
     ---------------------------------------------------------- */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function bindText() {
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (cfg[key] !== undefined) {
        el.textContent = cfg[key];
      }
    });

    if (cfg.heroPolaroids && cfg.heroPolaroids.length >= 2) {
      const p1 = document.getElementById('hero-photo-1');
      const c1 = document.getElementById('hero-cap-1');
      const p2 = document.getElementById('hero-photo-2');
      const c2 = document.getElementById('hero-cap-2');
      if (p1) p1.src = cfg.heroPolaroids[0].src;
      if (c1) c1.textContent = cfg.heroPolaroids[0].caption;
      if (p2) p2.src = cfg.heroPolaroids[1].src;
      if (c2) c2.textContent = cfg.heroPolaroids[1].caption;
    }

    const treeAr = document.getElementById('tree-ar-note');
    if (treeAr && cfg.treeNoteAr) treeAr.textContent = cfg.treeNoteAr;

    if (cfg.letter) {
      const gAr = document.getElementById('letter-greeting-ar');
      const gEn = document.getElementById('letter-greeting-en');
      const bAr = document.getElementById('letter-body-ar');
      const bEn = document.getElementById('letter-body-en');
      const sAr = document.getElementById('letter-sig-ar');
      const sEn = document.getElementById('letter-sig-en');

      if (gAr) gAr.textContent = cfg.letter.greetingAr;
      if (gEn) gEn.textContent = cfg.letter.greetingEn;
      if (sAr) sAr.textContent = cfg.letter.signatureAr;
      if (sEn) sEn.textContent = cfg.letter.signatureEn;

      if (bAr) {
        bAr.innerHTML = cfg.letter.paragraphsAr
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('');
      }
      if (bEn) {
        bEn.innerHTML = cfg.letter.paragraphsEn
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('');
      }
    }
  }

  /* ----------------------------------------------------------
     2. FLOATING PETALS
     ---------------------------------------------------------- */
  function spawnPetals(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      const size = 10 + Math.random() * 12;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.25}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${8 + Math.random() * 10}s`;
      petal.style.animationDelay = `${-Math.random() * 14}s`;
      petal.style.opacity = (0.3 + Math.random() * 0.45).toFixed(2);
      container.appendChild(petal);
    }
  }

  /* ----------------------------------------------------------
     3. CONFETTI BURST ENGINE
     ---------------------------------------------------------- */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiPieces = [];
  let confettiAnimating = false;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function launchConfetti(amount = 110) {
    if (!confettiCanvas || !confettiCtx) return;
    resizeConfetti();
    const colors = ['#f2a9c4', '#e07aa0', '#f9e2af', '#ffffff', '#c85c87', '#ffd6e7', '#b8c0ff'];

    for (let i = 0; i < amount; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 12,
        vy: -5 - Math.random() * 9,
        size: 5 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        gravity: 0.22 + Math.random() * 0.08,
        alpha: 1
      });
    }

    if (!confettiAnimating) {
      confettiAnimating = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    if (!confettiCtx || !confettiCanvas) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      if (p.y > confettiCanvas.height * 0.78) {
        p.alpha -= 0.025;
      }

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      confettiCtx.restore();
    });

    confettiPieces = confettiPieces.filter((p) => p.alpha > 0.02 && p.y < confettiCanvas.height + 40);

    if (confettiPieces.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiAnimating = false;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* ----------------------------------------------------------
     4. HYBRID 5-SONG PLAYER (LOCAL MP3/M4A FIRST -> YOUTUBE FALLBACK)
     ---------------------------------------------------------- */
  let ytPlayer = null;
  let ytReady = false;
  let pendingYTPlay = false;
  let musicController = null;

  window.onYouTubeIframeAPIReady = function () {
    const playlist = cfg.playlist || [];
    const firstId = playlist[0] ? playlist[0].youtubeId : 'V9PVRfjEBTI';
    const host = document.getElementById('yt-player-host');
    if (!host || !window.YT) return;

    ytPlayer = new window.YT.Player('yt-player-host', {
      height: '1',
      width: '1',
      videoId: firstId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: firstId,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (pendingYTPlay && musicController) {
            pendingYTPlay = false;
            musicController.playYouTubeFallback();
          }
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.ENDED && musicController && musicController.isPlaying()) {
            ytPlayer.seekTo(musicController.currentTrack().startSeconds || 0, true);
            ytPlayer.playVideo();
          }
        }
      }
    });
  };

  function initMusic() {
    const playerEl = document.getElementById('music-player');
    const toggleBtn = document.getElementById('music-toggle');
    const prevBtn = document.getElementById('music-prev');
    const nextBtn = document.getElementById('music-next');
    const titleEl = document.getElementById('music-title');
    const artistEl = document.getElementById('music-artist');
    const audio = document.getElementById('bg-audio');
    if (!playerEl || !toggleBtn || !audio) return;

    const playlist = Array.isArray(cfg.playlist) && cfg.playlist.length > 0
      ? cfg.playlist
      : [{ sectionId: 'hero', title: 'Birds of a Feather', artist: 'Billie Eilish', youtubeId: 'V9PVRfjEBTI', startSeconds: 5 }];

    let currentIndex = 0;
    let playing = false;
    let manualOverride = false;
    let loadedSrc = '';
    let loadedYTId = playlist[0].youtubeId || '';
    let fadeTimer = null;

    function updateDisplay(idx) {
      const track = playlist[idx];
      if (!track) return;
      if (titleEl) titleEl.textContent = track.title;
      if (artistEl) artistEl.textContent = track.artist;
    }

    function fadeVolume(target, onDone) {
      if (fadeTimer) clearInterval(fadeTimer);
      fadeTimer = setInterval(() => {
        const step = 0.08;
        if (Math.abs(audio.volume - target) <= step) {
          audio.volume = target;
          clearInterval(fadeTimer);
          fadeTimer = null;
          if (onDone) onDone();
        } else {
          audio.volume = Math.max(0, Math.min(1, audio.volume + (audio.volume < target ? step : -step)));
        }
      }, 35);
    }

    function stopYouTube() {
      pendingYTPlay = false;
      if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
      }
    }

    function playYouTubeFallback() {
      const track = playlist[currentIndex];
      if (!track || !track.youtubeId) return;
      if (!audio.paused) audio.pause();

      if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
        if (loadedYTId !== track.youtubeId) {
          loadedYTId = track.youtubeId;
          ytPlayer.loadVideoById({
            videoId: track.youtubeId,
            startSeconds: track.startSeconds || 0
          });
        } else {
          ytPlayer.playVideo();
        }
        ytPlayer.setVolume(75);
      } else {
        pendingYTPlay = true;
      }
    }

    function playCurrent() {
      const track = playlist[currentIndex];
      updateDisplay(currentIndex);
      playing = true;
      playerEl.classList.add('playing');

      if (track.src) {
        stopYouTube();
        if (loadedSrc !== track.src) {
          loadedSrc = track.src;
          audio.src = track.src;
          audio.loop = true;
          audio.onerror = () => {
            if (playing) playYouTubeFallback();
          };
          audio.onloadedmetadata = () => {
            if (track.startSeconds && audio.duration > track.startSeconds + 10) {
              audio.currentTime = track.startSeconds;
            }
          };
        }
        audio.volume = 0;
        audio.play()
          .then(() => fadeVolume(0.75))
          .catch(() => {
            if (playing) playYouTubeFallback();
          });
      } else {
        playYouTubeFallback();
      }
    }

    function pauseMusic() {
      playing = false;
      playerEl.classList.remove('playing');
      stopYouTube();
      if (!audio.paused) {
        fadeVolume(0, () => audio.pause());
      }
    }

    function switchTo(idx, fromUser = false) {
      const nextIdx = (idx + playlist.length) % playlist.length;
      if (fromUser) manualOverride = true;
      if (nextIdx === currentIndex && !fromUser) return;
      currentIndex = nextIdx;
      updateDisplay(currentIndex);
      if (playing) playCurrent();
    }

    toggleBtn.addEventListener('click', () => {
      if (playing) pauseMusic();
      else playCurrent();
    });

    if (prevBtn) prevBtn.addEventListener('click', () => switchTo(currentIndex - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => switchTo(currentIndex + 1, true));

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (manualOverride) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = playlist.findIndex((t) => t.sectionId === entry.target.id);
              if (idx !== -1 && idx !== currentIndex) {
                switchTo(idx, false);
              }
            }
          });
        },
        { threshold: 0.4 }
      );

      playlist.forEach((t) => {
        const sec = document.getElementById(t.sectionId);
        if (sec) observer.observe(sec);
      });
    }

    updateDisplay(0);

    musicController = {
      playCurrent,
      pauseMusic,
      playYouTubeFallback,
      isPlaying: () => playing,
      currentTrack: () => playlist[currentIndex]
    };
  }

  /* ----------------------------------------------------------
     5. SURPRISE ENVELOPE INTRO
     ---------------------------------------------------------- */
  function initIntro() {
    const overlay = document.getElementById('intro-overlay');
    const envelope = document.getElementById('open-surprise-btn');
    const openCta = document.getElementById('open-surprise-cta');
    if (!overlay) return;

    document.body.classList.add('locked');

    function openGift() {
      if (overlay.classList.contains('opened')) return;
      if (envelope) envelope.classList.add('opening');

      // Start Birds of a Feather right on user click!
      if (musicController) {
        musicController.playCurrent();
      }

      setTimeout(() => {
        overlay.classList.add('opened');
        document.body.classList.remove('locked');
        launchConfetti(140);
        checkReveals();
      }, 420);
    }

    if (envelope) {
      envelope.addEventListener('click', openGift);
      envelope.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGift();
        }
      });
    }
    if (openCta) openCta.addEventListener('click', openGift);
  }

  /* ----------------------------------------------------------
     6. BLOOMING HEART TREE + TYPEWRITER NOTE (inspired by @alexx.dev)
     ---------------------------------------------------------- */
  function initHeartTreeAndTypewriter() {
    const canvas = document.getElementById('heart-tree-canvas');
    const typeBox = document.getElementById('typewriter-box');
    const section = document.getElementById('tree-section');
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    let started = false;
    let progress = 0;

    // Generate heart canopy positions shaped like a lush heart!
    const colors = ['#e07aa0', '#f2a9c4', '#c85c87', '#f7c5d8', '#f9a8c4', '#ffd6e5', '#f3b778'];
    const canopyHearts = [];
    for (let i = 0; i < 230; i++) {
      // Parametric heart curve with interior scatter
      const t = Math.random() * Math.PI * 2;
      const scale = Math.sqrt(Math.random()) * 7.8;
      const hx = 16 * Math.pow(Math.sin(t), 3) * scale;
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scale;
      canopyHearts.push({
        x: W * 0.5 + hx + (Math.random() - 0.5) * 14,
        y: H * 0.42 + hy + (Math.random() - 0.5) * 14,
        size: 5 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: 0.32 + Math.random() * 0.65,
        rot: (Math.random() - 0.5) * 0.7
      });
    }

    // Drifting falling hearts
    const fallingHearts = Array.from({ length: 16 }, () => ({
      x: W * 0.25 + Math.random() * W * 0.5,
      y: H * 0.25 + Math.random() * H * 0.35,
      vx: (Math.random() - 0.5) * 0.7 - 0.2,
      vy: 0.55 + Math.random() * 0.75,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.85,
      rot: Math.random() * Math.PI
    }));

    function drawHeart(x, y, size, color, alpha = 1, rot = 0) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size * 0.5;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.6, -s * 1.4, s * 0.6, 0, s * 1.5);
      ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.6, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    }

    function drawTrunk(p) {
      const trunkP = Math.min(1, p / 0.38);
      ctx.save();
      ctx.strokeStyle = '#6d4354';
      ctx.lineCap = 'round';

      // Main trunk
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(W * 0.5, H * 0.94);
      ctx.quadraticCurveTo(W * 0.49, H * (0.94 - 0.26 * trunkP), W * 0.5, H * (0.94 - 0.44 * trunkP));
      ctx.stroke();

      // Ground shadow
      ctx.fillStyle = 'rgba(200, 92, 135, 0.14)';
      ctx.beginPath();
      ctx.ellipse(W * 0.5, H * 0.945, 76 * trunkP, 10 * trunkP, 0, 0, Math.PI * 2);
      ctx.fill();

      // Branches
      if (trunkP > 0.5) {
        const bp = (trunkP - 0.5) * 2;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(W * 0.5, H * 0.66);
        ctx.quadraticCurveTo(W * 0.42, H * 0.58, W * (0.5 - 0.14 * bp), H * (0.66 - 0.16 * bp));
        ctx.moveTo(W * 0.5, H * 0.64);
        ctx.quadraticCurveTo(W * 0.58, H * 0.56, W * (0.5 + 0.14 * bp), H * (0.64 - 0.16 * bp));
        ctx.moveTo(W * 0.5, H * 0.56);
        ctx.quadraticCurveTo(W * 0.46, H * 0.48, W * (0.5 - 0.08 * bp), H * (0.56 - 0.13 * bp));
        ctx.moveTo(W * 0.5, H * 0.56);
        ctx.quadraticCurveTo(W * 0.54, H * 0.48, W * (0.5 + 0.08 * bp), H * (0.56 - 0.13 * bp));
        ctx.stroke();
      }
      ctx.restore();
    }

    function animateTree() {
      ctx.clearRect(0, 0, W, H);
      if (progress < 1) progress = Math.min(1, progress + 0.012);

      drawTrunk(progress);

      for (const h of canopyHearts) {
        if (progress > h.delay) {
          const bloom = Math.min(1, (progress - h.delay) / 0.18);
          drawHeart(h.x, h.y, h.size * bloom, h.color, 0.92 * bloom, h.rot);
        }
      }

      if (progress > 0.85) {
        for (const f of fallingHearts) {
          f.x += f.vx + Math.sin(f.y * 0.03) * 0.45;
          f.y += f.vy;
          f.rot += 0.02;
          if (f.y > H * 0.95) {
            f.x = W * 0.25 + Math.random() * W * 0.5;
            f.y = H * 0.26 + Math.random() * H * 0.28;
          }
          drawHeart(f.x, f.y, f.size, f.color, 0.72, f.rot);
        }
      }

      requestAnimationFrame(animateTree);
    }

    function startTypewriter() {
      if (!typeBox || !cfg.treeNoteLines) return;
      const fullText = cfg.treeNoteLines.join('\n');
      let i = 0;
      typeBox.innerHTML = '';
      const timer = setInterval(() => {
        i++;
        typeBox.innerHTML = escapeHtml(fullText.slice(0, i)).replace(/\n/g, '<br/>');
        if (i >= fullText.length) clearInterval(timer);
      }, 36);
    }

    const trigger = () => {
      if (started) return;
      started = true;
      animateTree();
      startTypewriter();
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            trigger();
            obs.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      obs.observe(section);
    } else {
      trigger();
    }
  }

  /* ----------------------------------------------------------
     7. INTERACTIVE BIRTHDAY CAKE CANDLES
     ---------------------------------------------------------- */
  function initCake() {
    const row = document.getElementById('candles-row');
    const blowAllBtn = document.getElementById('blow-all-btn');
    const relightBtn = document.getElementById('relight-btn');
    const msg = document.getElementById('cake-message');
    if (!row) return;

    const candleCount = 7;
    for (let i = 0; i < candleCount; i++) {
      const candle = document.createElement('div');
      candle.className = 'candle';
      candle.title = 'Tap to blow out candle';
      candle.innerHTML = '<span class="flame"></span><span class="smoke"></span>';
      candle.addEventListener('click', () => {
        if (!candle.classList.contains('blown')) {
          candle.classList.add('blown');
          checkAllBlown();
        }
      });
      row.appendChild(candle);
    }

    function checkAllBlown() {
      const allCandles = [...row.querySelectorAll('.candle')];
      const remaining = allCandles.filter((c) => !c.classList.contains('blown')).length;
      if (remaining === 0) {
        if (msg) {
          msg.textContent = `🎉 Happy ${cfg.age}th Birthday, ${cfg.herNameEn}! May every wish come true ✨`;
        }
        if (blowAllBtn) blowAllBtn.classList.add('hidden');
        if (relightBtn) relightBtn.classList.remove('hidden');
        launchConfetti(130);
      } else if (msg) {
        msg.textContent = `${remaining} candle${remaining > 1 ? 's' : ''} left… keep blowing! 🕯️`;
      }
    }

    if (blowAllBtn) {
      blowAllBtn.addEventListener('click', () => {
        const candles = [...row.querySelectorAll('.candle')];
        candles.forEach((c, idx) => {
          setTimeout(() => {
            c.classList.add('blown');
            if (idx === candles.length - 1) checkAllBlown();
          }, idx * 90);
        });
      });
    }

    if (relightBtn) {
      relightBtn.addEventListener('click', () => {
        row.querySelectorAll('.candle').forEach((c) => c.classList.remove('blown'));
        if (msg) msg.textContent = '';
        if (blowAllBtn) blowAllBtn.classList.remove('hidden');
        relightBtn.classList.add('hidden');
      });
    }
  }

  /* ----------------------------------------------------------
     8. LIVE TOGETHER COUNTER
     ---------------------------------------------------------- */
  function initCounter() {
    if (!cfg.relationshipStartDate) return;

    const start = new Date(`${cfg.relationshipStartDate}T00:00:00`);
    const elDays = document.getElementById('cnt-days');
    const elHours = document.getElementById('cnt-hours');
    const elMins = document.getElementById('cnt-mins');
    const elSecs = document.getElementById('cnt-secs');

    function tick() {
      const now = new Date();
      let diff = Math.max(0, Math.floor((now - start) / 1000));

      const days = Math.floor(diff / 86400);
      diff %= 86400;
      const hours = Math.floor(diff / 3600);
      diff %= 3600;
      const mins = Math.floor(diff / 60);
      const secs = diff % 60;

      if (elDays) elDays.textContent = days;
      if (elHours) elHours.textContent = String(hours).padStart(2, '0');
      if (elMins) elMins.textContent = String(mins).padStart(2, '0');
      if (elSecs) elSecs.textContent = String(secs).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ----------------------------------------------------------
     9. POLAROID & SCRATCH-TO-REVEAL GALLERY + LIGHTBOX
     ---------------------------------------------------------- */
  function attachScratchLayer(photoBox, labelText, onRevealed) {
    const canvas = document.createElement('canvas');
    canvas.className = 'scratch-canvas';
    canvas.width = 260;
    canvas.height = 280;
    photoBox.appendChild(canvas);

    const badge = document.createElement('span');
    badge.className = 'scratch-badge';
    badge.textContent = labelText || 'Scratch to reveal ✨';
    photoBox.appendChild(badge);

    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#f4bfd5');
    grad.addColorStop(0.5, '#f6d8a8');
    grad.addColorStop(1, '#e89cb9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle shimmer sparkles on foil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1.5 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#5c2f44';
    ctx.font = '600 15px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Scratch Here ✨', canvas.width / 2, canvas.height / 2);

    let isDrawing = false;
    let revealed = false;
    let strokes = 0;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function scratch(e) {
      if (!isDrawing || revealed) return;
      e.preventDefault();
      e.stopPropagation();
      const pos = getPos(e);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
      ctx.fill();
      strokes++;

      if (strokes > 26 && !revealed) {
        revealed = true;
        canvas.classList.add('revealed');
        badge.classList.add('hidden-badge');
        launchConfetti(45);
        if (onRevealed) onRevealed();
      }
    }

    canvas.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      isDrawing = true;
      scratch(e);
    });
    window.addEventListener('mouseup', () => { isDrawing = false; });
    canvas.addEventListener('mousemove', scratch);

    canvas.addEventListener('touchstart', (e) => {
      e.stopPropagation();
      isDrawing = true;
      scratch(e);
    }, { passive: false });
    window.addEventListener('touchend', () => { isDrawing = false; });
    canvas.addEventListener('touchmove', scratch, { passive: false });

    canvas.addEventListener('click', (e) => {
      if (!revealed) e.stopPropagation();
    });
  }

  function initMemories() {
    const grid = document.getElementById('polaroid-grid');
    const lightbox = document.getElementById('lightbox');
    const lbMedia = document.getElementById('lightbox-media');
    const lbAr = document.getElementById('lightbox-caption-ar');
    const lbEn = document.getElementById('lightbox-caption-en');
    const lbClose = document.getElementById('lightbox-close');
    if (!grid || !cfg.memories) return;

    cfg.memories.forEach((mem) => {
      const card = document.createElement('article');
      card.className = 'polaroid-card reveal';

      let mediaHtml = '';
      if (mem.src && mem.type === 'video') {
        mediaHtml = `
          <video src="${escapeHtml(mem.src)}" muted loop playsinline preload="metadata"></video>
          <span class="video-badge">▶ Video</span>
        `;
      } else if (mem.src) {
        mediaHtml = `<img src="${escapeHtml(mem.src)}" alt="${escapeHtml(mem.captionEn)}" loading="lazy" />`;
      } else {
        mediaHtml = `<div class="polaroid-placeholder">
             <span class="emoji">${mem.placeholderEmoji || '💗'}</span>
             <small>Ready for your photo or video</small>
           </div>`;
      }

      card.innerHTML = `
        <div class="polaroid-photo">${mediaHtml}</div>
        <div class="polaroid-caption">
          <p class="polaroid-caption-en">${escapeHtml(mem.captionEn)}</p>
          <p class="polaroid-caption-ar" dir="rtl">${escapeHtml(mem.captionAr)}</p>
        </div>
      `;

      let canOpenLightbox = !mem.scratch;
      if (mem.scratch) {
        const photoBox = card.querySelector('.polaroid-photo');
        attachScratchLayer(photoBox, mem.scratchLabel, () => {
          canOpenLightbox = true;
        });
      }

      card.addEventListener('click', () => {
        if (!canOpenLightbox || !lightbox) return;
        if (mem.src && mem.type === 'video') {
          lbMedia.innerHTML = `<video src="${escapeHtml(mem.src)}" controls autoplay playsinline></video>`;
        } else if (mem.src) {
          lbMedia.innerHTML = `<img src="${escapeHtml(mem.src)}" alt="${escapeHtml(mem.captionEn)}" />`;
        } else {
          lbMedia.innerHTML = `
            <div class="lightbox-placeholder">
              <span class="emoji">${mem.placeholderEmoji || '💗'}</span>
              <p>Ready for your favorite photo or video 📸</p>
            </div>
          `;
        }
        lbEn.textContent = mem.captionEn;
        lbAr.textContent = mem.captionAr;
        lightbox.classList.remove('hidden');
      });

      grid.appendChild(card);
    });

    function closeLightbox() {
      if (lightbox) {
        lightbox.classList.add('hidden');
        const vid = lbMedia ? lbMedia.querySelector('video') : null;
        if (vid) vid.pause();
      }
    }

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ----------------------------------------------------------
     10. REASONS I LOVE YOU — 3D FLIP CARDS
     ---------------------------------------------------------- */
  function initReasons() {
    const grid = document.getElementById('reasons-grid');
    if (!grid || !cfg.reasons) return;

    cfg.reasons.forEach((reason, i) => {
      const card = document.createElement('div');
      card.className = 'flip-card reveal';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      const num = String(i + 1).padStart(2, '0');
      card.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <span class="flip-num">✦ ${num} ✦</span>
            <h3>${escapeHtml(reason.frontEn)}</h3>
            <span class="ar" dir="rtl">${escapeHtml(reason.frontAr)}</span>
            <span class="flip-hint">Tap to flip ↻</span>
          </div>
          <div class="flip-face flip-back">
            <p class="en">${escapeHtml(reason.backEn)}</p>
            <p class="ar" dir="rtl">${escapeHtml(reason.backAr)}</p>
          </div>
        </div>
      `;

      const toggle = () => card.classList.toggle('flipped');
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });

      grid.appendChild(card);
    });
  }

  /* ----------------------------------------------------------
     11. STARRY NIGHT CANVAS (TWINKLING STARS + SHOOTING STARS)
     ---------------------------------------------------------- */
  function initStarrySky() {
    const canvas = document.getElementById('stars-canvas');
    const nightRealm = document.getElementById('night-realm');
    if (!canvas || !nightRealm) return;

    const ctx = canvas.getContext('2d');
    let stars = [];
    let shootingStars = [];

    function resize() {
      canvas.width = nightRealm.offsetWidth;
      canvas.height = nightRealm.offsetHeight;
      createStars();
    }

    function createStars() {
      const count = Math.min(200, Math.floor((canvas.width * canvas.height) / 9000));
      const palette = ['#ffffff', '#f9e2af', '#f6b8d0', '#d8e2ff'];
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.6 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.75,
        speed: 0.005 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)]
      }));
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * canvas.width * 0.8 + canvas.width * 0.1,
        y: Math.random() * canvas.height * 0.4,
        len: 75 + Math.random() * 70,
        vx: -8 - Math.random() * 5,
        vy: 4 + Math.random() * 3,
        alpha: 1
      });
    }

    function draw(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        const twinkle = 0.4 + 0.6 * Math.sin(time * s.speed * 0.12 + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const st of shootingStars) {
        ctx.save();
        ctx.globalAlpha = st.alpha;
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
        grad.addColorStop(0, '#fff7d6');
        grad.addColorStop(0.4, '#f6b8d0');
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
        ctx.stroke();
        ctx.restore();

        st.x += st.vx;
        st.y += st.vy;
        st.alpha -= 0.016;
      }

      shootingStars = shootingStars.filter((st) => st.alpha > 0.02);

      if (Math.random() < 0.006 && shootingStars.length < 2) {
        spawnShootingStar();
      }

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  /* ----------------------------------------------------------
     12. MAKE A WISH / REPLY TO MOSTAFA — SKY LANTERNS
     ---------------------------------------------------------- */
  function initWishes() {
    const form = document.getElementById('wish-form');
    const input = document.getElementById('wish-input');
    const sky = document.getElementById('wish-sky');
    const status = document.getElementById('wish-status');
    if (!form || !input || !sky) return;

    const STORAGE_KEY = 'nour_17_wishes_v2';
    let wishes = [];
    try {
      wishes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (_) {
      wishes = [];
    }

    if (wishes.length === 0) {
      wishes = [
        `May all your 17th-year dreams come true, ${cfg.herNameEn} ✨ — ${cfg.hisNameEn}`
      ];
    }

    function renderWishes() {
      sky.innerHTML = '';
      wishes.forEach((w, idx) => {
        const pill = document.createElement('div');
        pill.className = 'lantern-pill';
        pill.style.animationDelay = `${(idx % 5) * 0.45}s`;
        pill.innerHTML = `<span>🏮</span><span>${escapeHtml(w)}</span>`;
        sky.appendChild(pill);
      });
    }

    renderWishes();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      wishes.unshift(val);
      wishes = wishes.slice(0, 12);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
      } catch (_) {}
      input.value = '';
      renderWishes();
      launchConfetti(60);

      if (cfg.replyEndpoint) {
        try {
          await fetch(cfg.replyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              from: cfg.herNameEn,
              message: val,
              sentAt: new Date().toISOString()
            })
          });
          if (status) status.textContent = '✨ Sent to Mostafa & floating in the sky!';
        } catch (_) {
          if (status) status.textContent = '🏮 Your wish is floating in the sky!';
        }
      } else if (status) {
        status.textContent = '🏮 Your wish is floating in the sky!';
      }
    });
  }

  /* ----------------------------------------------------------
     13. SCROLL REVEAL & NIGHT THEME SYNC
     ---------------------------------------------------------- */
  function checkReveals() {
    const reveals = document.querySelectorAll('.reveal');
    const triggerBottom = window.innerHeight * 0.92;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add('visible');
      }
    });

    const nightRealm = document.getElementById('night-realm');
    const player = document.getElementById('music-player');
    if (nightRealm && player) {
      const rect = nightRealm.getBoundingClientRect();
      player.classList.toggle('night-mode', rect.top < window.innerHeight * 0.65);
    }
  }

  /* ----------------------------------------------------------
     INIT ALL
     ---------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    bindText();
    spawnPetals('intro-petals', 18);
    spawnPetals('day-petals', 20);
    resizeConfetti();
    initMusic();
    initIntro();
    initHeartTreeAndTypewriter();
    initCake();
    initCounter();
    initMemories();
    initReasons();
    initStarrySky();
    initWishes();

    window.addEventListener('resize', resizeConfetti);
    window.addEventListener('scroll', checkReveals, { passive: true });
    checkReveals();
  });
})();
