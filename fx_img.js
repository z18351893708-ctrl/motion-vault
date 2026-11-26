/* Motion Vault V4 · 50 100%-Unique Image Motion Preset Live Canvas Renderers (img_01 .. img_50) */
(function (G) {
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
  const eIO = t => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  function rr(k, x, y, w, h, r = 8) { k.beginPath(); k.roundRect(x, y, w, h, r); }

  function samplePhoto(k, x, y, w, h, hue = 215, accent = '#f5c451', label = '') {
    const g = k.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, `hsl(${hue},46%,22%)`); g.addColorStop(0.55, `hsl(${(hue + 28) % 360},44%,34%)`); g.addColorStop(1, `hsl(${(hue + 56) % 360},50%,16%)`);
    k.fillStyle = g; k.fillRect(x, y, w, h);
    k.fillStyle = accent; k.globalAlpha = 0.88;
    k.beginPath(); k.arc(x + w * 0.72, y + h * 0.3, Math.min(w, h) * 0.14, 0, TAU); k.fill(); k.globalAlpha = 1;
    k.fillStyle = 'rgba(8,12,24,0.68)';
    k.beginPath(); k.moveTo(x, y + h); k.lineTo(x + w * 0.22, y + h * 0.55); k.lineTo(x + w * 0.44, y + h * 0.74);
    k.lineTo(x + w * 0.7, y + h * 0.44); k.lineTo(x + w, y + h * 0.76); k.lineTo(x + w, y + h); k.closePath(); k.fill();
    if (label) { k.fillStyle = 'rgba(255,255,255,0.9)'; k.font = '800 11px sans-serif'; k.fillText(label, x + 8, y + 18); }
  }

  G.IMG_FX_META = [
    ['img_01', '拍立得弹性甩入', 'Polaroid Elastic Throw', '照片带旋转弹性甩落桌面，阴影同步收缩回弹。'],
    ['img_02', '多图证据墙扇形展开', 'Evidence Fan Spread', '3 张照片呈扇形错落展开，适合案例对比与佐证。'],
    ['img_03', '放大镜局部扫读圈注', 'Magnifier Zoom Scan', '红框放大镜扫过画面细节，视线一秒锁死。'],
    ['img_04', '相机快门咔嚓定格', 'Camera Shutter Freeze', '2 帧高光白闪＋取景框定格，赋予照片大片质感。'],
    ['img_05', '电影虚实拉焦入场', 'Cinematic Rack Focus', '画面从焦外虚化丝滑拉清到主体，自带呼吸感。'],
    ['img_06', '2.5D 前后景视差推镜', '2.5D Depth Parallax', '前景与背景错速反向推拉，静态照秒变 3D 空间。'],
    ['img_07', 'Ken Burns 缓慢呼吸推镜', 'Ken Burns Slow Push-In', '纪录片经典缓慢推近（1.0→1.18 倍）聚焦核心。'],
    ['img_08', 'Ken Burns 宏大拉远揭示', 'Ken Burns Grand Pull-Out', '从局部细节缓缓拉出宏大全景。'],
    ['img_09', '全景画卷横向平滑摇镜', 'Horizontal Panorama Pan', '横向匀速平移扫过宽幅古画或城市天际线。'],
    ['img_10', '摩天建筑纵向仰拍移镜', 'Vertical Skyscraper Tilt', '自下而上缓慢仰摇，凸显建筑与雕像雄伟感。'],
    ['img_11', '35mm 电影胶片齿孔滑动', '35mm Film Strip Slide', '带胶片齿孔与帧号的胶卷横向滑动切换。'],
    ['img_12', '复古报纸剪报高亮放大', 'Newspaper Clipping Pop', '仿报纸印刷版面抽出新闻剪报并划荧光高亮。'],
    ['img_13', '高端杂志跨页 3D 翻页', 'Magazine Page Turn', '像翻开精装画册一样丝滑翻页切换配图。'],
    ['img_14', '美纹胶带贴墙弹入', 'Tape-Pinned Collage Drop', '四角贴着半透明胶带的照片轻落纸面。'],
    ['img_15', '中线对开帷幕优雅揭示', 'Center Curtain Reveal', '画面从正中向左右丝滑拉开呈现主体。'],
    ['img_16', '百叶窗光影条纹切换', 'Venetian Blinds Reveal', '多道竖向百叶同步翻转显现照片。'],
    ['img_17', '圆形光圈虹膜聚焦展开', 'Circular Iris Wipe', '老电影经典圆形光圈由中心扩大至全屏。'],
    ['img_18', '毛玻璃悬浮卡片展示', 'Glassmorphism Float Card', '主图居于磨砂玻璃浮卡中微微上下漂浮。'],
    ['img_19', '3D 斜角巡航＋高光扫过', '3D Tilt + Gloss Sweep', '3D 空间微摆并伴随镜面高光斜扫而过。'],
    ['img_20', '双色调杂志滤镜横扫上色', 'Duotone Editorial Sweep', '一道彩光横扫将画面染成高级黑金/蓝橙双色调。'],
    ['img_21', '黑白老照片唤醒彩色绽放', 'B&W to Color Bloom', '黑白历史照由中心圆形向外晕染恢复饱满色彩。'],
    ['img_22', '水墨笔刷云雾晕染显现', 'Ink Wash Edge Reveal', '多团水墨有机晕开显现画面，东方哲学绝配。'],
    ['img_23', '撕纸拼贴锯齿边缘弹入', 'Torn Paper Collage Pop', '白边手撕锯齿轮廓配立体投影弹入。'],
    ['img_24', '复古半调网点印刷显现', 'Halftone Print Reveal', '波普圆点网屏由疏到密铺满成清晰画面。'],
    ['img_25', 'RGB 色差故障闪切入场', 'Glitch Chromatic Split', '红蓝通道错位震动后瞬间精准归位。'],
    ['img_26', 'VHS 复古录像带扫线时间码', 'VHS Retro Tracking', '复古扫线＋绿色 PLAY ▸ 时间码年代感拉满。'],
    ['img_27', '博物馆斜射追光灯扫过', 'Spotlight Beam Sweep', '一道柔和斜射光束缓缓扫过暗调名画。'],
    ['img_28', '电影暗角呼吸脉动聚焦', 'Vignette Breathing Pulse', '四周暗角随情绪节拍轻微收放锁定中心。'],
    ['img_29', '画中画框中重击缩放', 'PIP Punch-In Zoom', '背景暗化，前景清晰边框卡片随鼓点干脆弹大。'],
    ['img_30', '四宫格照片墙飞入聚合', '4-Grid Mosaic Assemble', '四张图从四角飞入严丝合缝拼成照片墙。'],
    ['img_31', '横向画廊轮播滑轨推切', 'Carousel Horizontal Deck', '中间主图清晰放大、左右两张微缩压暗滑切。'],
    ['img_32', '历史档案微缩胶卷滚动', 'Archival Microfilm Scroll', '带刻度尺与编号的档案胶卷竖向滑过。'],
    ['img_33', '一叠照片洗牌抽卡切换', 'Photo Stack Shuffle', '顶层照片潇洒滑出、下层照片弹起接棒。'],
    ['img_34', '画中画无限隧道纵深推进', 'Frame-in-Frame Tunnel', '多层同心画框向纵深持续推进。'],
    ['img_35', '斜切大屏广告牌透视入场', 'Billboard Slant Enter', '大角度透视斜切滑入，视觉张力十足。'],
    ['img_36', '平静水面涟漪倒影动效', 'Water Ripple Reflection', '照片底部延伸出微幅波纹倒影，极美哲学空镜。'],
    ['img_37', '流动晨雾云气前景飘过', 'Drifting Mist Overlay', '半透明云雾在照片前景轻缓横移赋予空气感。'],
    ['img_38', '暖金太阳漏光光斑扫过', 'Sunbeam Light-Leak Wash', '温暖琥珀色光斑掠过画面瞬间点亮情绪。'],
    ['img_39', '铅笔建筑线稿渐变实拍', 'Sketch-to-Photo Morph', '先出现极简线稿，光柱扫过瞬间变高清实拍。'],
    ['img_40', '马赛克像素阶梯还原高清', 'Pixelate to Crisp Focus', '复古像素方块逐级精细化还原高清画面。'],
    ['img_41', '锯齿邮票边框收藏卡片', 'Postage Stamp Frame', '照片镶嵌在复古齿边邮票＋圆形邮戳中弹入。'],
    ['img_42', '美术馆白墙双射灯挂画', 'Gallery Wall Spotlight', '装裱进立体画框挂墙并打上顶部双束柔和射灯。'],
    ['img_43', '摄影接触印相红笔圈选', 'Contact Sheet Red Select', '6 格底片缩略图中红笔瞬间圈出焦点一张。'],
    ['img_44', '俯拍桌面资料纸张滑入', 'Overhead Desk Slide', '仿佛俯拍木桌，多张资料卡片依次滑落排开。'],
    ['img_45', '45° 斜角刀锋硬切入场', 'Diagonal Slash Cut-In', '利落 45° 斜切蒙版刷开下一张配图。'],
    ['img_46', '弹性 Q 弹落地＋阴影呼应', 'Elastic Pop + Soft Shadow', '配图弹跳起落，底部椭圆软阴影同步缩放。'],
    ['img_47', '失重微悬浮呼吸漂浮', 'Zero-Gravity Levitation', '主体卡片在星尘背景中优雅失重上下漂浮。'],
    ['img_48', '电影双重曝光叠影融合', 'Double Exposure Blend', '人物剪影与璀璨星空柔和叠化交融。'],
    ['img_49', '径向速度线甩镜切入', 'Zoom-Blur Whip-In', '放射状速度线高速推入定格，极配强鼓点。'],
    ['img_50', '3D 精装书籍封面立体立起', '3D Book Cover Stand-Up', '读书/哲学必用：平面封面带书脊厚度 3D 立起。'],
  ];

  G.drawIMGUnique = function (k, w, h, t, num) {
    const u = (t % 3.4) / 3.4;
    const p = eIO((Math.sin(t * 1.9) + 1) / 2);
    const hue = (num * 29 + 190) % 360;
    const acc = ['#f5c451', '#38bdf8', '#fb7185', '#34d399', '#c084fc'][num % 5];
    k.fillStyle = '#0d1220'; k.fillRect(0, 0, w, h);

    switch (num) {
      case 1: {
        k.fillStyle = '#efe8dc'; k.fillRect(0, 0, w, h);
        const s = eOut(clamp(u * 2.4));
        k.save(); k.translate(w / 2, h / 2); k.rotate(lerp(0.28, -0.06, s)); k.scale(lerp(0.7, 1, s), lerp(0.7, 1, s));
        k.fillStyle = '#fff'; k.shadowColor = 'rgba(0,0,0,0.3)'; k.shadowBlur = 16; k.fillRect(-76, -54, 152, 112); k.shadowBlur = 0;
        samplePhoto(k, -68, -46, 136, 80, 210, '#f5c451', 'POLAROID'); k.restore(); break;
      }
      case 2: {
        const sp = eIO(clamp(u * 2.2));
        [-1, 1, 0].forEach(sd => {
          k.save(); k.translate(w / 2 + sd * 56 * sp, h / 2 + Math.abs(sd) * 6); k.rotate(sd * 0.22 * sp);
          k.fillStyle = '#fff'; k.fillRect(-44, -52, 88, 104);
          samplePhoto(k, -40, -48, 80, 96, 200 + sd * 55, acc, sd === 0 ? '主证' : ''); k.restore();
        }); break;
      }
      case 3: {
        samplePhoto(k, 14, 12, w - 28, h - 24, 215, '#ffe14d', 'DETAIL');
        const mx = lerp(82, w - 82, p), my = h / 2 + Math.sin(t * 2.4) * 14;
        k.fillStyle = 'rgba(0,0,0,0.45)'; k.fillRect(14, 12, w - 28, h - 24);
        k.save(); k.beginPath(); k.arc(mx, my, 42, 0, TAU); k.clip();
        samplePhoto(k, 14 - (mx - w / 2) * 0.25, 12, w - 28, h - 24, 215, '#ffe14d', ''); k.restore();
        k.strokeStyle = '#ff4d4f'; k.lineWidth = 4; k.beginPath(); k.arc(mx, my, 42, 0, TAU); k.stroke();
        k.beginPath(); k.moveTo(mx + 30, my + 30); k.lineTo(mx + 50, my + 50); k.stroke(); break;
      }
      case 4: {
        samplePhoto(k, 16, 14, w - 32, h - 28, 230, '#f5c451', 'REC · 00:04');
        k.strokeStyle = 'rgba(255,255,255,0.75)'; k.lineWidth = 2.5;
        [[30, 26, 1, 1], [w - 30, 26, -1, 1], [30, h - 26, 1, -1], [w - 30, h - 26, -1, -1]].forEach(([x, y, dx, dy]) => {
          k.beginPath(); k.moveTo(x, y + dy * 18); k.lineTo(x, y); k.lineTo(x + dx * 18, y); k.stroke();
        });
        if (u > 0.68 && u < 0.78) { k.fillStyle = 'rgba(255,255,255,0.88)'; k.fillRect(0, 0, w, h); } break;
      }
      case 5: {
        k.save(); k.filter = `blur(${((1 - p) * 7.5).toFixed(1)}px)`;
        samplePhoto(k, 14, 12, w - 28, h - 24, 200, '#ffe14d', 'RACK FOCUS'); k.restore();
        rr(k, w / 2 - 54, h - 34, 108, 22, 6); k.fillStyle = 'rgba(0,0,0,0.7)'; k.fill();
        k.fillStyle = '#ffe14d'; k.font = '800 11px monospace'; k.textAlign = 'center'; k.fillText(`AF ${Math.round(p * 100)}%`, w / 2, h - 19); k.textAlign = 'left'; break;
      }
      case 6: {
        k.save(); k.translate(w / 2, h / 2); const sc = lerp(1, 1.16, p); k.scale(sc, sc);
        samplePhoto(k, -w / 2, -h / 2, w, h, 220, '#38bdf8', ''); k.restore();
        const fx = lerp(-18, 18, p); rr(k, w / 2 - 64 + fx, h / 2 - 22, 128, 44, 10); k.fillStyle = '#f5c451'; k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 13px sans-serif'; k.textAlign = 'center'; k.fillText('2.5D 前景主体', w / 2 + fx, h / 2 + 5); k.textAlign = 'left'; break;
      }
      case 7: { // Ken Burns Slow Push-In
        k.save(); k.beginPath(); k.rect(16, 12, w - 32, h - 24); k.clip();
        k.translate(w / 2, h / 2); const s = lerp(1.0, 1.28, u); k.scale(s, s);
        samplePhoto(k, -w / 2, -h / 2, w, h, 195, '#f5c451', ''); k.restore();
        k.fillStyle = '#ffe14d'; k.font = '800 11px monospace'; k.fillText(`PUSH-IN ${(1 + u * 0.28).toFixed(2)}×`, 26, h - 20); break;
      }
      case 8: { // Ken Burns Grand Pull-Out
        k.save(); k.beginPath(); k.rect(16, 12, w - 32, h - 24); k.clip();
        k.translate(w / 2, h / 2); const s = lerp(1.32, 1.0, u); k.scale(s, s);
        samplePhoto(k, -w / 2, -h / 2, w, h, 260, '#fb7185', ''); k.restore();
        k.fillStyle = '#fda4af'; k.font = '800 11px monospace'; k.fillText(`PULL-OUT ${(1.32 - u * 0.32).toFixed(2)}×`, 26, h - 20); break;
      }
      case 9: { // Horizontal Panorama Pan
        k.save(); k.beginPath(); k.rect(16, 14, w - 32, h - 28); k.clip();
        const ox = lerp(0, -140, p); samplePhoto(k, 16 + ox, 14, w + 120, h - 28, 35, '#f5c451', 'PANORAMA →'); k.restore(); break;
      }
      case 10: { // Vertical Skyscraper Tilt
        k.save(); k.beginPath(); k.rect(16, 14, w - 32, h - 28); k.clip();
        const oy = lerp(-90, 0, p); samplePhoto(k, 16, 14 + oy, w - 32, h + 70, 210, '#38bdf8', 'TILT ↑'); k.restore(); break;
      }
      case 11: { // 35mm Film Strip
        const off = (u * 180) % 180;
        for (let i = -1; i < 3; i++) samplePhoto(k, i * 180 - off, 24, 168, h - 48, 25 + i * 35, '#f5c451', '35MM #' + (i + 2));
        k.fillStyle = '#181e2c'; k.fillRect(0, 0, w, 20); k.fillRect(0, h - 20, w, 20);
        for (let x = 8; x < w; x += 22) { k.fillStyle = '#0b0d14'; k.fillRect(x, 5, 12, 10); k.fillRect(x, h - 15, 12, 10); } break;
      }
      case 12: { // Newspaper Clipping Pop
        k.fillStyle = '#e7dfd0'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#9e9688'; for (let i = 0; i < 6; i++) k.fillRect(24, 20 + i * 22, w - 48, 8);
        const s = eOut(clamp(u * 2.2));
        k.save(); k.translate(w / 2, h / 2); k.rotate(-0.04); k.scale(lerp(0.85, 1.06, s), lerp(0.85, 1.06, s));
        k.fillStyle = '#fbf7ee'; k.shadowColor = 'rgba(0,0,0,0.28)'; k.shadowBlur = 14; k.fillRect(-130, -34, 260, 68); k.shadowBlur = 0;
        k.fillStyle = '#ffe14d'; k.fillRect(-114, -10, 228 * s, 26);
        k.fillStyle = '#141418'; k.font = '900 17px Songti SC,serif'; k.textAlign = 'center'; k.fillText('重磅头条 · 政策历史拐点', 0, 9);
        k.restore(); k.textAlign = 'left'; break;
      }
      case 13: { // Magazine 3D Page Turn
        k.fillStyle = '#151926'; k.fillRect(0, 0, w, h);
        samplePhoto(k, 28, 16, w / 2 - 28, h - 32, 220, '#38bdf8', 'P.01');
        samplePhoto(k, w / 2, 16, w / 2 - 28, h - 32, 340, '#f5c451', 'P.03');
        const flip = Math.cos(p * Math.PI); // 1 -> -1
        k.save(); k.translate(w / 2, 16);
        const fw = (w / 2 - 28) * Math.abs(flip);
        if (flip >= 0) samplePhoto(k, 0, 0, fw, h - 32, 150, '#2edba8', 'P.02');
        else samplePhoto(k, -fw, 0, fw, h - 32, 30, '#ffe14d', 'P.02');
        k.restore(); break;
      }
      case 14: { // Tape-Pinned Collage Drop
        k.fillStyle = '#e8e0d2'; k.fillRect(0, 0, w, h);
        const dy = lerp(-36, 0, eOut(clamp(u * 2.5)));
        k.save(); k.translate(w / 2, h / 2 + dy); k.rotate(0.05);
        k.fillStyle = '#fff'; k.fillRect(-94, -54, 188, 108);
        samplePhoto(k, -86, -46, 172, 92, 175, '#f5c451', 'COLLAGE');
        k.fillStyle = 'rgba(245,196,81,0.68)';
        k.save(); k.translate(-82, -46); k.rotate(-0.55); k.fillRect(-20, -7, 40, 14); k.restore();
        k.save(); k.translate(82, -46); k.rotate(0.55); k.fillRect(-20, -7, 40, 14); k.restore();
        k.restore(); break;
      }
      case 15: { // Center Curtain Reveal
        samplePhoto(k, 16, 14, w - 32, h - 28, 280, '#f5c451', 'REVEAL');
        const cw = (w / 2 - 16) * (1 - p);
        k.fillStyle = '#0d1220'; k.fillRect(16, 14, cw, h - 28); k.fillRect(w - 16 - cw, 14, cw, h - 28);
        k.fillStyle = '#f5c451'; k.fillRect(16 + cw, 14, 2, h - 28); k.fillRect(w - 18 - cw, 14, 2, h - 28); break;
      }
      case 16: { // Venetian Blinds
        samplePhoto(k, 16, 14, w - 32, h - 28, 190, '#38bdf8', 'BLINDS');
        const slats = 8, sw = (w - 32) / slats;
        k.fillStyle = '#0b0f1b';
        for (let i = 0; i < slats; i++) k.fillRect(16 + i * sw, 14, sw * (1 - p), h - 28); break;
      }
      case 17: { // Circular Iris Wipe
        k.fillStyle = '#080b14'; k.fillRect(0, 0, w, h);
        k.save(); k.beginPath(); k.arc(w / 2, h / 2, p * w * 0.56, 0, TAU); k.clip();
        samplePhoto(k, 16, 14, w - 32, h - 28, 320, '#ffe14d', 'IRIS WIPE'); k.restore();
        k.strokeStyle = 'rgba(255,255,255,0.4)'; k.lineWidth = 2; k.beginPath(); k.arc(w / 2, h / 2, p * w * 0.56, 0, TAU); k.stroke(); break;
      }
      case 18: { // Glassmorphism Float Card
        samplePhoto(k, 0, 0, w, h, 240, '#a78bfa', '');
        k.fillStyle = 'rgba(11,15,28,0.48)'; k.fillRect(0, 0, w, h);
        const fy = Math.sin(t * 2.5) * 7;
        rr(k, w / 2 - 115, h / 2 - 48 + fy, 230, 96, 16);
        k.fillStyle = 'rgba(255,255,255,0.16)'; k.fill(); k.strokeStyle = 'rgba(255,255,255,0.45)'; k.lineWidth = 1.5; k.stroke();
        samplePhoto(k, w / 2 - 103, h / 2 - 38 + fy, 110, 76, 200, '#f5c451', '');
        k.fillStyle = '#fff'; k.font = '800 13px sans-serif'; k.fillText('磨砂浮卡', w / 2 + 18, h / 2 - 4 + fy);
        k.fillStyle = '#cbd5e1'; k.font = '600 11px sans-serif'; k.fillText('Glass UI', w / 2 + 18, h / 2 + 18 + fy); break;
      }
      case 19: { // 3D Tilt + Gloss Sweep
        k.save(); k.translate(w / 2, h / 2); const sk = Math.sin(t * 2) * 0.14;
        k.transform(1 - Math.abs(sk) * 0.4, sk, 0, 1, 0, 0);
        samplePhoto(k, -110, -54, 220, 108, 225, '#38bdf8', '3D GLOSS');
        const gx = lerp(-160, 160, u);
        k.fillStyle = 'rgba(255,255,255,0.28)'; k.beginPath(); k.moveTo(gx, -54); k.lineTo(gx + 34, -54); k.lineTo(gx - 6, 54); k.lineTo(gx - 40, 54); k.closePath(); k.fill();
        k.restore(); break;
      }
      case 20: { // Duotone Editorial Sweep
        samplePhoto(k, 16, 14, w - 32, h - 28, 215, '#94a3b8', '');
        const wx = lerp(16, w - 16, p);
        k.save(); k.beginPath(); k.rect(16, 14, wx - 16, h - 28); k.clip();
        samplePhoto(k, 16, 14, w - 32, h - 28, 35, '#ffe14d', 'DUOTONE'); k.restore();
        k.fillStyle = '#ffe14d'; k.fillRect(wx - 2, 14, 4, h - 28); break;
      }
      case 21: { // B&W to Color Bloom
        k.save(); k.filter = 'grayscale(100%)'; samplePhoto(k, 16, 14, w - 32, h - 28, 15, '#f5c451', 'B&W'); k.restore();
        k.save(); k.beginPath(); k.arc(w / 2, h / 2, p * 220, 0, TAU); k.clip();
        samplePhoto(k, 16, 14, w - 32, h - 28, 15, '#f5c451', 'COLOR'); k.restore(); break;
      }
      case 22: { // Ink Wash Cloud Reveal
        k.fillStyle = '#f2ede3'; k.fillRect(0, 0, w, h);
        k.save(); k.beginPath();
        for (let i = 0; i < 6; i++) k.arc(70 + i * 56, h / 2 + Math.sin(i * 1.9) * 24, p * 74, 0, TAU);
        k.clip(); samplePhoto(k, 16, 14, w - 32, h - 28, 195, '#d4af37', '水墨晕染'); k.restore(); break;
      }
      case 23: { // Torn Paper Collage Pop
        k.fillStyle = '#181e2c'; k.fillRect(0, 0, w, h);
        const s = eOut(clamp(u * 2.4));
        k.save(); k.translate(w / 2, h / 2); k.scale(lerp(0.8, 1, s), lerp(0.8, 1, s));
        k.fillStyle = '#f8f5ef'; k.beginPath(); k.moveTo(-116, -54);
        for (let x = -116; x <= 116; x += 12) k.lineTo(x, -54 + (x % 24 ? 5 : -3));
        k.lineTo(116, 54);
        for (let x = 116; x >= -116; x -= 12) k.lineTo(x, 54 + (x % 24 ? -5 : 3));
        k.closePath(); k.fill(); samplePhoto(k, -106, -44, 212, 88, 25, '#ffe14d', 'TORN EDGE'); k.restore(); break;
      }
      case 24: { // Halftone Print Reveal
        k.fillStyle = '#f4efe6'; k.fillRect(0, 0, w, h);
        for (let x = 22; x < w - 18; x += 16) for (let y = 18; y < h - 14; y += 16) {
          const r = clamp(p * 8.5 - ((x + y) / 480) * 3, 1, 7.5);
          k.fillStyle = (x + y) % 32 === 0 ? '#e53935' : '#1e293b';
          k.beginPath(); k.arc(x, y, r, 0, TAU); k.fill();
        } break;
      }
      case 25: { // RGB Glitch Chromatic Split
        const j = Math.sin(t * 20) > 0.55 ? 10 : 1;
        k.globalAlpha = 0.7; samplePhoto(k, 16 - j, 14, w - 32, h - 28, 355, '#ff2a6d', '');
        samplePhoto(k, 16 + j, 14, w - 32, h - 28, 185, '#05d9e8', '');
        k.globalAlpha = 0.85; samplePhoto(k, 16, 14, w - 32, h - 28, 225, '#ffe14d', 'RGB GLITCH'); k.globalAlpha = 1; break;
      }
      case 26: { // VHS Retro Tracking
        samplePhoto(k, 14, 12, w - 28, h - 24, 270, '#f5c451', '');
        k.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = 12; y < h - 12; y += 4) k.fillRect(14, y, w - 28, 1.5);
        k.fillStyle = 'rgba(255,255,255,0.22)'; k.fillRect(14, (u * h) % h, w - 28, 8);
        k.fillStyle = '#4ade80'; k.font = '800 13px Menlo,monospace'; k.fillText('PLAY ▸  1998-11-26', 26, 34); break;
      }
      case 27: { // Spotlight Beam Sweep
        samplePhoto(k, 16, 14, w - 32, h - 28, 42, '#f5c451', 'GALLERY');
        k.fillStyle = 'rgba(0,0,0,0.62)'; k.fillRect(16, 14, w - 32, h - 28);
        const bx = lerp(40, w - 40, p);
        k.fillStyle = 'rgba(255,236,160,0.34)';
        k.beginPath(); k.moveTo(bx - 16, 14); k.lineTo(bx + 16, 14); k.lineTo(bx + 76, h - 14); k.lineTo(bx - 76, h - 14); k.closePath(); k.fill(); break;
      }
      case 28: { // Vignette Breathing Pulse
        samplePhoto(k, 16, 14, w - 32, h - 28, 200, '#f5c451', 'VIGNETTE');
        const vg = k.createRadialGradient(w / 2, h / 2, lerp(28, 65, p), w / 2, h / 2, w * 0.56);
        vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.88)');
        k.fillStyle = vg; k.fillRect(16, 14, w - 32, h - 28); break;
      }
      case 29: { // PIP Punch-In Zoom
        samplePhoto(k, 14, 12, w - 28, h - 24, 215, '#4c8dff', '');
        k.fillStyle = 'rgba(8,12,24,0.65)'; k.fillRect(14, 12, w - 28, h - 24);
        const sc = 0.85 + Math.pow(Math.sin(u * Math.PI), 2) * 0.24;
        k.save(); k.translate(w / 2, h / 2); k.scale(sc, sc);
        k.fillStyle = '#fff'; k.fillRect(-84, -48, 168, 96);
        samplePhoto(k, -78, -42, 156, 84, 38, '#ffe14d', 'PUNCH-IN'); k.restore(); break;
      }
      case 30: { // 4-Grid Mosaic Assemble
        const gap = lerp(26, 4, p), cw = (w - 44 - gap) / 2, ch = (h - 32 - gap) / 2;
        for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++)
          samplePhoto(k, 22 + c * (cw + gap), 16 + r * (ch + gap), cw, ch, 180 + (r * 2 + c) * 45, acc, ''); break;
      }
      case 31: { // Carousel Horizontal Deck
        const shift = Math.sin(t * 2) * 32;
        samplePhoto(k, 22 + shift, 38, 100, 94, 190, '#38bdf8', '');
        samplePhoto(k, w - 122 + shift, 38, 100, 94, 300, '#c084fc', '');
        k.fillStyle = 'rgba(11,13,20,0.45)'; k.fillRect(0, 0, w, h);
        k.strokeStyle = '#f5c451'; k.lineWidth = 3;
        samplePhoto(k, w / 2 - 86 + shift * 0.4, 20, 172, 130, 35, '#ffe14d', 'ACTIVE');
        k.strokeRect(w / 2 - 86 + shift * 0.4, 20, 172, 130); break;
      }
      case 32: { // Archival Microfilm Scroll
        k.fillStyle = '#141311'; k.fillRect(0, 0, w, h);
        const oy = (u * 130) % 130;
        for (let i = -1; i < 3; i++) {
          const y = i * 130 - oy;
          samplePhoto(k, 74, y, w - 148, 114, 42, '#d4af37', `ARCHIVE #0${i + 2}`);
        }
        k.fillStyle = '#d4af37'; k.font = '700 10px monospace';
        for (let y = 16; y < h; y += 20) k.fillText(`-${y}`, 18, y); break;
      }
      case 33: { // Photo Stack Shuffle
        samplePhoto(k, w / 2 - 76, 26, 152, 118, 160, '#2edba8', 'NEXT');
        const sx = u > 0.45 ? lerp(0, 220, eOut((u - 0.45) * 2)) : 0;
        k.save(); k.translate(sx, 0); k.rotate(sx * 0.002);
        k.fillStyle = '#fff'; k.fillRect(w / 2 - 82, 20, 164, 130);
        samplePhoto(k, w / 2 - 76, 26, 152, 118, 220, '#f5c451', 'TOP'); k.restore(); break;
      }
      case 34: { // Frame-in-Frame Tunnel
        for (let i = 0; i < 4; i++) {
          const sc = ((u + i * 0.25) % 1);
          const fw = w * sc, fh = h * sc;
          k.strokeStyle = i % 2 ? '#f5c451' : '#38bdf8'; k.lineWidth = 3;
          k.strokeRect((w - fw) / 2, (h - fh) / 2, fw, fh);
        }
        samplePhoto(k, w / 2 - 48, h / 2 - 30, 96, 60, 240, '#ffe14d', 'DEPTH'); break;
      }
      case 35: { // Billboard Slant Enter
        const ox = lerp(-260, 0, eOut(clamp(u * 2.2)));
        k.save(); k.translate(w / 2 + ox, h / 2); k.transform(1, -0.18, 0.14, 1, 0, 0);
        samplePhoto(k, -110, -48, 220, 96, 205, '#f5c451', 'BILLBOARD'); k.restore(); break;
      }
      case 36: { // Water Ripple Reflection
        samplePhoto(k, 16, 12, w - 32, h * 0.56, 205, '#f5c451', 'HORIZON');
        k.save(); k.beginPath(); k.rect(16, 12 + h * 0.56, w - 32, h * 0.34); k.clip();
        k.globalAlpha = 0.55;
        for (let i = 0; i < 12; i++) {
          const y = 12 + h * 0.56 + i * 5;
          k.fillStyle = i % 2 ? 'hsl(205,46%,26%)' : 'hsl(42,75%,45%)';
          k.fillRect(16 + Math.sin(t * 4 + i) * 8, y, w - 32, 4);
        }
        k.restore(); k.globalAlpha = 1; break;
      }
      case 37: { // Drifting Mist Overlay
        samplePhoto(k, 16, 12, w - 32, h - 24, 195, '#ffe14d', 'MIST');
        for (let i = 0; i < 4; i++) {
          const cx = ((u * 220 + i * 110) % (w + 120)) - 60;
          const g = k.createRadialGradient(cx, h * 0.65, 8, cx, h * 0.65, 88);
          g.addColorStop(0, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          k.fillStyle = g; k.fillRect(16, 12, w - 32, h - 24);
        } break;
      }
      case 38: { // Sunbeam Light-Leak Wash
        samplePhoto(k, 16, 12, w - 32, h - 24, 220, '#38bdf8', 'LIGHT LEAK');
        const lx = lerp(-60, w + 60, p);
        const g = k.createRadialGradient(lx, h * 0.3, 10, lx, h * 0.3, 160);
        g.addColorStop(0, 'rgba(255,190,70,0.82)'); g.addColorStop(0.5, 'rgba(255,110,50,0.32)'); g.addColorStop(1, 'rgba(255,110,50,0)');
        k.fillStyle = g; k.fillRect(16, 12, w - 32, h - 24); break;
      }
      case 39: { // Sketch-to-Photo Morph
        k.fillStyle = '#f5f1e8'; k.fillRect(16, 12, w - 32, h - 24);
        k.strokeStyle = '#334155'; k.lineWidth = 2;
        k.beginPath(); k.moveTo(16, h - 12); k.lineTo(100, 86); k.lineTo(185, 118); k.lineTo(295, 62); k.lineTo(w - 16, 120); k.stroke();
        k.beginPath(); k.arc(w * 0.72, 54, 18, 0, TAU); k.stroke();
        const wx = lerp(16, w - 16, p);
        k.save(); k.beginPath(); k.rect(16, 12, wx - 16, h - 24); k.clip();
        samplePhoto(k, 16, 12, w - 32, h - 24, 210, '#f5c451', 'REAL PHOTO'); k.restore();
        k.fillStyle = '#4c8dff'; k.fillRect(wx - 2, 12, 4, h - 24); break;
      }
      case 40: { // Pixelate to Crisp Focus
        const st = Math.floor(u * 4); const bs = [26, 14, 7, 0][st];
        if (bs > 0) {
          for (let x = 16; x < w - 16; x += bs) for (let y = 12; y < h - 12; y += bs) {
            k.fillStyle = `hsl(${210 + (x / w) * 40},50%,${22 + (y / h) * 32}%)`; k.fillRect(x, y, bs - 1, bs - 1);
          }
        } else samplePhoto(k, 16, 12, w - 32, h - 24, 215, '#ffe14d', 'HD SHARP'); break;
      }
      case 41: { // Postage Stamp Frame
        k.fillStyle = '#1a2030'; k.fillRect(0, 0, w, h);
        const s = eOut(clamp(u * 2.2));
        k.save(); k.translate(w / 2, h / 2); k.rotate(-0.04); k.scale(lerp(0.85, 1, s), lerp(0.85, 1, s));
        k.fillStyle = '#f8f4ea'; k.fillRect(-104, -58, 208, 116);
        for (let x = -98; x <= 98; x += 14) { k.fillStyle = '#1a2030'; k.beginPath(); k.arc(x, -58, 4, 0, TAU); k.arc(x, 58, 4, 0, TAU); k.fill(); }
        samplePhoto(k, -92, -46, 184, 92, 18, '#f5c451', 'POST');
        k.strokeStyle = 'rgba(229,57,53,0.75)'; k.lineWidth = 2; k.beginPath(); k.arc(62, -16, 20, 0, TAU); k.stroke();
        k.restore(); break;
      }
      case 42: { // Gallery Wall Spotlight
        k.fillStyle = '#e7e2d8'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#1f2937'; k.fillRect(w / 2 - 92, 26, 184, 118);
        k.fillStyle = '#fff'; k.fillRect(w / 2 - 84, 34, 168, 102);
        samplePhoto(k, w / 2 - 74, 44, 148, 82, 225, '#f5c451', 'MUSEUM');
        const glow = 0.22 + p * 0.25;
        k.fillStyle = `rgba(255,244,195,${glow})`;
        k.beginPath(); k.moveTo(w / 2 - 40, 0); k.lineTo(w / 2 + 40, 0); k.lineTo(w / 2 + 120, h); k.lineTo(w / 2 - 120, h); k.closePath(); k.fill(); break;
      }
      case 43: { // Contact Sheet Red Select
        k.fillStyle = '#0c0f18'; k.fillRect(0, 0, w, h);
        const pick = Math.floor(u * 6) % 6;
        for (let i = 0; i < 6; i++) {
          const r = Math.floor(i / 3), c = i % 3, x = 26 + c * 124, y = 16 + r * 72;
          samplePhoto(k, x, y, 112, 62, 180 + i * 30, acc, `#0${i + 1}`);
          if (i === pick) { k.strokeStyle = '#ff3b3b'; k.lineWidth = 3.5; k.strokeRect(x - 3, y - 3, 118, 68); }
        } break;
      }
      case 44: { // Overhead Desk Slide
        k.fillStyle = '#3b2b20'; k.fillRect(0, 0, w, h);
        for (let i = 0; i < 3; i++) {
          const sp = eOut(clamp((u - i * 0.2) * 3));
          k.save(); k.translate(lerp(-90, 96 + i * 112, sp), h / 2 + (i - 1) * 8); k.rotate((i - 1) * 0.08);
          k.fillStyle = '#fff'; k.fillRect(-48, -52, 96, 104);
          samplePhoto(k, -43, -47, 86, 84, 195 + i * 40, acc, ''); k.restore();
        } break;
      }
      case 45: { // Diagonal Slash Cut-In
        samplePhoto(k, 16, 12, w - 32, h - 24, 210, '#38bdf8', 'SCENE A');
        k.save(); k.beginPath(); const dx = lerp(-w, w, p);
        k.moveTo(dx, 12); k.lineTo(w - 16, 12); k.lineTo(w - 16, h - 12); k.lineTo(dx - 80, h - 12); k.closePath(); k.clip();
        samplePhoto(k, 16, 12, w - 32, h - 24, 20, '#ffe14d', 'SCENE B'); k.restore(); break;
      }
      case 46: { // Elastic Pop + Soft Shadow
        k.fillStyle = '#f3eee4'; k.fillRect(0, 0, w, h);
        const hop = Math.abs(Math.sin(t * 3.2));
        k.fillStyle = 'rgba(0,0,0,0.24)'; k.beginPath(); k.ellipse(w / 2, h - 20, 72 * (1 - hop * 0.35), 9, 0, 0, TAU); k.fill();
        rr(k, w / 2 - 74, 26 + (1 - hop) * 24, 148, 92, 12); k.fillStyle = '#fff'; k.fill();
        samplePhoto(k, w / 2 - 68, 32 + (1 - hop) * 24, 136, 80, 155, '#ffe14d', 'ELASTIC'); break;
      }
      case 47: { // Zero-Gravity Levitation
        k.fillStyle = '#090e1d'; k.fillRect(0, 0, w, h);
        for (let i = 0; i < 16; i++) { k.fillStyle = 'rgba(255,255,255,0.45)'; k.fillRect((i * 73) % w, (i * 41) % h, 2, 2); }
        const fy = Math.sin(t * 2.2) * 12;
        k.save(); k.translate(w / 2, h / 2 + fy); k.rotate(Math.sin(t * 1.6) * 0.05);
        samplePhoto(k, -88, -46, 176, 92, 260, '#f5c451', 'FLOAT'); k.restore(); break;
      }
      case 48: { // Double Exposure Blend
        samplePhoto(k, 16, 12, w - 32, h - 24, 235, '#f5c451', '');
        k.save(); k.globalAlpha = 0.45 + p * 0.35;
        k.fillStyle = '#0b0d14'; k.beginPath(); k.arc(w / 2, 62, 34, 0, TAU); k.fill();
        rr(k, w / 2 - 52, 92, 104, 66, 26); k.fill();
        k.globalCompositeOperation = 'screen';
        for (let i = 0; i < 24; i++) { k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(w / 2 - 42 + (i * 19) % 86, 36 + (i * 23) % 108, 2.2, 0, TAU); k.fill(); }
        k.restore(); break;
      }
      case 49: { // Zoom-Blur Whip-In
        samplePhoto(k, 16, 12, w - 32, h - 24, 345, '#ffe14d', 'WHIP IN');
        k.strokeStyle = `rgba(255,255,255,${(1 - p) * 0.7})`; k.lineWidth = 2;
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * TAU;
          k.beginPath(); k.moveTo(w / 2 + Math.cos(a) * 40, h / 2 + Math.sin(a) * 28);
          k.lineTo(w / 2 + Math.cos(a) * 210, h / 2 + Math.sin(a) * 120); k.stroke();
        } break;
      }
      case 50: { // 3D Book Cover Stand-Up
        k.fillStyle = '#121827'; k.fillRect(0, 0, w, h);
        const rot = lerp(0.5, 0.14, p);
        k.save(); k.translate(w / 2, h / 2);
        k.fillStyle = '#b45309'; k.fillRect(-66, -58, 18, 116); // spine
        k.transform(1 - rot * 0.5, -rot * 0.3, 0, 1, 0, 0);
        k.fillStyle = '#f5c451'; k.fillRect(-48, -58, 108, 116);
        k.fillStyle = '#0b0d14'; k.font = '900 15px Songti SC,serif'; k.fillText('沉思录', -22, -8);
        k.font = '700 10px sans-serif'; k.fillText('CLASSIC EDITION', -38, 18); k.restore(); break;
      }
    }
  };
})(window);
