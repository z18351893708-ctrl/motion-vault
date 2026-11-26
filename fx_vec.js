/* Motion Vault V4 · 50 100%-Unique Vector & General Explainer Live Canvas Renderers (vec_01 .. vec_50) */
(function (G) {
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
  const eIO = t => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  function rr(k, x, y, w, h, r = 8) { k.beginPath(); k.roundRect(x, y, w, h, r); }
  function grid(k, w, h, bg = '#0c1222') {
    k.fillStyle = bg; k.fillRect(0, 0, w, h);
    k.strokeStyle = 'rgba(255,255,255,0.045)'; k.lineWidth = 1;
    for (let x = 0; x < w; x += 26) { k.beginPath(); k.moveTo(x, 0); k.lineTo(x, h); k.stroke(); }
    for (let y = 0; y < h; y += 26) { k.beginPath(); k.moveTo(0, y); k.lineTo(w, y); k.stroke(); }
  }

  G.VEC_FX_META = [
    ['vec_01', '手绘红圈动态画圆', 'Hand-Drawn Red Circle', '真实笔触感红圈沿路径流畅圈出核心词与数字。'],
    ['vec_02', '荧光笔笔触划线', 'Highlighter Sweep', '半透明荧光黄笔触顺着重音语速横向划过金句。'],
    ['vec_03', '砰然盖章 ＋ 3 帧震屏', 'Impact Stamp + Shake', '「核心必看」印章砸下并触发微震屏。'],
    ['vec_04', '物理摇摆双向天平', 'Physics Balance Scale', '物理摇摆天平直观对比正反两面与利弊权衡。'],
    ['vec_05', '发光霓虹折线图', 'Glowing Neon Line Chart', '深暗背景绘出发光金黄折线与脉冲拐点红点。'],
    ['vec_06', '巨额数字滚轮飙升', 'Rolling Giant Counter', '核心倍率与量化数据按缓出曲线高速飙升定格。'],
    ['vec_07', '12fps 纸纹定格呼吸质感', '12fps Tactile Paper Grain', '电影 12fps 纸纹微跳动，摆脱死板 PPT 感。'],
    ['vec_08', '3D 透视悬浮翻牌卡片', '3D Perspective Flip Card', '正面「旧思维」3D 翻转揭示背面「新解法」。'],
    ['vec_09', '手绘波浪下划线强调', 'Hand-Drawn Squiggle Line', '灵动手绘红色波浪线在关键词下方流畅绘出。'],
    ['vec_10', '手绘曲线箭头精准指向', 'Curved Sketch Arrow', '带笔锋弯箭头甩向焦点圆点，讲解图解必备。'],
    ['vec_11', '双中括号高亮引用框', 'Double Bracket Callout', '金色粗中括号向两侧撑开托住核心金句。'],
    ['vec_12', '哲学金句大引号卡片', 'Philosophy Quote Reveal', '超大红引号浮现＋衬线名言缓显，哲学口播绝配。'],
    ['vec_13', '苏格拉底反问问答分屏', 'Socratic Q&A Dialectics', '上方「追问 ?」下方「洞察 !」交替亮起。'],
    ['vec_14', '冰山模型 10% vs 90%', 'Iceberg Depth Model', '水面 10% 表象与水下 90% 底层规律立体透视。'],
    ['vec_15', '金字塔层级逐阶筑起', 'Pyramid Hierarchy Build', '需求/认知金字塔自底向上逐层亮起。'],
    ['vec_16', '韦恩图双圆交集亮起', 'Venn Diagram Overlap', '两圆靠拢重合，交集区域瞬间点亮标出甜蜜点。'],
    ['vec_17', '同心圆影响力涟漪扩散', 'Concentric Ripple Rings', '自我→团队→时代三层影响力光环层层外扩。'],
    ['vec_18', '复利增长飞轮加速旋转', 'Compounding Flywheel', '环形飞轮加速旋转并发光，讲透复利与正反馈。'],
    ['vec_19', 'S 型成长拐点曲线绘制', 'S-Curve Inflection', '前期蓄力→突破拐点后陡峭起飞曲线。'],
    ['vec_20', '多米诺骨牌连锁推倒', 'Domino Chain Reaction', '矢量骨牌依次倾倒传递连锁反应。'],
    ['vec_21', '市场/人生周期钟摆晃动', 'Cycle Pendulum Swing', '金属钟摆在「乐观」与「悲观」两极物理摆动。'],
    ['vec_22', '三层转化漏斗粒子筛选', 'Conversion Funnel Drop', '光点涌入漏斗经三层过滤沉淀出核心转化率。'],
    ['vec_23', '2×2 战略四象限坐标定位', '2x2 Matrix Quadrant', '十字象限展开，右上角高价值区脉冲点亮。'],
    ['vec_24', '历史里程碑横向时间轴', 'Milestone Timeline Scroll', '横向节点逐一亮起并弹出关键年份标签。'],
    ['vec_25', '环形秒表倒计时扫圈', 'Circular Countdown Ring', '霓虹圆环随倒计时平滑收缩营造紧迫节奏。'],
    ['vec_26', '多段里程碑进度条填充', 'Milestone Progress Bar', '光条依次冲过 25%→60%→100% 关卡。'],
    ['vec_27', '动态柱状排行追赶赛跑', 'Animated Bar Race', '三条数据柱彼此追赶反超并实时刷新数值。'],
    ['vec_28', '圆环占比饼图平滑扫绘', 'Donut Share Sweep', '三色环状扇区依次扫圆展开并弹出中心占比。'],
    ['vec_29', '五维能力雷达多边形展开', '5-Axis Radar Polygon', '五维蛛网中发光多边形由中心弹性张开。'],
    ['vec_30', '仪表盘指针飙升爆表', 'Speedometer Gauge Surge', '半圆仪表指针从绿区一路猛冲进红金高能区。'],
    ['vec_31', '瀑布拆解柱状增减图', 'Waterfall Bridge Chart', '绿色增量柱叠加、红色减项回落的财经瀑布图。'],
    ['vec_32', '股市 K 线阳柱连涨拉升', 'Candlestick K-Line Surge', '红绿 K 线依次跃出并配均线向上突破。'],
    ['vec_33', '多空双向能量拔河条', 'Tug-of-War Battle Bar', '左右两股能量动态博弈对抗。'],
    ['vec_34', '认知枷锁解锁绽放图标', 'Mind Lock-to-Unlock', '挂锁咔嗒弹开并迸发金色射线象征破局。'],
    ['vec_35', '顿悟灯泡电流火花迸发', 'Eureka Lightbulb Burst', '极简灯泡点亮并向四周射出 8 道手绘光芒。'],
    ['vec_36', '双人辩论对话气泡交替', 'Debate Speech Bubbles', '左右观点气泡弹性对撞弹出，自问自答神器。'],
    ['vec_37', '电视台底部快讯滚动字幕条', 'Breaking News Ticker', '新闻快讯带横向无缝滚动提升权威资讯感。'],
    ['vec_38', '电影感章节大字全屏斜擦', 'Chapter Full-Bleed Wipe', '「01 · 底层逻辑」伴随金线滑轨干脆出场。'],
    ['vec_39', '重音大字节奏砸屏定格', 'Kinetic Word Slam', '核心四字金句随重鼓点砸落定格。'],
    ['vec_40', '机场翻页牌机械切换字幕', 'Split-Flap Board Text', '复古机械翻牌咔哒翻转出关键词字母。'],
    ['vec_41', '机密黑条擦除解密显现', 'Declassify Redact Reveal', '遮住真相的黑色保密条被光刷瞬间擦掉。'],
    ['vec_42', '对勾 ✓ 与红叉 ✗ 判决对撞', 'Verdict Check vs Cross', '左红叉右绿勾清晰宣判对错干货。'],
    ['vec_43', '五星推荐评分依次弹亮', '5-Star Rating Pop', '五颗立体金星按节拍依次弹大点亮。'],
    ['vec_44', '高频关键词标签云弹入', 'Keyword Tag Cloud Bounce', '多枚彩色圆角标签错落弹入排布。'],
    ['vec_45', '地图坐标定位脉冲图钉', 'Map Location Pulse Pin', '经纬网格上定位针落下激起雷达波纹。'],
    ['vec_46', '黄金比例斐波那契螺旋', 'Golden Ratio Spiral Draw', '数学网格中优雅绘出黄金螺旋曲线。'],
    ['vec_47', '哲学迷宫最优路径寻路', 'Labyrinth Path Trace', '迷宫中金色光点不断延伸点亮唯一出口路径。'],
    ['vec_48', '二元对立镜像轴对称展开', 'Duality Mirror Axis', '中轴线亮起，左右镜像几何同步对称展开。'],
    ['vec_49', '知识星图连点成线星座', 'Constellation Connect', '孤立星点逐一亮起连线成知识网络。'],
    ['vec_50', '极简呼吸等距几何网格底', 'Subtle Isometric Grid', '高质感等距菱形网格随光波轻柔起伏。'],
  ];

  G.drawVECUnique = function (k, w, h, t, num) {
    const u = (t % 3.2) / 3.2;
    const p = eOut(clamp(u * 1.9));
    switch (num) {
      case 1: {
        k.fillStyle = '#f4efe6'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#141418'; k.font = '900 28px sans-serif'; k.textAlign = 'center'; k.fillText('关键结论', w / 2, h / 2 + 10);
        k.strokeStyle = '#e53935'; k.lineWidth = 5; k.lineCap = 'round';
        k.beginPath(); k.ellipse(w / 2, h / 2, 86, 32, -0.05, 0, TAU * p); k.stroke(); k.textAlign = 'left'; break;
      }
      case 2: {
        k.fillStyle = '#f4efe6'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#ffe14d'; rr(k, w / 2 - 108, h / 2 - 18, 216 * p, 36, 6); k.fill();
        k.fillStyle = '#141418'; k.font = '900 20px sans-serif'; k.textAlign = 'center'; k.fillText('把目标往上提一层', w / 2, h / 2 + 7); k.textAlign = 'left'; break;
      }
      case 3: {
        k.fillStyle = '#171017'; k.fillRect(0, 0, w, h);
        const sc = u < 0.22 ? lerp(2.5, 0.95, eOut(u / 0.22)) : 1;
        const sh = (u > 0.2 && u < 0.32) ? Math.sin(t * 70) * 4 : 0;
        k.save(); k.translate(w / 2 + sh, h / 2 - sh * 0.6); k.rotate(-0.14); k.scale(sc, sc);
        rr(k, -76, -26, 152, 52, 8); k.strokeStyle = '#ff4d4f'; k.lineWidth = 4; k.stroke();
        k.fillStyle = '#ff4d4f'; k.font = '900 25px sans-serif'; k.textAlign = 'center'; k.fillText('核心必看', 0, 9); k.restore(); k.textAlign = 'left'; break;
      }
      case 4: {
        grid(k, w, h, '#101524');
        k.save(); k.translate(w / 2, h / 2); k.rotate(Math.sin(t * 2.2) * 0.2);
        k.fillStyle = '#f5c451'; rr(k, -95, -4, 190, 8, 4); k.fill();
        rr(k, -95, -34, 48, 24, 6); k.fillStyle = '#2edba8'; k.fill();
        rr(k, 47, -34, 48, 24, 6); k.fillStyle = '#ff5459'; k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 12px sans-serif'; k.textAlign = 'center'; k.fillText('收益', -71, -18);
        k.fillStyle = '#fff'; k.fillText('代价', 71, -18); k.restore();
        k.fillStyle = 'rgba(255,255,255,0.45)'; k.beginPath(); k.moveTo(w / 2, h / 2 + 4); k.lineTo(w / 2 - 16, h / 2 + 34); k.lineTo(w / 2 + 16, h / 2 + 34); k.closePath(); k.fill(); k.textAlign = 'left'; break;
      }
      case 5: {
        grid(k, w, h, '#091124');
        const pts = [[28, h - 26], [w * 0.32, h * 0.65], [w * 0.58, h * 0.28], [w - 30, h * 0.56]];
        k.strokeStyle = '#ffd646'; k.lineWidth = 4.5; k.shadowColor = '#ffd646'; k.shadowBlur = 10;
        k.beginPath(); k.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) { const sp = clamp(p * 3 - (i - 1)); if (sp > 0) k.lineTo(lerp(pts[i - 1][0], pts[i][0], sp), lerp(pts[i - 1][1], pts[i][1], sp)); }
        k.stroke(); k.shadowBlur = 0;
        if (p > 0.65) { k.fillStyle = '#ff3b3b'; k.beginPath(); k.arc(pts[2][0], pts[2][1], 7, 0, TAU); k.fill(); } break;
      }
      case 6: {
        grid(k, w, h, '#0b1224');
        k.fillStyle = '#ffe14d'; k.font = '900 46px sans-serif'; k.textAlign = 'center'; k.fillText('+' + Math.round(40 + 260 * p) + '%', w / 2, h / 2 + 16); k.textAlign = 'left'; break;
      }
      case 7: {
        k.fillStyle = '#ece5d8'; k.fillRect(0, 0, w, h);
        const jx = (Math.floor(t * 12) % 3 - 1) * 1.8, jy = (Math.floor(t * 12 + 1) % 3 - 1) * 1.2;
        k.fillStyle = 'rgba(0,0,0,0.12)';
        for (let x = 8; x < w; x += 14) for (let y = 8; y < h; y += 14) k.fillRect(x + jx, y + jy, 1.5, 1.5);
        rr(k, w / 2 - 104 + jx, h / 2 - 24 + jy, 208, 48, 8); k.fillStyle = '#141418'; k.fill();
        k.fillStyle = '#ffe14d'; k.font = '900 15px sans-serif'; k.textAlign = 'center'; k.fillText('12fps 手绘纸纹定格', w / 2 + jx, h / 2 + 5 + jy); k.textAlign = 'left'; break;
      }
      case 8: {
        grid(k, w, h, '#101626');
        const c = Math.cos(u * TAU);
        k.save(); k.translate(w / 2, h / 2); k.scale(Math.abs(c), 1);
        rr(k, -82, -38, 164, 76, 12); k.fillStyle = c >= 0 ? '#1e2c4d' : '#f5c451'; k.fill();
        k.strokeStyle = c >= 0 ? '#4c8dff' : '#fff'; k.lineWidth = 2; k.stroke();
        k.fillStyle = c >= 0 ? '#fff' : '#0b0d14'; k.font = '900 17px sans-serif'; k.textAlign = 'center';
        k.fillText(c >= 0 ? '旧思维' : '新解法', 0, 6); k.restore(); k.textAlign = 'left'; break;
      }
      case 9: { // Hand-drawn squiggle underline
        k.fillStyle = '#f5f1e8'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#141418'; k.font = '900 24px sans-serif'; k.textAlign = 'center'; k.fillText('第一性原理', w / 2, h / 2);
        k.strokeStyle = '#e53935'; k.lineWidth = 4; k.lineCap = 'round'; k.beginPath();
        const maxX = lerp(w / 2 - 78, w / 2 + 78, p);
        for (let x = w / 2 - 78; x <= maxX; x += 6) {
          const y = h / 2 + 16 + Math.sin(x * 0.25) * 4;
          x === w / 2 - 78 ? k.moveTo(x, y) : k.lineTo(x, y);
        } k.stroke(); k.textAlign = 'left'; break;
      }
      case 10: { // Curved Sketch Arrow
        grid(k, w, h, '#0e1526');
        k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(w - 78, h / 2, 16, 0, TAU); k.fill();
        k.strokeStyle = '#ff5459'; k.lineWidth = 4.5; k.lineCap = 'round';
        k.beginPath(); k.moveTo(58, h - 34);
        k.quadraticCurveTo(w * 0.45, 22, lerp(58, w - 102, p), lerp(h - 34, h / 2, p)); k.stroke();
        if (p > 0.85) { k.beginPath(); k.moveTo(w - 116, h / 2 - 12); k.lineTo(w - 100, h / 2); k.lineTo(w - 118, h / 2 + 12); k.stroke(); } break;
      }
      case 11: { // Double Bracket Callout
        grid(k, w, h, '#0b1020');
        const dx = lerp(20, 126, p);
        k.strokeStyle = '#f5c451'; k.lineWidth = 5;
        k.beginPath(); k.moveTo(w / 2 - dx + 18, 40); k.lineTo(w / 2 - dx, 40); k.lineTo(w / 2 - dx, h - 40); k.lineTo(w / 2 - dx + 18, h - 40); k.stroke();
        k.beginPath(); k.moveTo(w / 2 + dx - 18, 40); k.lineTo(w / 2 + dx, 40); k.lineTo(w / 2 + dx, h - 40); k.lineTo(w / 2 + dx - 18, h - 40); k.stroke();
        k.fillStyle = '#fff'; k.globalAlpha = p; k.font = '900 19px sans-serif'; k.textAlign = 'center'; k.fillText('核心结论高亮框', w / 2, h / 2 + 7); k.globalAlpha = 1; k.textAlign = 'left'; break;
      }
      case 12: { // Philosophy Quote Card
        k.fillStyle = '#f4efe6'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#e53935'; k.font = '900 58px Georgia,serif'; k.fillText('“', 22, 62);
        k.fillStyle = '#141418'; k.font = '800 17px Songti SC,serif'; k.textAlign = 'center';
        k.globalAlpha = p; k.fillText('未经审视的人生，不值得过。', w / 2, h / 2 + 6);
        k.fillStyle = '#64748b'; k.font = '700 12px sans-serif'; k.fillText('— 苏格拉底', w / 2 + 76, h - 26); k.globalAlpha = 1; k.textAlign = 'left'; break;
      }
      case 13: { // Socratic Q&A Split
        k.fillStyle = '#141926'; k.fillRect(0, 0, w, h);
        rr(k, 22, 18, w - 44, 58, 10); k.fillStyle = 'rgba(76,141,255,0.2)'; k.fill(); k.strokeStyle = '#4c8dff'; k.stroke();
        k.fillStyle = '#93c5fd'; k.font = '800 14px sans-serif'; k.fillText('? 追问：你真的需要更努力吗？', 38, 52);
        k.save(); k.globalAlpha = clamp((u - 0.3) * 3);
        rr(k, 22, 92, w - 44, 58, 10); k.fillStyle = 'rgba(245,196,81,0.2)'; k.fill(); k.strokeStyle = '#f5c451'; k.stroke();
        k.fillStyle = '#ffe14d'; k.fillText('! 洞察：方向比勤奋重要 10 倍', 38, 126); k.restore(); break;
      }
      case 14: { // Iceberg 10%/90%
        k.fillStyle = '#0c162b'; k.fillRect(0, 0, w, h);
        k.fillStyle = 'rgba(56,189,248,0.2)'; k.fillRect(0, h * 0.42, w, h * 0.58);
        k.strokeStyle = '#38bdf8'; k.lineWidth = 2; k.beginPath(); k.moveTo(0, h * 0.42); k.lineTo(w, h * 0.42); k.stroke();
        k.fillStyle = '#e0f2fe'; k.beginPath(); k.moveTo(w / 2, 16); k.lineTo(w / 2 - 34, h * 0.42); k.lineTo(w / 2 + 34, h * 0.42); k.closePath(); k.fill();
        k.fillStyle = 'rgba(76,141,255,0.5)'; k.beginPath(); k.moveTo(w / 2 - 34, h * 0.42); k.lineTo(w / 2 + 34, h * 0.42); k.lineTo(w / 2 + 86 * p, h - 14); k.lineTo(w / 2 - 86 * p, h - 14); k.closePath(); k.fill();
        k.fillStyle = '#fff'; k.font = '800 12px sans-serif'; k.fillText('10% 表象', w / 2 + 48, h * 0.34);
        k.fillStyle = '#ffe14d'; k.fillText('90% 底层规律', w / 2 + 62, h * 0.72); break;
      }
      case 15: { // Pyramid Build
        grid(k, w, h, '#0d1323');
        const cols = ['#4c8dff', '#2edba8', '#f59e0b', '#ff5459'];
        for (let i = 0; i < 4; i++) {
          const on = u > i * 0.18; if (!on) continue;
          const bw = 220 - i * 48, y = h - 22 - i * 32;
          k.fillStyle = cols[i]; k.beginPath(); k.moveTo(w / 2 - bw / 2, y); k.lineTo(w / 2 + bw / 2, y);
          k.lineTo(w / 2 + (bw - 40) / 2, y - 26); k.lineTo(w / 2 - (bw - 40) / 2, y - 26); k.closePath(); k.fill();
        } break;
      }
      case 16: { // Venn Diagram Overlap
        grid(k, w, h, '#0e1322');
        const dx = lerp(74, 34, p);
        k.globalAlpha = 0.55;
        k.fillStyle = '#4c8dff'; k.beginPath(); k.arc(w / 2 - dx, h / 2, 54, 0, TAU); k.fill();
        k.fillStyle = '#f5c451'; k.beginPath(); k.arc(w / 2 + dx, h / 2, 54, 0, TAU); k.fill();
        k.globalAlpha = 1;
        if (p > 0.7) { k.fillStyle = '#fff'; k.font = '900 13px sans-serif'; k.textAlign = 'center'; k.fillText('交集', w / 2, h / 2 + 5); k.textAlign = 'left'; } break;
      }
      case 17: { // Concentric Influence Rings
        grid(k, w, h, '#0a1020');
        [['时代', 72, '#4c8dff'], ['团队', 48, '#2edba8'], ['自我', 24, '#f5c451']].forEach(([lb, r, c], i) => {
          const rrVal = r * clamp(p * 1.4 - i * 0.15);
          k.strokeStyle = c; k.lineWidth = 3; k.beginPath(); k.arc(w / 2, h / 2, rrVal, 0, TAU); k.stroke();
        });
        k.fillStyle = '#ffe14d'; k.font = '800 11px sans-serif'; k.textAlign = 'center'; k.fillText('自我', w / 2, h / 2 + 4); k.textAlign = 'left'; break;
      }
      case 18: { // Compounding Flywheel
        grid(k, w, h, '#0c1222');
        k.save(); k.translate(w / 2, h / 2); k.rotate(t * 2.8);
        for (let i = 0; i < 4; i++) { k.rotate(Math.PI / 2); k.strokeStyle = i % 2 ? '#f5c451' : '#2edba8'; k.lineWidth = 7; k.lineCap = 'round'; k.beginPath(); k.arc(0, 0, 48, 0.25, 1.3); k.stroke(); }
        k.restore(); k.fillStyle = '#fff'; k.font = '900 13px sans-serif'; k.textAlign = 'center'; k.fillText('复利飞轮', w / 2, h / 2 + 5); k.textAlign = 'left'; break;
      }
      case 19: { // S-Curve Inflection
        grid(k, w, h, '#0b1222');
        k.strokeStyle = '#2edba8'; k.lineWidth = 4.5; k.beginPath();
        const maxT = p;
        for (let i = 0; i <= 40 * maxT; i++) {
          const x = i / 40; const sx = lerp(34, w - 34, x);
          const sy = lerp(h - 24, 24, 1 / (1 + Math.exp(-10 * (x - 0.55))));
          i === 0 ? k.moveTo(sx, sy) : k.lineTo(sx, sy);
        } k.stroke();
        if (p > 0.6) { k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(w * 0.55, h / 2, 7, 0, TAU); k.fill(); k.font = '800 11px sans-serif'; k.fillText('爆发拐点', w * 0.58, h / 2 - 10); } break;
      }
      case 20: { // Domino Chain Reaction
        grid(k, w, h, '#101526');
        for (let i = 0; i < 8; i++) {
          const tilt = clamp(u * 8 - i) * 0.72;
          k.save(); k.translate(46 + i * 44, h - 22); k.rotate(tilt);
          rr(k, -6, -68, 12, 68, 3); k.fillStyle = tilt > 0.1 ? '#f5c451' : '#4c8dff'; k.fill(); k.restore();
        } break;
      }
      case 21: { // Cycle Pendulum Swing
        grid(k, w, h, '#0d1322');
        const ang = Math.sin(t * 2.6) * 0.65;
        const bx = w / 2 + Math.sin(ang) * 102, by = 22 + Math.cos(ang) * 102;
        k.strokeStyle = 'rgba(255,255,255,0.45)'; k.lineWidth = 3; k.beginPath(); k.moveTo(w / 2, 22); k.lineTo(bx, by); k.stroke();
        k.fillStyle = '#f5c451'; k.beginPath(); k.arc(bx, by, 16, 0, TAU); k.fill();
        k.fillStyle = '#ff5459'; k.font = '800 12px sans-serif'; k.fillText('极度悲观', 26, h - 18);
        k.fillStyle = '#2edba8'; k.fillText('极度乐观', w - 82, h - 18); break;
      }
      case 22: { // Conversion Funnel Drop
        grid(k, w, h, '#0b1020');
        [[260, 26, '#4c8dff'], [180, 62, '#f5c451'], [100, 98, '#2edba8']].forEach(([bw, y, c]) => {
          k.fillStyle = c + '44'; k.strokeStyle = c; k.lineWidth = 2;
          rr(k, w / 2 - bw / 2, y, bw, 28, 6); k.fill(); k.stroke();
        });
        k.fillStyle = '#fff'; k.beginPath(); k.arc(w / 2, lerp(16, 146, u), 5, 0, TAU); k.fill(); break;
      }
      case 23: { // 2x2 Matrix Quadrant
        grid(k, w, h, '#0d1424');
        k.strokeStyle = 'rgba(255,255,255,0.3)'; k.lineWidth = 2;
        k.beginPath(); k.moveTo(w / 2, 16); k.lineTo(w / 2, h - 16); k.moveTo(26, h / 2); k.lineTo(w - 26, h / 2); k.stroke();
        rr(k, w / 2 + 10, 20, w / 2 - 42, h / 2 - 28, 8); k.fillStyle = `rgba(245,196,81,${0.18 + p * 0.25})`; k.fill(); k.strokeStyle = '#f5c451'; k.stroke();
        k.fillStyle = '#ffe14d'; k.font = '900 13px sans-serif'; k.textAlign = 'center'; k.fillText('★ 高价值象限', w * 0.72, h * 0.34); k.textAlign = 'left'; break;
      }
      case 24: { // Milestone Timeline
        grid(k, w, h, '#0b1120');
        k.strokeStyle = '#334155'; k.lineWidth = 3; k.beginPath(); k.moveTo(30, h / 2); k.lineTo(w - 30, h / 2); k.stroke();
        k.strokeStyle = '#4c8dff'; k.beginPath(); k.moveTo(30, h / 2); k.lineTo(lerp(30, w - 30, p), h / 2); k.stroke();
        ['2020', '2022', '2024', '2026'].forEach((yr, i) => {
          const x = 52 + i * 105, on = p >= i * 0.28;
          k.fillStyle = on ? '#f5c451' : '#475569'; k.beginPath(); k.arc(x, h / 2, 8, 0, TAU); k.fill();
          k.fillStyle = on ? '#fff' : '#64748b'; k.font = '800 11.5px monospace'; k.textAlign = 'center'; k.fillText(yr, x, h / 2 - 18);
        }); k.textAlign = 'left'; break;
      }
      case 25: { // Circular Countdown Ring
        grid(k, w, h, '#0a0f1d');
        k.strokeStyle = 'rgba(255,255,255,0.14)'; k.lineWidth = 8; k.beginPath(); k.arc(w / 2, h / 2, 52, 0, TAU); k.stroke();
        k.strokeStyle = '#ff5459'; k.lineWidth = 8; k.beginPath(); k.arc(w / 2, h / 2, 52, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); k.stroke();
        k.fillStyle = '#fff'; k.font = '900 32px monospace'; k.textAlign = 'center'; k.fillText(String(3 - Math.floor(u * 3)), w / 2, h / 2 + 11); k.textAlign = 'left'; break;
      }
      case 26: { // Milestone Progress Bar
        grid(k, w, h, '#0f1525');
        rr(k, 28, h / 2 - 12, w - 56, 24, 12); k.fillStyle = '#1e293b'; k.fill();
        rr(k, 28, h / 2 - 12, (w - 56) * p, 24, 12); k.fillStyle = '#2edba8'; k.fill();
        k.fillStyle = '#fff'; k.font = '900 14px monospace'; k.textAlign = 'center'; k.fillText(Math.round(p * 100) + '%', w / 2, h / 2 - 24); k.textAlign = 'left'; break;
      }
      case 27: { // Animated Bar Race
        grid(k, w, h, '#0b1220');
        const w1 = lerp(80, 290, u), w2 = lerp(190, 220, u), w3 = lerp(130, 260, u);
        [[w1, '#f5c451', 'AI 赛道'], [w3, '#4c8dff', '出海'], [w2, '#2edba8', '新能源']].forEach(([bw, c, lb], i) => {
          const y = 26 + i * 44; rr(k, 86, y, bw, 28, 6); k.fillStyle = c; k.fill();
          k.fillStyle = '#e2e8f0'; k.font = '800 12px sans-serif'; k.fillText(lb, 22, y + 19);
        }); break;
      }
      case 28: { // Donut Share Sweep
        grid(k, w, h, '#0d1323');
        const slices = [[0.52, '#f5c451'], [0.3, '#4c8dff'], [0.18, '#2edba8']];
        let a0 = -Math.PI / 2;
        slices.forEach(([fr, c]) => {
          const a1 = a0 + fr * TAU * p;
          k.strokeStyle = c; k.lineWidth = 22; k.beginPath(); k.arc(w / 2, h / 2, 48, a0, a1); k.stroke(); a0 = a1;
        });
        k.fillStyle = '#fff'; k.font = '900 18px sans-serif'; k.textAlign = 'center'; k.fillText('52%', w / 2, h / 2 + 6); k.textAlign = 'left'; break;
      }
      case 29: { // 5-Axis Radar Polygon
        grid(k, w, h, '#0a1020');
        const cx = w / 2, cy = h / 2, R = 58;
        k.strokeStyle = 'rgba(255,255,255,0.16)'; k.lineWidth = 1.5;
        k.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; i ? k.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R) : k.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); } k.closePath(); k.stroke();
        const vals = [0.92, 0.78, 0.88, 0.65, 0.95];
        k.fillStyle = 'rgba(245,196,81,0.34)'; k.strokeStyle = '#f5c451'; k.lineWidth = 2.5;
        k.beginPath(); vals.forEach((v, i) => { const a = -Math.PI / 2 + i * TAU / 5; const rrV = R * v * p; i ? k.lineTo(cx + Math.cos(a) * rrV, cy + Math.sin(a) * rrV) : k.moveTo(cx + Math.cos(a) * rrV, cy + Math.sin(a) * rrV); }); k.closePath(); k.fill(); k.stroke(); break;
      }
      case 30: { // Speedometer Gauge Surge
        grid(k, w, h, '#0c1220');
        const cx = w / 2, cy = h - 30;
        k.strokeStyle = '#2edba8'; k.lineWidth = 14; k.beginPath(); k.arc(cx, cy, 78, Math.PI, Math.PI * 1.4); k.stroke();
        k.strokeStyle = '#f5c451'; k.beginPath(); k.arc(cx, cy, 78, Math.PI * 1.4, Math.PI * 1.75); k.stroke();
        k.strokeStyle = '#ff5459'; k.beginPath(); k.arc(cx, cy, 78, Math.PI * 1.75, TAU); k.stroke();
        const ang = lerp(Math.PI, TAU - 0.15, p);
        k.strokeStyle = '#fff'; k.lineWidth = 4; k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + Math.cos(ang) * 64, cy + Math.sin(ang) * 64); k.stroke();
        k.fillStyle = '#fff'; k.beginPath(); k.arc(cx, cy, 8, 0, TAU); k.fill(); break;
      }
      case 31: { // Waterfall Bridge Chart
        grid(k, w, h, '#0b1222');
        const bars = [[50, 90, '#4c8dff'], [90, 128, '#2edba8'], [128, 102, '#ff5459'], [102, 144, '#2edba8'], [0, 144, '#f5c451']];
        bars.forEach(([y0, y1, c], i) => {
          const x = 44 + i * 68, top = h - 14 - Math.max(y0, y1) * p * 0.85, bh = Math.abs(y1 - y0) * p * 0.85;
          rr(k, x, top, 42, Math.max(4, bh), 4); k.fillStyle = c; k.fill();
        }); break;
      }
      case 32: { // Candlestick K-Line Surge
        grid(k, w, h, '#09101e');
        const ks = [[120, 96, 1], [102, 114, 0], [110, 76, 1], [82, 54, 1], [60, 72, 0], [66, 32, 1]];
        ks.forEach(([o, cl, up], i) => {
          if (i / 6 > p) return;
          const x = 58 + i * 56, col = up ? '#ff5459' : '#2edba8';
          k.strokeStyle = col; k.lineWidth = 2; k.beginPath(); k.moveTo(x, Math.min(o, cl) - 12); k.lineTo(x, Math.max(o, cl) + 12); k.stroke();
          k.fillStyle = col; k.fillRect(x - 10, Math.min(o, cl), 20, Math.abs(cl - o));
        }); break;
      }
      case 33: { // Tug-of-War Battle Bar
        grid(k, w, h, '#0f1422');
        const ratio = 0.35 + (Math.sin(t * 2.4) + 1) * 0.18;
        const bw = w - 56;
        rr(k, 28, h / 2 - 20, bw * ratio, 40, 8); k.fillStyle = '#2edba8'; k.fill();
        rr(k, 28 + bw * ratio + 4, h / 2 - 20, bw * (1 - ratio) - 4, 40, 8); k.fillStyle = '#ff5459'; k.fill();
        k.fillStyle = '#061310'; k.font = '900 14px sans-serif'; k.fillText(`多方 ${Math.round(ratio * 100)}%`, 40, h / 2 + 5);
        k.fillStyle = '#fff'; k.fillText(`空方 ${100 - Math.round(ratio * 100)}%`, w - 102, h / 2 + 5); break;
      }
      case 34: { // Mind Lock-to-Unlock
        grid(k, w, h, '#0c1322');
        const open = u > 0.45;
        k.strokeStyle = open ? '#2edba8' : '#94a3b8'; k.lineWidth = 6;
        k.beginPath(); k.arc(w / 2 + (open ? 12 : 0), h / 2 - 14 - (open ? 10 : 0), 22, Math.PI, TAU); k.stroke();
        rr(k, w / 2 - 30, h / 2 - 12, 60, 48, 10); k.fillStyle = open ? '#f5c451' : '#334155'; k.fill();
        if (open) for (let i = 0; i < 6; i++) { const a = i * TAU / 6; k.strokeStyle = '#ffe14d'; k.lineWidth = 2.5; k.beginPath(); k.moveTo(w / 2 + Math.cos(a) * 44, h / 2 + Math.sin(a) * 44); k.lineTo(w / 2 + Math.cos(a) * 60, h / 2 + Math.sin(a) * 60); k.stroke(); } break;
      }
      case 35: { // Eureka Lightbulb Burst
        k.fillStyle = '#0c101c'; k.fillRect(0, 0, w, h);
        const lit = u > 0.35;
        if (lit) for (let i = 0; i < 8; i++) {
          const a = i * TAU / 8; k.strokeStyle = '#ffe14d'; k.lineWidth = 3.5;
          k.beginPath(); k.moveTo(w / 2 + Math.cos(a) * 38, h / 2 - 8 + Math.sin(a) * 38); k.lineTo(w / 2 + Math.cos(a) * 56, h / 2 - 8 + Math.sin(a) * 56); k.stroke();
        }
        k.fillStyle = lit ? '#ffe14d' : '#475569'; k.beginPath(); k.arc(w / 2, h / 2 - 8, 28, 0, TAU); k.fill();
        rr(k, w / 2 - 12, h / 2 + 18, 24, 18, 4); k.fillStyle = '#94a3b8'; k.fill(); break;
      }
      case 36: { // Debate Speech Bubbles
        grid(k, w, h, '#101524');
        rr(k, 24, 24, 180, 46, 14); k.fillStyle = '#4c8dff'; k.fill();
        k.fillStyle = '#fff'; k.font = '800 13px sans-serif'; k.fillText('“AI 会取代人类吗？”', 40, 52);
        k.save(); k.globalAlpha = clamp((u - 0.3) * 3);
        rr(k, w - 216, 92, 192, 46, 14); k.fillStyle = '#f5c451'; k.fill();
        k.fillStyle = '#0b0d14'; k.fillText('“会用 AI 的人取代不会的”', w - 202, 120); k.restore(); break;
      }
      case 37: { // Breaking News Ticker
        k.fillStyle = '#0d1220'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#1e293b'; k.fillRect(0, h / 2 - 22, w, 44);
        k.fillStyle = '#e53935'; k.fillRect(0, h / 2 - 22, 84, 44);
        k.fillStyle = '#fff'; k.font = '900 13px sans-serif'; k.fillText('快讯 LIVE', 12, h / 2 + 5);
        k.save(); k.beginPath(); k.rect(86, h / 2 - 22, w - 86, 44); k.clip();
        const tx = w - ((t * 90) % (w + 340));
        k.fillStyle = '#ffe14d'; k.font = '800 14px sans-serif'; k.fillText('⚡ 重磅政策落地 · 融资保证金比例调整至 80% · 市场流动性迎来新窗口', tx, h / 2 + 5); k.restore(); break;
      }
      case 38: { // Chapter Full-Bleed Wipe
        k.fillStyle = '#0b0d14'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#f5c451'; k.fillRect(36, h / 2 - 24, 5, 48 * p);
        k.globalAlpha = p;
        k.fillStyle = '#f5c451'; k.font = '900 13px monospace'; k.fillText('CHAPTER 01', 54, h / 2 - 6);
        k.fillStyle = '#fff'; k.font = '900 26px sans-serif'; k.fillText('底层逻辑拆解', 54, h / 2 + 24); k.globalAlpha = 1; break;
      }
      case 39: { // Kinetic Word Slam
        k.fillStyle = '#121218'; k.fillRect(0, 0, w, h);
        const words = ['打破', '信息', '茧房'];
        const wi = Math.floor(u * 3) % 3, sub = (u * 3) % 1;
        const sc = lerp(2.2, 1, eOut(clamp(sub * 3)));
        k.save(); k.translate(w / 2, h / 2); k.scale(sc, sc);
        k.fillStyle = wi === 2 ? '#ffe14d' : '#fff'; k.font = '900 44px sans-serif'; k.textAlign = 'center'; k.fillText(words[wi], 0, 15); k.restore(); k.textAlign = 'left'; break;
      }
      case 40: { // Split-Flap Board Text
        k.fillStyle = '#0e1118'; k.fillRect(0, 0, w, h);
        const target = 'ALPHA', chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let i = 0; i < 5; i++) {
          const x = 66 + i * 60;
          rr(k, x, 44, 50, 82, 8); k.fillStyle = '#1e2536'; k.fill();
          const ch = u > i * 0.14 + 0.25 ? target[i] : chars[Math.floor(t * 18 + i * 5) % 26];
          k.fillStyle = '#ffe14d'; k.font = '900 38px monospace'; k.textAlign = 'center'; k.fillText(ch, x + 25, 98);
          k.fillStyle = '#0e1118'; k.fillRect(x, 84, 50, 3);
        } k.textAlign = 'left'; break;
      }
      case 41: { // Declassify Redact Reveal
        k.fillStyle = '#f4efe6'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#141418'; k.font = '900 24px sans-serif'; k.textAlign = 'center'; k.fillText('核心增长真相', w / 2, h / 2 + 8);
        const bw = 180 * (1 - p);
        k.fillStyle = '#141418'; k.fillRect(w / 2 + 90 - bw, h / 2 - 20, bw, 38); k.textAlign = 'left'; break;
      }
      case 42: { // Verdict Check vs Cross
        grid(k, w, h, '#0e1322');
        k.fillStyle = 'rgba(255,84,89,0.22)'; rr(k, 38, 34, 146, 102, 14); k.fill(); k.strokeStyle = '#ff5459'; k.lineWidth = 2.5; k.stroke();
        k.fillStyle = '#ff5459'; k.font = '900 44px sans-serif'; k.textAlign = 'center'; k.fillText('✗', 111, 102);
        k.save(); k.globalAlpha = p;
        k.fillStyle = 'rgba(46,219,168,0.22)'; rr(k, w - 184, 34, 146, 102, 14); k.fill(); k.strokeStyle = '#2edba8'; k.stroke();
        k.fillStyle = '#2edba8'; k.fillText('✓', w - 111, 102); k.restore(); k.textAlign = 'left'; break;
      }
      case 43: { // 5-Star Rating Pop
        grid(k, w, h, '#101524');
        for (let i = 0; i < 5; i++) {
          const on = u > i * 0.16;
          k.fillStyle = on ? '#f5c451' : '#334155'; k.font = `${on ? 38 : 30}px sans-serif`; k.textAlign = 'center';
          k.fillText('★', 76 + i * 67, h / 2 + 12);
        } k.textAlign = 'left'; break;
      }
      case 44: { // Keyword Tag Cloud Bounce
        grid(k, w, h, '#0c1222');
        [['#AI效率', 44, 42, '#4c8dff'], ['#第一性原理', 160, 34, '#f5c451'], ['#认知升维', 284, 54, '#2edba8'], ['#深度思考', 96, 104, '#ec4899'], ['#自动化', 236, 112, '#a78bfa']].forEach(([lb, x, y, c], i) => {
          const dy = Math.sin(t * 3 + i) * 5;
          rr(k, x, y + dy, lb.length * 16 + 18, 30, 15); k.fillStyle = c + '2c'; k.fill(); k.strokeStyle = c; k.stroke();
          k.fillStyle = '#fff'; k.font = '800 12px sans-serif'; k.fillText(lb, x + 10, y + 19 + dy);
        }); break;
      }
      case 45: { // Map Location Pulse Pin
        grid(k, w, h, '#0a1424');
        const cx = w / 2, cy = h / 2 + 12;
        k.strokeStyle = `rgba(255,84,89,${1 - u})`; k.lineWidth = 2.5;
        k.beginPath(); k.ellipse(cx, cy + 16, 12 + u * 65, 5 + u * 24, 0, 0, TAU); k.stroke();
        k.fillStyle = '#ff5459'; k.beginPath(); k.arc(cx, cy - 16, 18, 0, TAU); k.fill();
        k.beginPath(); k.moveTo(cx - 14, cy - 6); k.lineTo(cx + 14, cy - 6); k.lineTo(cx, cy + 18); k.closePath(); k.fill();
        k.fillStyle = '#fff'; k.beginPath(); k.arc(cx, cy - 16, 6, 0, TAU); k.fill(); break;
      }
      case 46: { // Golden Ratio Fibonacci Spiral
        grid(k, w, h, '#0c1120');
        k.strokeStyle = '#f5c451'; k.lineWidth = 3.5; k.beginPath();
        for (let i = 0; i <= 90 * p; i++) {
          const a = i * 0.11, r = 2.2 * Math.exp(0.18 * a);
          const x = w / 2 + Math.cos(a) * r, y = h / 2 + Math.sin(a) * r;
          i === 0 ? k.moveTo(x, y) : k.lineTo(x, y);
        } k.stroke(); break;
      }
      case 47: { // Labyrinth Path Trace
        k.fillStyle = '#0d1220'; k.fillRect(0, 0, w, h);
        k.strokeStyle = 'rgba(255,255,255,0.22)'; k.lineWidth = 3;
        k.strokeRect(42, 22, w - 84, h - 44);
        k.beginPath(); k.moveTo(110, 22); k.lineTo(110, 112); k.moveTo(210, 62); k.lineTo(210, h - 22); k.moveTo(310, 22); k.lineTo(310, 112); k.stroke();
        const pts = [[42, 46], [80, 46], [80, 128], [160, 128], [160, 46], [260, 46], [260, 128], [360, 128], [360, 62]];
        k.strokeStyle = '#ffe14d'; k.lineWidth = 4; k.beginPath(); k.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) { const sp = clamp(p * 8 - (i - 1)); if (sp > 0) k.lineTo(lerp(pts[i - 1][0], pts[i][0], sp), lerp(pts[i - 1][1], pts[i][1], sp)); } k.stroke(); break;
      }
      case 48: { // Duality Mirror Axis
        k.fillStyle = '#0c101d'; k.fillRect(0, 0, w, h);
        k.strokeStyle = '#f5c451'; k.lineWidth = 2; k.beginPath(); k.moveTo(w / 2, 16); k.lineTo(w / 2, h - 16); k.stroke();
        const r = 18 + p * 38;
        k.fillStyle = '#4c8dff'; k.beginPath(); k.arc(w / 2 - 78, h / 2, r, 0, TAU); k.fill();
        k.strokeStyle = '#f5c451'; k.lineWidth = 3; k.beginPath(); k.arc(w / 2 + 78, h / 2, r, 0, TAU); k.stroke(); break;
      }
      case 49: { // Constellation Connect
        k.fillStyle = '#080d1a'; k.fillRect(0, 0, w, h);
        const stars = [[62, 120], [136, 52], [218, 96], [292, 42], [358, 118]];
        k.strokeStyle = 'rgba(245,196,81,0.65)'; k.lineWidth = 2; k.beginPath();
        stars.forEach(([x, y], i) => { if (i / 4 <= p) { i === 0 ? k.moveTo(x, y) : k.lineTo(x, y); } }); k.stroke();
        stars.forEach(([x, y], i) => { k.fillStyle = i / 4 <= p ? '#ffe14d' : '#475569'; k.beginPath(); k.arc(x, y, 5, 0, TAU); k.fill(); }); break;
      }
      case 50: { // Subtle Isometric Grid Drift
        k.fillStyle = '#0b1020'; k.fillRect(0, 0, w, h);
        const ox = (t * 18) % 36;
        k.strokeStyle = 'rgba(76,141,255,0.22)'; k.lineWidth = 1.2;
        for (let x = -h; x < w + h; x += 36) {
          k.beginPath(); k.moveTo(x + ox, 0); k.lineTo(x + ox + h, h); k.stroke();
          k.beginPath(); k.moveTo(x - ox + h, 0); k.lineTo(x - ox, h); k.stroke();
        }
        k.fillStyle = 'rgba(245,196,81,0.7)'; k.beginPath(); k.arc(w / 2, h / 2, 12 + Math.sin(t * 2.5) * 4, 0, TAU); k.fill(); break;
      }
    }
  };
})(window);
