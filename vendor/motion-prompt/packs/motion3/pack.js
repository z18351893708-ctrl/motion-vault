/* Motion Vault V4 · pack "motion3" · 24 Brand-New 100% Unique Apple/Keynote-Grade 60fps Motion Graphics */
MotionPrompt.pack('motion3', function () {
  const CW = 539, CH = 208, CYC = 4.7;
  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
  const eIO = t => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const eBack = t => { t = clamp(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

  function bg(k, w, h, c = '#0e1629') { k.fillStyle = c; k.fillRect(0, 0, w, h); }
  function rr(k, x, y, w, h, r = 10) { k.beginPath(); k.roundRect(x, y, w, h, r); }

  const cells = [
    // 1. 弹性重力球 (Squash & Stretch Bounce)
    (k, w, h, u) => {
      bg(k, w, h, '#0e1629');
      const cyc = (u * 1.4) % 1;
      const yNorm = Math.abs(Math.sin(cyc * Math.PI));
      const floor = h - 38;
      const y = floor - yNorm * 110;
      const squash = yNorm < 0.14 ? (1 - yNorm / 0.14) * 0.32 : 0;
      const sx = 1 + squash, sy = 1 - squash * 0.7;
      k.fillStyle = 'rgba(0,0,0,0.45)';
      k.beginPath(); k.ellipse(w / 2, floor + 14, 34 * (1 - yNorm * 0.45), 7, 0, 0, TAU); k.fill();
      k.save(); k.translate(w / 2, y); k.scale(sx, sy);
      const g = k.createRadialGradient(-10, -10, 4, 0, 0, 28);
      g.addColorStop(0, '#ffe169'); g.addColorStop(1, '#f59e0b');
      k.fillStyle = g; k.beginPath(); k.arc(0, 0, 26, 0, TAU); k.fill();
      k.restore();
    },
    // 2. 轨道卫星环绕 (Orbital Satellites)
    (k, w, h, u) => {
      bg(k, w, h, '#0b1224');
      const cx = w / 2, cy = h / 2;
      [52, 86, 122].forEach((r, i) => {
        k.strokeStyle = 'rgba(255,255,255,0.12)'; k.lineWidth = 1.5;
        k.beginPath(); k.ellipse(cx, cy, r, r * 0.48, 0.18 * i, 0, TAU); k.stroke();
        const a = u * (2.2 - i * 0.5) * (i % 2 ? -1 : 1) + i * 2;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.48;
        k.fillStyle = ['#38bdf8', '#f5c451', '#34d399'][i];
        k.beginPath(); k.arc(px, py, 8 - i, 0, TAU); k.fill();
      });
      k.fillStyle = '#fff'; k.beginPath(); k.arc(cx, cy, 16, 0, TAU); k.fill();
    },
    // 3. 液态融合形变 (Liquid Metaball Morph)
    (k, w, h, u) => {
      bg(k, w, h, '#101528');
      const cx = w / 2, cy = h / 2;
      k.fillStyle = '#4c8dff';
      k.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * TAU;
        const r = 54 + Math.sin(a * 3 + u * 4.2) * 14 + Math.cos(a * 5 - u * 3.1) * 8;
        const x = cx + Math.cos(a) * r * 1.35, y = cy + Math.sin(a) * r * 0.9;
        i === 0 ? k.moveTo(x, y) : k.lineTo(x, y);
      }
      k.closePath(); k.fill();
      k.strokeStyle = '#93c5fd'; k.lineWidth = 3; k.stroke();
    },
    // 4. 霓虹激光路径描绘 (Neon Laser Trace)
    (k, w, h, u) => {
      bg(k, w, h, '#080d1a');
      const p = eIO((u % 2.4) / 2.4);
      const pts = [[60, 154], [150, 62], [250, 132], [355, 46], [478, 118]];
      k.strokeStyle = 'rgba(46,219,168,0.18)'; k.lineWidth = 6; k.lineCap = 'round'; k.lineJoin = 'round';
      k.beginPath(); pts.forEach((pt, i) => i ? k.lineTo(pt[0], pt[1]) : k.moveTo(pt[0], pt[1])); k.stroke();
      k.strokeStyle = '#2edba8'; k.shadowColor = '#2edba8'; k.shadowBlur = 16; k.lineWidth = 6;
      k.beginPath(); k.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        const sp = clamp(p * 4 - (i - 1));
        if (sp > 0) k.lineTo(lerp(pts[i - 1][0], pts[i][0], sp), lerp(pts[i - 1][1], pts[i][1], sp));
      }
      k.stroke(); k.shadowBlur = 0;
    },
    // 5. 翻页机械时钟数字 (Flip Clock Counter)
    (k, w, h, u) => {
      bg(k, w, h, '#101420');
      const num = Math.floor(u * 3) % 10;
      const frac = (u * 3) % 1;
      [0, 1, 2].forEach(slot => {
        const x = 118 + slot * 108, val = slot === 2 ? num : (slot === 1 ? 4 : 2);
        rr(k, x, 42, 88, 124, 12); k.fillStyle = '#1e273d'; k.fill();
        k.strokeStyle = 'rgba(255,255,255,0.15)'; k.lineWidth = 2; k.stroke();
        k.fillStyle = '#ffe14d'; k.font = '900 68px -apple-system, sans-serif'; k.textAlign = 'center';
        k.fillText(String(val), x + 44, 128);
        if (slot === 2 && frac < 0.35) {
          const fl = 1 - frac / 0.35;
          k.fillStyle = 'rgba(14,22,41,0.75)'; k.fillRect(x, 104 - 62 * fl, 88, 62 * fl);
        }
        k.fillStyle = '#0b0d14'; k.fillRect(x, 102, 88, 4);
      });
      k.textAlign = 'left';
    },
    // 6. 雷达扇形扫描探测 (Radar Ping Sweep)
    (k, w, h, u) => {
      bg(k, w, h, '#071318');
      const cx = w / 2, cy = h / 2, R = 82;
      [28, 55, 82].forEach(r => {
        k.strokeStyle = 'rgba(46,219,168,0.28)'; k.lineWidth = 1.5;
        k.beginPath(); k.arc(cx, cy, r, 0, TAU); k.stroke();
      });
      const ang = u * 2.5;
      k.fillStyle = 'rgba(46,219,168,0.26)';
      k.beginPath(); k.moveTo(cx, cy); k.arc(cx, cy, R, ang - 0.7, ang); k.closePath(); k.fill();
      k.strokeStyle = '#2edba8'; k.lineWidth = 2.5;
      k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R); k.stroke();
      [[38, -24], [-46, 30], [22, 46]].forEach(([dx, dy], i) => {
        const pulse = (Math.sin(u * 5 + i * 2) + 1) / 2;
        k.fillStyle = `rgba(255,225,77,${0.4 + pulse * 0.6})`;
        k.beginPath(); k.arc(cx + dx, cy + dy, 4 + pulse * 3, 0, TAU); k.fill();
      });
    },
    // 7. 多米诺波浪接力 (Domino Wave Cascade)
    (k, w, h, u) => {
      bg(k, w, h, '#10182b');
      const cols = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#eab308'];
      for (let i = 0; i < 9; i++) {
        const x = 80 + i * 47;
        const wave = Math.sin(u * 4.5 - i * 0.55);
        const tilt = wave * 0.38;
        k.save(); k.translate(x, h - 38); k.rotate(tilt);
        rr(k, -12, -96, 24, 96, 6); k.fillStyle = cols[i]; k.fill();
        k.restore();
      }
    },
    // 8. 磁吸网格对齐 (Magnetic Snap Grid)
    (k, w, h, u) => {
      bg(k, w, h, '#0e1526');
      const snap = eIO((Math.sin(u * 2.2) + 1) / 2);
      const colors = ['#f5c451', '#4c8dff', '#2edba8', '#ff5459', '#a78bfa', '#38bdf8'];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const tx = 148 + c * 92, ty = 46 + r * 66;
        const sx = tx + Math.sin(idx * 2.1) * 70 * (1 - snap);
        const sy = ty + Math.cos(idx * 1.7) * 34 * (1 - snap);
        k.save(); k.translate(sx + 32, sy + 24); k.rotate((1 - snap) * (idx % 2 ? 0.5 : -0.5));
        rr(k, -32, -24, 64, 48, 10); k.fillStyle = colors[idx]; k.fill();
        k.restore();
      }
    },
    // 9. 错层动态裂变标题 (Kinetic Split Headline)
    (k, w, h, u) => {
      bg(k, w, h, '#131722');
      const p = eOut(clamp((u % 2.4) / 1.1));
      k.font = '900 46px -apple-system, PingFang SC, sans-serif'; k.textAlign = 'center';
      k.save(); k.beginPath(); k.rect(0, 0, w, h / 2); k.clip();
      k.fillStyle = '#ffffff'; k.fillText('BREAKTHROUGH', w / 2 + lerp(-90, 0, p), h / 2 + 16);
      k.restore();
      k.save(); k.beginPath(); k.rect(0, h / 2, w, h / 2); k.clip();
      k.fillStyle = '#f5c451'; k.fillText('BREAKTHROUGH', w / 2 + lerp(90, 0, p), h / 2 + 16);
      k.restore();
      k.fillStyle = '#ff5459'; k.fillRect(lerp(w / 2, 74, p), h / 2 - 1.5, lerp(0, w - 148, p), 3);
      k.textAlign = 'left';
    },
    // 10. 3D 丝带正弦翻卷 (Kinetic Ribbon Wave)
    (k, w, h, u) => {
      bg(k, w, h, '#0d1424');
      for (let j = 0; j < 2; j++) {
        k.strokeStyle = j === 0 ? '#4c8dff' : '#f5c451';
        k.lineWidth = 10; k.lineCap = 'round';
        k.beginPath();
        for (let x = 50; x <= w - 50; x += 6) {
          const y = h / 2 + Math.sin(x * 0.022 + u * 3.8 + j * Math.PI) * 44;
          x === 50 ? k.moveTo(x, y) : k.lineTo(x, y);
        }
        k.stroke();
      }
    },
    // 11. 音频节拍均衡器 (Beat Equalizer Bars)
    (k, w, h, u) => {
      bg(k, w, h, '#0c1120');
      const n = 15, bw = 18, gap = 10, start = (w - (n * (bw + gap) - gap)) / 2;
      for (let i = 0; i < n; i++) {
        const bh = 22 + Math.abs(Math.sin(u * 5.2 + i * 0.55) * Math.cos(u * 2.1 - i * 0.3)) * 124;
        const g = k.createLinearGradient(0, h - 28 - bh, 0, h - 28);
        g.addColorStop(0, '#f5c451'); g.addColorStop(0.5, '#ff5459'); g.addColorStop(1, '#4c8dff');
        k.fillStyle = g; rr(k, start + i * (bw + gap), h - 28 - bh, bw, bh, 6); k.fill();
      }
    },
    // 12. 旋涡粒子聚散 (Particle Vortex)
    (k, w, h, u) => {
      bg(k, w, h, '#090e1c');
      const cx = w / 2, cy = h / 2;
      for (let i = 0; i < 42; i++) {
        const a = i * 0.48 + u * 2.4;
        const r = 14 + ((i * 5 + u * 45) % 92);
        const px = cx + Math.cos(a) * r * 1.45, py = cy + Math.sin(a) * r * 0.88;
        k.fillStyle = i % 3 === 0 ? '#ffe14d' : (i % 3 === 1 ? '#38bdf8' : '#2edba8');
        k.globalAlpha = 1 - r / 110;
        k.beginPath(); k.arc(px, py, 3 + (1 - r / 110) * 4, 0, TAU); k.fill();
      }
      k.globalAlpha = 1;
    },
    // 13. 等距立体方块叠升 (Isometric Cube Stack)
    (k, w, h, u) => {
      bg(k, w, h, '#0f1629');
      const p = eIO((Math.sin(u * 2.2) + 1) / 2);
      function isoCube(cx, cy, s, c1, c2, c3) {
        k.fillStyle = c1; k.beginPath(); k.moveTo(cx, cy - s); k.lineTo(cx + s, cy - s * 0.5); k.lineTo(cx, cy); k.lineTo(cx - s, cy - s * 0.5); k.closePath(); k.fill();
        k.fillStyle = c2; k.beginPath(); k.moveTo(cx - s, cy - s * 0.5); k.lineTo(cx, cy); k.lineTo(cx, cy + s * 0.7); k.lineTo(cx - s, cy + s * 0.2); k.closePath(); k.fill();
        k.fillStyle = c3; k.beginPath(); k.moveTo(cx + s, cy - s * 0.5); k.lineTo(cx, cy); k.lineTo(cx, cy + s * 0.7); k.lineTo(cx + s, cy + s * 0.2); k.closePath(); k.fill();
      }
      const cols = [['#60a5fa', '#2563eb', '#1d4ed8'], ['#fde047', '#eab308', '#ca8a04'], ['#34d399', '#059669', '#047857']];
      for (let i = 0; i < 3; i++) {
        isoCube(w / 2, 152 - i * lerp(18, 36, p), 46, cols[i][0], cols[i][1], cols[i][2]);
      }
    },
    // 14. 手风琴卡片折展 (Accordion Card Expand)
    (k, w, h, u) => {
      bg(k, w, h, '#101728');
      const active = Math.floor(u * 1.2) % 4;
      const cols = ['#3b82f6', '#f59e0b', '#10b981', '#ec4899'];
      let x = 64;
      for (let i = 0; i < 4; i++) {
        const cw = i === active ? 190 : 62;
        rr(k, x, 36, cw, 136, 12); k.fillStyle = cols[i]; k.fill();
        if (i === active) {
          k.fillStyle = '#0b0d14'; k.font = '900 18px sans-serif';
          k.fillText(`0${i + 1} · 焦点展开`, x + 20, 112);
        }
        x += cw + 12;
      }
    },
    // 15. 舞台双束聚光灯交叉 (Dual Stage Spotlights)
    (k, w, h, u) => {
      bg(k, w, h, '#080c16');
      const sw = Math.sin(u * 2.2) * 110;
      [[110, 'rgba(245,196,81,0.26)', w / 2 + sw], [w - 110, 'rgba(76,141,255,0.26)', w / 2 - sw]].forEach(([sx, col, tx]) => {
        k.fillStyle = col; k.beginPath(); k.moveTo(sx, 0); k.lineTo(tx - 58, h); k.lineTo(tx + 58, h); k.closePath(); k.fill();
      });
      k.fillStyle = '#fff'; k.font = '900 28px sans-serif'; k.textAlign = 'center';
      k.fillText('SPOTLIGHT', w / 2, h / 2 + 12); k.textAlign = 'left';
    },
    // 16. 牛顿摆物理碰撞 (Newton's Cradle)
    (k, w, h, u) => {
      bg(k, w, h, '#0f1526');
      const ph = Math.sin(u * 3.8);
      const leftA = ph < 0 ? ph * 0.72 : 0, rightA = ph > 0 ? ph * 0.72 : 0;
      k.fillStyle = '#475569'; rr(k, 160, 22, 219, 8, 4); k.fill();
      for (let i = 0; i < 5; i++) {
        const ax = 205 + i * 32, a = i === 0 ? leftA : (i === 4 ? rightA : 0);
        const bx = ax + Math.sin(a) * 108, by = 30 + Math.cos(a) * 108;
        k.strokeStyle = 'rgba(255,255,255,0.45)'; k.lineWidth = 2;
        k.beginPath(); k.moveTo(ax, 30); k.lineTo(bx, by); k.stroke();
        k.fillStyle = i === 0 || i === 4 ? '#f5c451' : '#94a3b8';
        k.beginPath(); k.arc(bx, by, 15, 0, TAU); k.fill();
      }
    },
    // 17. 三棱镜分光折射 (Prism Light Refract)
    (k, w, h, u) => {
      bg(k, w, h, '#090d18');
      const p = eOut(clamp((u % 2.4) / 1.2));
      k.strokeStyle = '#ffffff'; k.lineWidth = 4;
      k.beginPath(); k.moveTo(40, 128); k.lineTo(lerp(40, 232, p), lerp(128, 102, p)); k.stroke();
      const rainbow = ['#ff4d4f', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
      rainbow.forEach((col, i) => {
        k.strokeStyle = col; k.lineWidth = 4;
        k.beginPath(); k.moveTo(298, 96 + i * 4);
        k.lineTo(lerp(298, 495, p), lerp(96 + i * 4, 48 + i * 22, p)); k.stroke();
      });
      k.fillStyle = 'rgba(255,255,255,0.12)'; k.strokeStyle = '#e2e8f0'; k.lineWidth = 3;
      k.beginPath(); k.moveTo(270, 42); k.lineTo(324, 158); k.lineTo(216, 158); k.closePath(); k.fill(); k.stroke();
    },
    // 18. 极客代码弹幕流 (Code Stream Ticker)
    (k, w, h, u) => {
      bg(k, w, h, '#0a101d');
      const rows = ['const agent = new AI({ mode: "pro" });', 'await pipeline.syncBeats(audioTrack);', 'export default renderMaster(1080, 1920);', '✓ ALL QUALITY CHECKS PASSED'];
      k.font = '700 15px Menlo, monospace';
      rows.forEach((txt, i) => {
        const sp = clamp((u * 1.1) - i * 0.35);
        k.fillStyle = i === 3 ? '#2edba8' : (i === 1 ? '#f5c451' : '#93c5fd');
        k.fillText(txt.slice(0, Math.floor(txt.length * clamp(sp * 2.4))), 42, 54 + i * 36);
      });
    },
    // 19. 礼花彩纸欢庆爆发 (Confetti Pop Celebration)
    (k, w, h, u) => {
      bg(k, w, h, '#101628');
      const t = (u % 2.35) / 2.35;
      const cols = ['#f5c451', '#ff5459', '#2edba8', '#4c8dff', '#ec4899'];
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * TAU + 0.2;
        const dist = eOut(t) * (65 + (i % 4) * 35);
        const x = w / 2 + Math.cos(a) * dist * 1.4, y = h / 2 + Math.sin(a) * dist + t * t * 48;
        k.save(); k.translate(x, y); k.rotate(t * 8 + i);
        k.fillStyle = cols[i % cols.length]; k.globalAlpha = 1 - t * 0.85;
        k.fillRect(-6, -4, 12, 8); k.restore();
      }
      k.globalAlpha = 1;
    },
    // 20. 无穷循环光轨 (Infinity Loop Glow)
    (k, w, h, u) => {
      bg(k, w, h, '#0b1020');
      k.strokeStyle = 'rgba(255,255,255,0.12)'; k.lineWidth = 8;
      k.beginPath();
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * TAU;
        const x = w / 2 + Math.sin(a) * 125, y = h / 2 + Math.sin(a * 2) * 46;
        i === 0 ? k.moveTo(x, y) : k.lineTo(x, y);
      }
      k.stroke();
      const head = u * 2.6;
      for (let j = 0; j < 22; j++) {
        const a = head - j * 0.08;
        const x = w / 2 + Math.sin(a) * 125, y = h / 2 + Math.sin(a * 2) * 46;
        k.fillStyle = `rgba(245,196,81,${1 - j / 22})`;
        k.beginPath(); k.arc(x, y, 8 - j * 0.25, 0, TAU); k.fill();
      }
    },
    // 21. 扑克扇形亮牌 (Card Deck Fan)
    (k, w, h, u) => {
      bg(k, w, h, '#101728');
      const sp = eIO((Math.sin(u * 2.4) + 1) / 2);
      const cols = ['#1e3a8a', '#2563eb', '#f5c451', '#10b981', '#ef4444'];
      for (let i = 0; i < 5; i++) {
        const idx = i - 2;
        k.save(); k.translate(w / 2, h + 30); k.rotate(idx * 0.22 * sp);
        rr(k, -38, -172, 76, 114, 10); k.fillStyle = cols[i]; k.fill();
        k.strokeStyle = '#fff'; k.lineWidth = 3; k.stroke();
        k.restore();
      }
    },
    // 22. 赛博条带错位故障 (Cyber Glitch Slice)
    (k, w, h, u) => {
      bg(k, w, h, '#090c16');
      const jitter = Math.sin(u * 24) > 0.65 ? (Math.sin(u * 61) * 18) : 0;
      k.font = '900 44px -apple-system, sans-serif'; k.textAlign = 'center';
      k.fillStyle = '#ff2a6d'; k.fillText('SYSTEM SYNC', w / 2 - 4 + jitter, h / 2 + 15);
      k.fillStyle = '#05d9e8'; k.fillText('SYSTEM SYNC', w / 2 + 4 - jitter, h / 2 + 15);
      k.fillStyle = '#ffffff'; k.fillText('SYSTEM SYNC', w / 2, h / 2 + 15);
      if (Math.abs(jitter) > 2) {
        k.fillStyle = '#090c16'; k.fillRect(0, h / 2 - 4, w, 6);
      }
      k.textAlign = 'left';
    },
    // 23. 呼吸同心波纹扩散 (Breathing Concentric Pulse)
    (k, w, h, u) => {
      bg(k, w, h, '#0b1324');
      for (let i = 0; i < 5; i++) {
        const p = (u * 0.45 + i * 0.2) % 1;
        k.strokeStyle = `rgba(76,141,255,${1 - p})`; k.lineWidth = 3.5;
        k.beginPath(); k.arc(w / 2, h / 2, 16 + p * 110, 0, TAU); k.stroke();
      }
      k.fillStyle = '#f5c451'; k.beginPath(); k.arc(w / 2, h / 2, 16, 0, TAU); k.fill();
    },
    // 24. 折纸菱形立体展开 (Origami Diamond Unfold)
    (k, w, h, u) => {
      bg(k, w, h, '#101524');
      const p = eBack((u % 2.35) / 1.4);
      const cx = w / 2, cy = h / 2, r = 68 * clamp(p, 0.2, 1.15);
      const cols = ['#f5c451', '#fb923c', '#38bdf8', '#2edba8'];
      for (let i = 0; i < 4; i++) {
        const a1 = i * Math.PI / 2 + u * 0.6, a2 = a1 + Math.PI / 2;
        k.fillStyle = cols[i];
        k.beginPath(); k.moveTo(cx, cy);
        k.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
        k.lineTo(cx + Math.cos(a2) * r, cy + Math.sin(a2) * r);
        k.closePath(); k.fill();
      }
    },
  ];

  return { width: CW, height: CH, cycle: CYC, cells };
});
