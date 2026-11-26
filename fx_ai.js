/* Motion Vault V4 · 50 100%-Unique AI Teaching & Explainer Live Canvas Renderers (ai_01 .. ai_50) */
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

  G.AI_FX_META = [
    ['ai_01', 'AI 对话正在输入气泡流', 'AI Typing Chat Bubble', '爆款 AI 教学招牌视觉：「正在输入…」动态三点→对话气泡丝滑弹出。'],
    ['ai_02', 'Prompt 前后对比切换卡', 'Bad vs Pro Prompt Diff', '直观对比「❌ 普通随手问」与「✅ 高手结构化 Prompt」。'],
    ['ai_03', '人物立绘＋AI气泡同屏布局', 'Character + Chat Stage', '温暖手绘人物插画弹入前景，后方同步浮现 AI 对话框与关键词。'],
    ['ai_04', 'Agent 自动化工作流节点', 'Agent Workflow Pulse', '「输入 → AI思考 → 自动交付」发光脉冲流动闭环。'],
    ['ai_05', '机械键盘快捷键弹出', 'Shortcut Keycap Pop', '立体键帽 ⌘ + K 清脆按下回弹，软件实操必用。'],
    ['ai_06', '代码终端逐行高亮执行', 'Terminal Live Run', '深色终端逐行打出命令并弹出绿色 ✓ Done 状态。'],
    ['ai_07', '流式打字机光标逐字输出', 'LLM Streaming Cursor', '模拟大模型流式吐字与闪烁光标。'],
    ['ai_08', 'Token 分词彩色切片拆解', 'Tokenization Color Split', '把句子动态切分为带 ID 的彩色 Token 色块。'],
    ['ai_09', '注意力机制 Attention 连线矩阵', 'Transformer Attention Map', '词语之间亮起不同权重的黄金注意力贝塞尔连线。'],
    ['ai_10', 'RAG 知识库向量检索命中', 'RAG Vector Retrieval', '检索激光扫过文档库，点亮 Top-2 相关切片回传作答。'],
    ['ai_11', 'Prompt 四要素槽位拼装', '4-Slot Prompt Builder', '「角色 + 任务 + 约束 + 格式」四枚模块依次卡槽锁定。'],
    ['ai_12', 'AI 模型跑分横向柱状对比', 'Model Benchmark Bars', 'GPT / Claude / Gemini 多模型得分动态攀升对比。'],
    ['ai_13', '多模型智能路由分流图', 'Multi-Model Router', '一条需求自动分流给「推理 / 生图 / 代码」三路模型。'],
    ['ai_14', '思维链 CoT 逐步推理树', 'Chain-of-Thought Tree', '展开分支推理并红叉剪枝错误路径，只留最优解。'],
    ['ai_15', 'Function Calling 工具调用回环', 'Tool Calling Loop', 'AI 发起请求 → 外部 API 返回 JSON → 汇总成最终回复。'],
    ['ai_16', '网页教程光标精准点击波纹', 'Tutorial Cursor Click', '光标平滑移至按钮触发清晰点击波纹圆环。'],
    ['ai_17', 'UI 界面局部聚光灯聚焦罩', 'UI Spotlight Mask', '整屏压暗、聚光灯圆框锁定关键操作区。'],
    ['ai_18', '文件拖拽上传进 AI 对话框', 'Drag & Drop File Upload', 'PDF 卡片凌空拖入虚线框并触发解析进度条。'],
    ['ai_19', 'Temperature 温度参数滑块', 'Temperature Slider', '滑块在严谨 0.1 与创意 1.0 间平滑调节并显示数值。'],
    ['ai_20', '语音转文字实时声波字幕条', 'Voice-to-Text Waveform', '麦克风律动声波同步实时吐出精准识别字幕。'],
    ['ai_21', 'AI 绘图扩散去噪生成动画', 'Diffusion Denoise Steps', '从彩色随机噪点逐级去噪显现清晰构图。'],
    ['ai_22', '一键复制代码块成功反馈', 'Copy Code Snippet Toast', '点击代码窗右上角 Copy 按钮瞬间变为绿色 ✓ 已复制。'],
    ['ai_23', 'Markdown 源码与预览双栏同步', 'Markdown Split Render', '左侧敲入 # 标题与列表，右侧同步渲染精致卡片。'],
    ['ai_24', 'API JSON 响应结构高亮扫读', 'JSON Field Scanner', '高亮光带逐行扫描 JSON 字段名与返回值。'],
    ['ai_25', '提示词模板变量动态替换', 'Prompt Variable Swap', '变量槽 [行业] / [风格] 轮播高亮替换演示万能模板。'],
    ['ai_26', '效率碾压竞速：人工 vs AI', 'Human vs AI Speed Race', 'AI 30秒满格撞线 vs 人工 3小时缓慢爬坡。'],
    ['ai_27', '多 Agent 团队协作气泡接力', 'Multi-Agent Handoff', '策划 → 写手 → 质检三个 Agent 依次亮灯接力交付。'],
    ['ai_28', '定时自动化 Cron 时钟触发', 'Scheduled Cron Trigger', '表盘指针转到整点触发绿色自动执行脉冲。'],
    ['ai_29', 'AI 幻觉纠错：红叉划掉→修正', 'Hallucination Fact Check', '错误陈述被红线划掉，下方弹出带出处的蓝字正解。'],
    ['ai_30', '上下文窗口 Context 进度水位', 'Context Window Meter', '可视化展示 128K Token 记忆槽填充水位与预警。'],
    ['ai_31', '手机端 AI App 竖屏操作框', 'Mobile AI Demo Frame', '精致手机框内演示移动端 AI 对话气泡弹出。'],
    ['ai_32', '浏览器插件侧边栏丝滑滑出', 'Extension Sidebar Slide', '网页右侧滑出 AI 副驾驶总结当前页面。'],
    ['ai_33', '长文一键提炼 3 条核心摘要', 'TL;DR 3-Bullet Summary', '密密麻麻长文瞬间压缩为 3 条高亮核心要点。'],
    ['ai_34', '表格 AI 公式自动向下填充', 'Spreadsheet AI Autofill', 'Excel 表格输入自然语言后整列瀑布式自动算完。'],
    ['ai_35', '思维导图分支自动生长展开', 'Auto Mindmap Growth', '中心主题向左右平滑长出三级彩色思维分支。'],
    ['ai_36', '代码报错红标定位→一键修复', 'Debug Error to Fix', '红波浪报错行亮起，点击 AI Fix 瞬间转绿通过。'],
    ['ai_37', '本地离线部署隐私盾牌守护', 'Local Privacy Shield', '数据闭环留在本地电脑内，外围亮起绿色加密盾牌。'],
    ['ai_38', '神经网络多层信号前向传播', 'Neural Network Signal', '输入→隐藏→输出层神经元依次点亮传导光点。'],
    ['ai_39', '向量空间语义聚类散点图', 'Semantic Embedding Space', '语义相近的词点自动靠拢聚成三大发光星团。'],
    ['ai_40', '实操步骤 Checklist 逐项打勾', 'Step Checklist Tick', 'Step 1 / 2 / 3 实操清单依次弹入绿色对勾。'],
    ['ai_41', '杂乱文件一键智能分类归档', 'Batch File Auto-Sort', '散乱文件飞速归位吸进「文档 / 图库 / 视频」三文件夹。'],
    ['ai_42', '全网搜索→筛选→总结漏斗', 'AI Search Funnel', '多网页来源涌入漏斗过滤噪音，底部输出 1 份报告。'],
    ['ai_43', 'PDF 长文档扫描线精准抓取', 'PDF Laser Scan Extract', '青色扫描激光掠过 PDF 页面提取高亮摘要。'],
    ['ai_44', '画中画讲师圆框悬浮讲解', 'PIP Instructor Bubble', '左下角圆框讲师配动态音频环，搭配主屏实操。'],
    ['ai_45', '连招快捷键序列逐键点亮', 'Hotkey Sequence Strip', '依次点亮 ⌘C → ⌘Tab → ⌘V 效率连招序列。'],
    ['ai_46', '模型代际演进时间轴 v1→v4', 'Model Evolution Timeline', '横向时间轴逐代点亮能力跃迁节点。'],
    ['ai_47', '传统痛点 vs AI 解法拉帘对比', 'Before/After Wipe Split', '竖向发光拉帘左右滑开，直观对比前后差距。'],
    ['ai_48', '实操避坑高能警示横幅弹入', 'Pitfall Warning Banner', '黄黑斜纹警示横幅配叹号弹入提醒避坑。'],
    ['ai_49', '评论区领资料包卡片弹入', 'Resource Pack CTA Card', '「评论区扣 666 领提示词包」高转化卡片弹入。'],
    ['ai_50', 'AI 能力技能树逐级点亮', 'AI Skill Tree Unlock', '从基础提问→提示词→工作流→Agent 技能树层层解锁。'],
  ];

  G.drawAIUnique = function (k, w, h, t, num) {
    const u = (t % 3.6) / 3.6;
    const p = eOut(clamp(u * 2.1));
    switch (num) {
      case 1: {
        k.fillStyle = '#f5f1e8'; k.fillRect(0, 0, w, h);
        rr(k, 22, 22, 168, 40, 14); k.fillStyle = '#fff'; k.fill(); k.strokeStyle = '#dfd8ca'; k.stroke();
        k.fillStyle = '#333'; k.font = '700 13px sans-serif'; k.fillText('AI 正在输入', 36, 47);
        for (let i = 0; i < 3; i++) {
          k.fillStyle = '#4c8dff'; k.beginPath(); k.arc(138 + i * 12, 42 + Math.sin(t * 7 - i) * 3.5, 3.5, 0, TAU); k.fill();
        }
        const s2 = eOut(clamp((u - 0.25) * 3));
        k.save(); k.globalAlpha = s2; k.translate(0, (1 - s2) * 14);
        rr(k, w - 252, 86, 232, 44, 14); k.fillStyle = '#141824'; k.fill();
        k.fillStyle = '#ffe14d'; k.font = '800 12.5px sans-serif'; k.fillText('① 先定义目标，再给约束边界 →', w - 238, 113);
        k.restore(); break;
      }
      case 2: {
        k.fillStyle = '#111624'; k.fillRect(0, 0, w, h);
        rr(k, 16, 28, w * 0.42, h - 56, 10); k.fillStyle = 'rgba(255,84,89,0.14)'; k.fill(); k.strokeStyle = '#ff5459'; k.stroke();
        k.fillStyle = '#fca5a5'; k.font = '800 13px sans-serif'; k.fillText('❌ 普通提问', 28, 60);
        k.font = '600 12px sans-serif'; k.fillText('帮我写个爆款脚本', 28, 88);
        k.fillStyle = '#ffe14d'; k.font = '900 22px sans-serif'; k.fillText('→', w * 0.475, h / 2 + 7);
        k.save(); k.globalAlpha = 0.25 + 0.75 * p;
        rr(k, w * 0.55, 28, w * 0.41, h - 56, 10); k.fillStyle = 'rgba(46,219,168,0.14)'; k.fill(); k.strokeStyle = '#2edba8'; k.lineWidth = 2; k.stroke();
        k.fillStyle = '#6ee7b7'; k.font = '800 13px sans-serif'; k.fillText('✅ 结构化 Prompt', w * 0.58, 60);
        k.font = '600 12px sans-serif'; k.fillText('角色+痛点+反常识钩子', w * 0.58, 88);
        k.restore(); break;
      }
      case 3: {
        k.fillStyle = '#f4efe6'; k.fillRect(0, 0, w, h);
        rr(k, w - 132, 16, 114, 30, 10); k.fillStyle = '#fff'; k.fill(); k.strokeStyle = '#dfd8ca'; k.stroke();
        k.fillStyle = '#555'; k.font = '700 12px sans-serif'; k.fillText('正在输入…', w - 108, 35);
        k.save(); k.translate(w * 0.34, h * 0.58 + Math.sin(t * 2.6) * 4);
        k.fillStyle = '#9ec5fe'; rr(k, -40, 10, 80, 68, 20); k.fill();
        k.fillStyle = '#f3c6a5'; k.beginPath(); k.arc(0, -16, 26, 0, TAU); k.fill();
        k.fillStyle = '#3b2618'; k.beginPath(); k.arc(0, -23, 25, Math.PI, TAU); k.fill();
        k.restore();
        k.font = '900 18px sans-serif'; k.strokeStyle = '#fff'; k.lineWidth = 5;
        k.strokeText('#AI工具 #Prompt', w * 0.44, h - 22); k.fillStyle = '#141418'; k.fillText('#AI工具 #Prompt', w * 0.44, h - 22);
        break;
      }
      case 4: {
        grid(k, w, h); const ys = h / 2, xs = [w * 0.18, w * 0.5, w * 0.82];
        k.strokeStyle = 'rgba(76,141,255,0.45)'; k.lineWidth = 3; k.beginPath(); k.moveTo(xs[0], ys); k.lineTo(xs[2], ys); k.stroke();
        k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(lerp(xs[0], xs[2], u), ys, 7, 0, TAU); k.fill();
        [['输入需求', '#4c8dff'], ['AI 思考', '#f5c451'], ['自动交付', '#2edba8']].forEach(([lb, c], i) => {
          rr(k, xs[i] - 44, ys - 19, 88, 38, 10); k.fillStyle = '#151e34'; k.fill(); k.strokeStyle = c; k.lineWidth = 2; k.stroke();
          k.fillStyle = c; k.font = '800 12.5px sans-serif'; k.textAlign = 'center'; k.fillText(lb, xs[i], ys + 5);
        }); k.textAlign = 'left'; break;
      }
      case 5: {
        k.fillStyle = '#121726'; k.fillRect(0, 0, w, h);
        const pr = Math.sin(t * 3.5) > 0.4 ? 5 : 0;
        k.fillStyle = '#94a3b8'; k.font = '900 22px sans-serif'; k.textAlign = 'center'; k.fillText('+', w / 2, h / 2 + 8);
        [['⌘', w * 0.35, '#64748b', '#fff'], ['K', w * 0.65, '#f5c451', '#ffe14d']].forEach(([ch, cx, bc, tc]) => {
          rr(k, cx - 30, h / 2 - 26 + 6, 60, 52, 12); k.fillStyle = '#334155'; k.fill();
          rr(k, cx - 30, h / 2 - 26 + pr, 60, 52, 12); k.fillStyle = '#1e293b'; k.fill(); k.strokeStyle = bc; k.lineWidth = 2; k.stroke();
          k.fillStyle = tc; k.font = '900 23px sans-serif'; k.fillText(ch, cx, h / 2 + 8 + pr);
        }); k.textAlign = 'left'; break;
      }
      case 6: {
        k.fillStyle = '#0a0e18'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#ff5f56'; k.beginPath(); k.arc(20, 18, 4.5, 0, TAU); k.fill();
        k.fillStyle = '#ffbd2e'; k.beginPath(); k.arc(34, 18, 4.5, 0, TAU); k.fill();
        k.fillStyle = '#27c93f'; k.beginPath(); k.arc(48, 18, 4.5, 0, TAU); k.fill();
        [['$ auto-edit --mode ai', '#94a3b8'], ['› Syncing subtitles & beats...', '#60a5fa'], ['✓ Export 1080×1920 PASS', '#2edba8']].forEach(([tx, c], i) => {
          const pr = clamp((u - i * 0.24) * 4);
          if (pr > 0) { k.fillStyle = c; k.font = '700 12.5px Menlo,monospace'; k.fillText(tx.slice(0, Math.ceil(tx.length * pr)), 22, 56 + i * 32); }
        }); break;
      }
      case 7: {
        k.fillStyle = '#0f1422'; k.fillRect(0, 0, w, h);
        const full = '把 AI 当作资深搭档，而不是搜索引擎。';
        const sh = full.slice(0, Math.floor(u * (full.length + 5)));
        k.fillStyle = '#f8fafc'; k.font = '800 16.5px sans-serif'; k.fillText(sh, 24, h / 2 + 6);
        if (Math.floor(t * 3.2) % 2 === 0) { k.fillStyle = '#f5c451'; k.fillRect(26 + k.measureText(sh).width, h / 2 - 14, 8, 22); }
        break;
      }
      case 8: {
        grid(k, w, h, '#101524');
        const tks = [['深度', '#3b82f6'], ['思考', '#f59e0b'], ['的', '#10b981'], ['本质', '#ec4899'], ['是', '#8b5cf6'], ['提问', '#06b6d4']];
        let cx = 20;
        tks.forEach(([tk, c], i) => {
          const sp = eOut(clamp((u - i * 0.1) * 3.2)), tw = tk.length * 18 + 18;
          k.save(); k.globalAlpha = sp; k.translate(0, (1 - sp) * 16);
          rr(k, cx, h / 2 - 22, tw, 40, 8); k.fillStyle = c + '33'; k.fill(); k.strokeStyle = c; k.lineWidth = 2; k.stroke();
          k.fillStyle = '#fff'; k.font = '800 14px sans-serif'; k.fillText(tk, cx + 9, h / 2 + 4);
          k.fillStyle = c; k.font = '700 10px monospace'; k.fillText('#' + (1040 + i * 37), cx + 6, h / 2 + 32);
          k.restore(); cx += tw + 7;
        }); break;
      }
      case 9: {
        k.fillStyle = '#0a0f1e'; k.fillRect(0, 0, w, h);
        const ws = ['苏格拉底', '追问', '本质', '真理'], act = Math.floor(u * 4) % 4;
        ws.forEach((wd, i) => {
          const y = 26 + i * 32;
          k.fillStyle = i === act ? '#ffe14d' : '#cbd5e1'; k.font = '800 13px sans-serif';
          k.fillText(wd, 20, y + 6); k.fillText(wd, w - 76, y + 6);
          k.strokeStyle = i === act ? '#ffe14d' : 'rgba(245,196,81,0.35)'; k.lineWidth = i === act ? 3.5 : 1.5;
          k.beginPath(); k.moveTo(86, 26 + act * 32); k.bezierCurveTo(w * 0.4, 26 + act * 32, w * 0.6, y, w - 84, y); k.stroke();
        }); break;
      }
      case 10: {
        grid(k, w, h); const hit = Math.floor(u * 5) % 5;
        for (let i = 0; i < 5; i++) {
          const rx = 20 + i * 76, on = i === hit || i === (hit + 2) % 5;
          rr(k, rx, 22, 62, 72, 7); k.fillStyle = on ? 'rgba(245,196,81,0.24)' : 'rgba(255,255,255,0.06)'; k.fill();
          k.strokeStyle = on ? '#f5c451' : 'rgba(255,255,255,0.18)'; k.lineWidth = on ? 2 : 1; k.stroke();
          k.fillStyle = on ? '#ffe14d' : '#64748b'; k.font = '700 10.5px monospace'; k.fillText('DOC ' + (i + 1), rx + 12, 62);
        }
        rr(k, 20, h - 46, w - 40, 28, 8); k.fillStyle = '#122923'; k.fill(); k.strokeStyle = '#2edba8'; k.stroke();
        k.fillStyle = '#2edba8'; k.font = '800 12px sans-serif'; k.fillText(`✓ RAG 精准命中 DOC ${hit + 1} & DOC ${(hit + 2) % 5 + 1}`, 34, h - 27);
        break;
      }
      case 11: { // 4-Slot Prompt Builder
        grid(k, w, h, '#101526');
        [['角色', '#4c8dff'], ['任务', '#f5c451'], ['约束', '#ff5459'], ['格式', '#2edba8']].forEach(([s, c], i) => {
          const on = u > i * 0.2;
          rr(k, 18 + i * 98, h / 2 - 28, 88, 56, 10);
          k.fillStyle = on ? c + '2a' : 'rgba(255,255,255,0.04)'; k.fill();
          k.strokeStyle = on ? c : 'rgba(255,255,255,0.16)'; k.lineWidth = 2; k.stroke();
          k.fillStyle = on ? '#fff' : '#64748b'; k.font = '800 14px sans-serif'; k.textAlign = 'center';
          k.fillText(on ? '✓ ' + s : s, 62 + i * 98, h / 2 + 5);
        }); k.textAlign = 'left'; break;
      }
      case 12: { // Model Benchmark Bars
        grid(k, w, h, '#0e1424');
        [['Gemini', 0.94, '#f5c451'], ['Claude', 0.89, '#4c8dff'], ['GPT', 0.85, '#2edba8']].forEach(([nm, v, c], i) => {
          const y = 30 + i * 42;
          k.fillStyle = '#e2e8f0'; k.font = '800 13px sans-serif'; k.fillText(nm, 20, y + 16);
          rr(k, 88, y, (w - 150) * v * p, 24, 6); k.fillStyle = c; k.fill();
          k.fillStyle = c; k.font = '800 12px monospace'; k.fillText(Math.round(v * 100 * p) + '', 96 + (w - 150) * v * p, y + 17);
        }); break;
      }
      case 13: { // Multi-Model Router
        grid(k, w, h, '#0b1120');
        const cy = h / 2;
        [['推理模型', 0.22, '#f5c451'], ['生图模型', 0.5, '#ec4899'], ['代码模型', 0.78, '#2edba8']].forEach(([lb, ry, c], i) => {
          const ty = h * ry;
          k.strokeStyle = c; k.lineWidth = 2.2; k.beginPath(); k.moveTo(96, cy); k.bezierCurveTo(w * 0.45, cy, w * 0.55, ty, w - 110, ty); k.stroke();
          const dt = (u + i * 0.28) % 1;
          k.fillStyle = '#fff'; k.beginPath(); k.arc(lerp(96, w - 110, dt), lerp(cy, ty, eIO(dt)), 4.5, 0, TAU); k.fill();
          rr(k, w - 108, ty - 14, 88, 28, 7); k.fillStyle = '#172036'; k.fill(); k.strokeStyle = c; k.stroke();
          k.fillStyle = c; k.font = '800 11.5px sans-serif'; k.textAlign = 'center'; k.fillText(lb, w - 64, ty + 4);
        });
        rr(k, 18, cy - 20, 78, 40, 10); k.fillStyle = '#4c8dff'; k.fill();
        k.fillStyle = '#fff'; k.font = '900 12px sans-serif'; k.fillText('智能路由', 57, cy + 4); k.textAlign = 'left'; break;
      }
      case 14: { // CoT Tree with pruned wrong branch
        grid(k, w, h, '#0e1322');
        k.strokeStyle = 'rgba(255,84,89,0.5)'; k.lineWidth = 2; k.beginPath(); k.moveTo(76, h / 2); k.lineTo(190, 42); k.stroke();
        k.strokeStyle = '#2edba8'; k.lineWidth = 3; k.beginPath(); k.moveTo(76, h / 2); k.lineTo(190, h - 42); k.lineTo(lerp(190, 330, p), h - 42); k.stroke();
        rr(k, 18, h / 2 - 16, 60, 32, 8); k.fillStyle = '#4c8dff'; k.fill(); k.fillStyle = '#fff'; k.font = '800 11px sans-serif'; k.fillText('问题', 36, h / 2 + 4);
        rr(k, 190, 26, 98, 30, 8); k.fillStyle = 'rgba(255,84,89,0.2)'; k.fill(); k.strokeStyle = '#ff5459'; k.stroke();
        k.fillStyle = '#fca5a5'; k.fillText('✗ 误区剪枝', 202, 45);
        rr(k, 190, h - 58, 92, 30, 8); k.fillStyle = 'rgba(46,219,168,0.2)'; k.fill(); k.strokeStyle = '#2edba8'; k.stroke();
        k.fillStyle = '#6ee7b7'; k.fillText('✓ 推导中', 204, h - 39);
        if (p > 0.7) { rr(k, 316, h - 58, 86, 30, 8); k.fillStyle = '#f5c451'; k.fill(); k.fillStyle = '#0b0d14'; k.fillText('最优结论', 330, h - 39); }
        break;
      }
      case 15: { // Function Calling Loop
        grid(k, w, h, '#0c1324');
        const ang = u * TAU;
        k.strokeStyle = 'rgba(76,141,255,0.4)'; k.lineWidth = 3;
        k.beginPath(); k.ellipse(w / 2, h / 2, 118, 44, 0, 0, TAU); k.stroke();
        k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(w / 2 + Math.cos(ang) * 118, h / 2 + Math.sin(ang) * 44, 6.5, 0, TAU); k.fill();
        rr(k, 38, h / 2 - 20, 96, 40, 10); k.fillStyle = '#1d2d52'; k.fill(); k.strokeStyle = '#4c8dff'; k.stroke();
        k.fillStyle = '#fff'; k.font = '800 12px sans-serif'; k.fillText('LLM 大脑', 56, h / 2 + 4);
        rr(k, w - 134, h / 2 - 20, 96, 40, 10); k.fillStyle = '#122b25'; k.fill(); k.strokeStyle = '#2edba8'; k.stroke();
        k.fillStyle = '#2edba8'; k.fillText('外部 API', w - 114, h / 2 + 4); break;
      }
      case 16: { // Cursor Click Ripple
        k.fillStyle = '#131a2c'; k.fillRect(0, 0, w, h);
        rr(k, 28, 20, w - 56, h - 40, 10); k.fillStyle = '#1b243b'; k.fill();
        rr(k, w * 0.52, h * 0.4, 100, 34, 8); k.fillStyle = '#f5c451'; k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 12.5px sans-serif'; k.textAlign = 'center'; k.fillText('立即生成', w * 0.52 + 50, h * 0.4 + 21);
        const cx = lerp(74, w * 0.52 + 50, eIO(clamp(u * 1.8))), cy = lerp(h - 32, h * 0.4 + 17, eIO(clamp(u * 1.8)));
        if (u > 0.55) { k.strokeStyle = '#ffe14d'; k.lineWidth = 2.5; k.beginPath(); k.arc(cx, cy, (u - 0.55) * 76, 0, TAU); k.stroke(); }
        k.fillStyle = '#fff'; k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + 14, cy + 7); k.lineTo(cx + 6, cy + 16); k.closePath(); k.fill();
        k.textAlign = 'left'; break;
      }
      case 17: { // UI Spotlight Mask
        k.fillStyle = '#1e293b'; k.fillRect(0, 0, w, h);
        for (let i = 0; i < 4; i++) { rr(k, 22 + i * 95, 28, 82, 112, 8); k.fillStyle = '#334155'; k.fill(); }
        const sx = lerp(65, w - 65, (Math.sin(t * 2) + 1) / 2);
        k.fillStyle = 'rgba(5,8,16,0.72)'; k.fillRect(0, 0, w, h);
        k.save(); k.beginPath(); k.arc(sx, h / 2, 46, 0, TAU); k.clip();
        k.fillStyle = '#2563eb'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#fff'; k.font = '800 13px sans-serif'; k.textAlign = 'center'; k.fillText('重点区域', sx, h / 2 + 5);
        k.restore();
        k.strokeStyle = '#ffe14d'; k.lineWidth = 3; k.beginPath(); k.arc(sx, h / 2, 46, 0, TAU); k.stroke(); k.textAlign = 'left'; break;
      }
      case 18: { // Drag & Drop File Upload
        grid(k, w, h, '#0e1424');
        rr(k, 140, 24, w - 166, h - 48, 12); k.setLineDash([7, 5]); k.strokeStyle = '#4c8dff'; k.lineWidth = 2; k.stroke(); k.setLineDash([]);
        k.fillStyle = '#94a3b8'; k.font = '700 12px sans-serif'; k.fillText('松手解析 PDF / Excel', 194, h / 2 + 4);
        const fx = lerp(24, 210, eIO(clamp(u * 2)));
        rr(k, fx, h / 2 - 28, 70, 56, 8); k.fillStyle = '#ff5459'; k.fill();
        k.fillStyle = '#fff'; k.font = '900 14px sans-serif'; k.fillText('PDF', fx + 20, h / 2 + 5); break;
      }
      case 19: { // Temperature Slider
        grid(k, w, h, '#101525');
        const v = (Math.sin(t * 2.1) + 1) / 2, kx = lerp(52, w - 52, v);
        k.strokeStyle = 'rgba(255,255,255,0.18)'; k.lineWidth = 8; k.lineCap = 'round';
        k.beginPath(); k.moveTo(52, h / 2 + 12); k.lineTo(w - 52, h / 2 + 12); k.stroke();
        const g = k.createLinearGradient(52, 0, w - 52, 0); g.addColorStop(0, '#38bdf8'); g.addColorStop(1, '#f97316');
        k.strokeStyle = g; k.beginPath(); k.moveTo(52, h / 2 + 12); k.lineTo(kx, h / 2 + 12); k.stroke();
        k.fillStyle = '#fff'; k.beginPath(); k.arc(kx, h / 2 + 12, 12, 0, TAU); k.fill();
        k.fillStyle = '#ffe14d'; k.font = '900 16px monospace'; k.textAlign = 'center';
        k.fillText(`Temperature = ${(0.1 + v * 0.9).toFixed(2)}`, w / 2, 48);
        k.fillStyle = '#94a3b8'; k.font = '700 11px sans-serif'; k.fillText('严谨逻辑', 64, h - 22); k.fillText('发散创意', w - 64, h - 22);
        k.textAlign = 'left'; break;
      }
      case 20: { // Voice to Text Waveform
        k.fillStyle = '#0c1220'; k.fillRect(0, 0, w, h);
        for (let i = 0; i < 24; i++) {
          const bh = 10 + Math.abs(Math.sin(t * 6 + i * 0.45)) * 44;
          k.fillStyle = i % 2 ? '#4c8dff' : '#2edba8'; rr(k, 26 + i * 15, 62 - bh / 2, 8, bh, 4); k.fill();
        }
        rr(k, 24, h - 48, w - 48, 30, 8); k.fillStyle = '#182238'; k.fill();
        k.fillStyle = '#ffe14d'; k.font = '700 12.5px sans-serif';
        const sub = '实时语音识别：帮我整理今天的AI工作流…';
        k.fillText(sub.slice(0, Math.floor(u * sub.length) + 4), 36, h - 28); break;
      }
      case 21: { // Diffusion Denoise Steps
        k.fillStyle = '#0e1320'; k.fillRect(0, 0, w, h);
        const step = Math.floor(u * 4); // 0=noisy, 1=coarse, 2=mid, 3=sharp
        const sz = [20, 12, 6, 0][step];
        if (sz > 0) {
          for (let x = 30; x < w - 30; x += sz) for (let y = 20; y < h - 36; y += sz) {
            const hue = (x * 1.1 + y * 1.4 + step * 50) % 360;
            k.fillStyle = `hsla(${hue},65%,${42 + ((x * y) % 25)}%,0.85)`; k.fillRect(x, y, sz - 1, sz - 1);
          }
        } else {
          const g = k.createLinearGradient(30, 20, w - 30, h - 36); g.addColorStop(0, '#1d4ed8'); g.addColorStop(1, '#f59e0b');
          k.fillStyle = g; rr(k, 30, 20, w - 60, h - 56, 10); k.fill();
          k.fillStyle = '#fff'; k.font = '900 18px sans-serif'; k.textAlign = 'center'; k.fillText('✨ 高清生成完成', w / 2, h / 2); k.textAlign = 'left';
        }
        k.fillStyle = '#ffe14d'; k.font = '800 11px monospace'; k.fillText(`Denoise Step ${step + 1}/4`, 30, h - 14); break;
      }
      case 22: { // Copy Code Snippet Toast
        k.fillStyle = '#0a0f1c'; k.fillRect(0, 0, w, h);
        rr(k, 20, 20, w - 40, h - 40, 10); k.fillStyle = '#141c2f'; k.fill(); k.strokeStyle = '#334155'; k.stroke();
        k.fillStyle = '#93c5fd'; k.font = '700 12px Menlo,monospace'; k.fillText('const prompt = "Act as an expert";', 34, 72);
        k.fillText('await ai.generate(prompt);', 34, 100);
        const copied = u > 0.5;
        rr(k, w - 118, 30, 86, 26, 6); k.fillStyle = copied ? '#2edba8' : '#334155'; k.fill();
        k.fillStyle = copied ? '#061310' : '#fff'; k.font = '800 11px sans-serif'; k.textAlign = 'center';
        k.fillText(copied ? '✓ 已复制' : 'Copy Code', w - 75, 47); k.textAlign = 'left'; break;
      }
      case 23: { // Markdown Split Render
        k.fillStyle = '#0d1322'; k.fillRect(0, 0, w, h);
        rr(k, 16, 18, w * 0.45, h - 36, 8); k.fillStyle = '#141c2e'; k.fill();
        k.fillStyle = '#94a3b8'; k.font = '700 11.5px Menlo,monospace';
        k.fillText('# AI 提效指南', 26, 54); k.fillText('**核心秘诀**', 26, 82); k.fillText('- 结构化输入', 26, 108);
        rr(k, w * 0.52, 18, w * 0.44, h - 36, 8); k.fillStyle = '#f8f5ef'; k.fill();
        k.save(); k.globalAlpha = p;
        k.fillStyle = '#111827'; k.font = '900 16px sans-serif'; k.fillText('AI 提效指南', w * 0.56, 56);
        k.fillStyle = '#e53935'; k.font = '800 13px sans-serif'; k.fillText('核心秘诀', w * 0.56, 84);
        k.fillStyle = '#334155'; k.font = '600 12px sans-serif'; k.fillText('• 结构化输入', w * 0.56, 110);
        k.restore(); break;
      }
      case 24: { // JSON Scanner
        k.fillStyle = '#090e1a'; k.fillRect(0, 0, w, h);
        const rows = ['{', '  "model": "gemini-pro",', '  "tokens": 12480,', '  "status": "ok"', '}'];
        const hi = Math.floor(u * 3) + 1;
        rr(k, 18, 22 + hi * 25, w - 36, 22, 4); k.fillStyle = 'rgba(245,196,81,0.22)'; k.fill();
        k.font = '700 12px Menlo,monospace';
        rows.forEach((r, i) => { k.fillStyle = i === hi ? '#ffe14d' : '#94a3b8'; k.fillText(r, 28, 37 + i * 25); }); break;
      }
      case 25: { // Prompt Variable Swap
        grid(k, w, h, '#101626');
        const roles = ['财经博主', 'AI 讲师', '产品经理', '哲学作者'];
        const cur = roles[Math.floor(u * 4) % 4];
        k.fillStyle = '#e2e8f0'; k.font = '800 16px sans-serif'; k.fillText('请你扮演一位资深', 28, h / 2 + 6);
        rr(k, 178, h / 2 - 20, 112, 36, 8); k.fillStyle = '#f5c451'; k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 16px sans-serif'; k.textAlign = 'center'; k.fillText(`[${cur}]`, 234, h / 2 + 5);
        k.textAlign = 'left'; k.fillStyle = '#e2e8f0'; k.fillText('拆解…', 298, h / 2 + 6); break;
      }
      case 26: { // Human vs AI Speed Race
        grid(k, w, h, '#0d1322');
        k.fillStyle = '#2edba8'; k.font = '800 13px sans-serif'; k.fillText('⚡ AI 工作流 (30秒)', 22, 46);
        rr(k, 22, 56, (w - 44) * eOut(clamp(u * 2.5)), 22, 6); k.fillStyle = '#2edba8'; k.fill();
        k.fillStyle = '#94a3b8'; k.fillText('🐢 传统纯人工 (3小时)', 22, 112);
        rr(k, 22, 122, (w - 44) * (0.08 + u * 0.2), 22, 6); k.fillStyle = '#ff5459'; k.fill(); break;
      }
      case 27: { // Multi-Agent Handoff
        grid(k, w, h, '#0b1222');
        const active = Math.floor(u * 3) % 3;
        [['策划 Agent', '#4c8dff'], ['写手 Agent', '#f5c451'], ['质检 Agent', '#2edba8']].forEach(([lb, c], i) => {
          const cx = 74 + i * 136, on = i === active;
          k.fillStyle = on ? c : '#1e293b'; k.beginPath(); k.arc(cx, h / 2 - 12, on ? 28 : 22, 0, TAU); k.fill();
          k.fillStyle = on ? '#0b0d14' : '#94a3b8'; k.font = '900 14px sans-serif'; k.textAlign = 'center'; k.fillText('A' + (i + 1), cx, h / 2 - 7);
          k.fillStyle = on ? c : '#64748b'; k.font = '700 12px sans-serif'; k.fillText(lb, cx, h / 2 + 38);
        }); k.textAlign = 'left'; break;
      }
      case 28: { // Cron Clock Trigger
        grid(k, w, h, '#0e1424');
        const cx = 92, cy = h / 2;
        k.strokeStyle = '#4c8dff'; k.lineWidth = 4; k.beginPath(); k.arc(cx, cy, 44, 0, TAU); k.stroke();
        const ang = -Math.PI / 2 + u * TAU;
        k.strokeStyle = '#ffe14d'; k.lineWidth = 3; k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + Math.cos(ang) * 32, cy + Math.sin(ang) * 32); k.stroke();
        const fired = u > 0.75 || u < 0.15;
        rr(k, 168, cy - 24, 218, 48, 10); k.fillStyle = fired ? 'rgba(46,219,168,0.22)' : '#1a2338'; k.fill();
        k.strokeStyle = fired ? '#2edba8' : '#334155'; k.stroke();
        k.fillStyle = fired ? '#2edba8' : '#94a3b8'; k.font = '800 13px sans-serif';
        k.fillText(fired ? '✓ 08:00 自动触发日报发送' : '⏳ 等待 Cron 定时触发…', 184, cy + 5); break;
      }
      case 29: { // Hallucination Fact Check
        k.fillStyle = '#121521'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#fca5a5'; k.font = '800 14px sans-serif'; k.fillText('AI 编造数据：某年增长 900%', 28, 56);
        k.strokeStyle = '#ff4d4f'; k.lineWidth = 3.5; k.beginPath(); k.moveTo(24, 52); k.lineTo(lerp(24, 240, p), 52); k.stroke();
        k.save(); k.globalAlpha = clamp((u - 0.35) * 3);
        rr(k, 24, 84, w - 48, 48, 10); k.fillStyle = 'rgba(76,141,255,0.18)'; k.fill(); k.strokeStyle = '#4c8dff'; k.stroke();
        k.fillStyle = '#93c5fd'; k.font = '800 13px sans-serif'; k.fillText('✓ 联网核验修正：官方公告数据为 80%', 38, 113);
        k.restore(); break;
      }
      case 30: { // Context Window Meter
        grid(k, w, h, '#0c1220');
        const fill = (Math.sin(t * 1.8) + 1) / 2;
        rr(k, 28, 66, w - 56, 36, 10); k.fillStyle = '#1a2338'; k.fill();
        rr(k, 28, 66, (w - 56) * fill, 36, 10); k.fillStyle = fill > 0.8 ? '#ff5459' : '#2edba8'; k.fill();
        k.fillStyle = '#fff'; k.font = '800 14px monospace'; k.fillText(`Context Window: ${Math.round(fill * 128)}K / 128K`, 28, 48);
        k.fillStyle = fill > 0.8 ? '#fca5a5' : '#94a3b8'; k.font = '700 12px sans-serif';
        k.fillText(fill > 0.8 ? '⚠ 记忆接近上限，建议开启新会话' : '● 上下文充足，保持连贯记忆', 28, 128); break;
      }
      case 31: { // Mobile AI Demo Frame
        grid(k, w, h, '#0e1426');
        rr(k, w / 2 - 48, 12, 96, h - 24, 16); k.fillStyle = '#1e293b'; k.fill(); k.strokeStyle = '#64748b'; k.lineWidth = 2.5; k.stroke();
        rr(k, w / 2 - 36, 34, 72, 22, 6); k.fillStyle = '#4c8dff'; k.fill();
        rr(k, w / 2 - 36, 66, 72 * p, 28, 6); k.fillStyle = '#f5c451'; k.fill();
        rr(k, w / 2 - 14, 18, 28, 4, 2); k.fillStyle = '#0f172a'; k.fill(); break;
      }
      case 32: { // Extension Sidebar Slide
        k.fillStyle = '#151c2e'; k.fillRect(0, 0, w, h);
        k.fillStyle = '#334155'; for (let i = 0; i < 4; i++) rr(k, 22, 24 + i * 32, 190, 18, 4), k.fill();
        const sw = lerp(0, 162, eIO((Math.sin(t * 2) + 1) / 2));
        k.fillStyle = '#10182b'; k.fillRect(w - sw, 0, sw, h);
        k.strokeStyle = '#f5c451'; k.lineWidth = 2; k.beginPath(); k.moveTo(w - sw, 0); k.lineTo(w - sw, h); k.stroke();
        if (sw > 80) { k.fillStyle = '#ffe14d'; k.font = '800 12px sans-serif'; k.fillText('✨ AI 侧边栏摘要', w - sw + 14, 42); }
        break;
      }
      case 33: { // TL;DR 3-Bullet Summary
        grid(k, w, h, '#0f1525');
        for (let i = 0; i < 3; i++) {
          const sp = eOut(clamp((u - i * 0.2) * 3));
          k.save(); k.globalAlpha = sp; k.translate((1 - sp) * 24, 0);
          rr(k, 26, 24 + i * 44, w - 52, 34, 8); k.fillStyle = '#1a2338'; k.fill();
          k.fillStyle = '#f5c451'; k.fillRect(26, 24 + i * 44, 5, 34);
          k.fillStyle = '#f8fafc'; k.font = '800 12.5px sans-serif';
          k.fillText(`0${i + 1}. 核心干货提炼要点 #${i + 1}`, 42, 45 + i * 44);
          k.restore();
        } break;
      }
      case 34: { // Spreadsheet AI Autofill
        k.fillStyle = '#0e1624'; k.fillRect(0, 0, w, h);
        const filled = Math.floor(u * 5);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
          const x = 28 + c * 122, y = 24 + r * 32;
          k.strokeStyle = 'rgba(255,255,255,0.14)'; k.strokeRect(x, y, 122, 32);
          if (c === 2 && r < filled) {
            k.fillStyle = 'rgba(46,219,168,0.22)'; k.fillRect(x + 1, y + 1, 120, 30);
            k.fillStyle = '#2edba8'; k.font = '800 11.5px monospace'; k.fillText('=AI("分类") ✓', x + 12, y + 20);
          } else if (c < 2) {
            k.fillStyle = '#94a3b8'; k.font = '600 11px sans-serif'; k.fillText(`数据 ${r + 1}-${c + 1}`, x + 12, y + 20);
          }
        } break;
      }
      case 35: { // Auto Mindmap Growth
        grid(k, w, h, '#0b1120');
        const cx = w / 2, cy = h / 2;
        [[-130, -44, '#4c8dff'], [-130, 44, '#2edba8'], [130, -44, '#f5c451'], [130, 44, '#ec4899']].forEach(([dx, dy, c]) => {
          k.strokeStyle = c; k.lineWidth = 2.5;
          k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + dx * p, cy + dy * p); k.stroke();
          if (p > 0.6) { rr(k, cx + dx - 34, cy + dy - 14, 68, 28, 8); k.fillStyle = c; k.fill(); }
        });
        rr(k, cx - 44, cy - 18, 88, 36, 10); k.fillStyle = '#fff'; k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 13px sans-serif'; k.textAlign = 'center'; k.fillText('核心主题', cx, cy + 5); k.textAlign = 'left'; break;
      }
      case 36: { // Debug Error to Fix
        k.fillStyle = '#0c101c'; k.fillRect(0, 0, w, h);
        const fixed = u > 0.52;
        rr(k, 22, 44, w - 44, 42, 8); k.fillStyle = fixed ? 'rgba(46,219,168,0.16)' : 'rgba(255,84,89,0.18)'; k.fill();
        k.strokeStyle = fixed ? '#2edba8' : '#ff5459'; k.stroke();
        k.fillStyle = fixed ? '#2edba8' : '#fca5a5'; k.font = '800 13px Menlo,monospace';
        k.fillText(fixed ? '✓ AI Fix Applied: 0 Errors' : '✗ TypeError: undefined variable', 36, 70);
        rr(k, w / 2 - 58, 108, 116, 30, 8); k.fillStyle = fixed ? '#2edba8' : '#f5c451'; k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 12px sans-serif'; k.textAlign = 'center'; k.fillText(fixed ? '修复完成 ✓' : '✨ AI 一键修复', w / 2, 128); k.textAlign = 'left'; break;
      }
      case 37: { // Local Privacy Shield
        grid(k, w, h, '#091418');
        const cx = w / 2, cy = h / 2;
        k.strokeStyle = '#2edba8'; k.lineWidth = 3.5;
        k.beginPath(); k.moveTo(cx, cy - 52); k.lineTo(cx + 46, cy - 32); k.lineTo(cx + 38, cy + 26); k.lineTo(cx, cy + 54); k.lineTo(cx - 38, cy + 26); k.lineTo(cx - 46, cy - 32); k.closePath();
        k.fillStyle = `rgba(46,219,168,${0.12 + Math.sin(t * 3) * 0.08})`; k.fill(); k.stroke();
        k.fillStyle = '#fff'; k.font = '900 14px sans-serif'; k.textAlign = 'center'; k.fillText('LOCAL', cx, cy + 5); k.textAlign = 'left'; break;
      }
      case 38: { // Neural Network Signal
        k.fillStyle = '#080e1c'; k.fillRect(0, 0, w, h);
        const layers = [[70, [42, 85, 128]], [210, [30, 68, 106, 144]], [350, [56, 114]]];
        for (let l = 0; l < 2; l++) for (const y1 of layers[l][1]) for (const y2 of layers[l + 1][1]) {
          k.strokeStyle = 'rgba(76,141,255,0.28)'; k.lineWidth = 1.4;
          k.beginPath(); k.moveTo(layers[l][0], y1); k.lineTo(layers[l + 1][0], y2); k.stroke();
          const f = (u * 2 - l * 0.45);
          if (f > 0 && f < 1) { k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(lerp(layers[l][0], layers[l + 1][0], f), lerp(y1, y2, f), 3, 0, TAU); k.fill(); }
        }
        layers.forEach(([x, ys]) => ys.forEach(y => { k.fillStyle = '#4c8dff'; k.beginPath(); k.arc(x, y, 7, 0, TAU); k.fill(); })); break;
      }
      case 39: { // Semantic Embedding Space
        grid(k, w, h, '#0b1020');
        const clusters = [[110, 60, '#f5c451', '哲学'], [290, 54, '#2edba8', 'AI'], [210, 126, '#4c8dff', '财经']];
        clusters.forEach(([cx, cy, c, lb], ci) => {
          for (let i = 0; i < 6; i++) {
            const dx = Math.cos(i * 1.1 + ci) * lerp(58, 18, p), dy = Math.sin(i * 1.3 + ci) * lerp(38, 14, p);
            k.fillStyle = c; k.beginPath(); k.arc(cx + dx, cy + dy, 4.5, 0, TAU); k.fill();
          }
          k.fillStyle = '#fff'; k.font = '800 11.5px sans-serif'; k.fillText(lb, cx - 12, cy + 4);
        }); break;
      }
      case 40: { // Step Checklist Tick
        grid(k, w, h, '#101524');
        ['Step 1 · 拆解目标', 'Step 2 · 喂入参考案例', 'Step 3 · 迭代优化输出'].forEach((s, i) => {
          const done = u > i * 0.28 + 0.12;
          rr(k, 28, 22 + i * 44, 24, 24, 6); k.fillStyle = done ? '#2edba8' : '#1e293b'; k.fill();
          if (done) { k.fillStyle = '#061310'; k.font = '900 15px sans-serif'; k.fillText('✓', 34, 40 + i * 44); }
          k.fillStyle = done ? '#fff' : '#64748b'; k.font = '800 14px sans-serif'; k.fillText(s, 64, 40 + i * 44);
        }); break;
      }
      case 41: { // Batch File Auto-Sort
        grid(k, w, h, '#0d1323');
        const folders = [['文档', 70, '#4c8dff'], ['图片', 210, '#f5c451'], ['视频', 350, '#2edba8']];
        folders.forEach(([lb, x, c]) => {
          rr(k, x - 38, h - 54, 76, 38, 8); k.fillStyle = c + '33'; k.fill(); k.strokeStyle = c; k.stroke();
          k.fillStyle = c; k.font = '800 12px sans-serif'; k.textAlign = 'center'; k.fillText(lb, x, h - 30);
        });
        for (let i = 0; i < 6; i++) {
          const tgt = folders[i % 3];
          const fx = lerp(50 + i * 62, tgt[1], p), fy = lerp(28, h - 48, p);
          rr(k, fx - 10, fy - 12, 20, 24, 3); k.fillStyle = tgt[2]; k.fill();
        } k.textAlign = 'left'; break;
      }
      case 42: { // AI Search Funnel
        grid(k, w, h, '#0c1120');
        k.strokeStyle = '#4c8dff'; k.lineWidth = 2.5;
        k.beginPath(); k.moveTo(80, 26); k.lineTo(w - 80, 26); k.lineTo(w / 2 + 28, 108); k.lineTo(w / 2 - 28, 108); k.closePath();
        k.fillStyle = 'rgba(76,141,255,0.16)'; k.fill(); k.stroke();
        for (let i = 0; i < 6; i++) {
          const dt = (u + i * 0.16) % 1;
          k.fillStyle = '#ffe14d'; k.beginPath(); k.arc(lerp(100 + i * 44, w / 2, dt), lerp(16, 134, dt), 4, 0, TAU); k.fill();
        }
        rr(k, w / 2 - 64, 122, 128, 30, 8); k.fillStyle = '#2edba8'; k.fill();
        k.fillStyle = '#061310'; k.font = '900 12px sans-serif'; k.textAlign = 'center'; k.fillText('1 份深度报告', w / 2, 142); k.textAlign = 'left'; break;
      }
      case 43: { // PDF Laser Scan Extract
        k.fillStyle = '#0d1220'; k.fillRect(0, 0, w, h);
        rr(k, w / 2 - 68, 16, 136, h - 32, 8); k.fillStyle = '#f8f5ef'; k.fill();
        for (let i = 0; i < 5; i++) { k.fillStyle = '#cbd5e1'; k.fillRect(w / 2 - 50, 34 + i * 20, 100, 8); }
        const ly = lerp(20, h - 22, (Math.sin(t * 2.8) + 1) / 2);
        k.fillStyle = 'rgba(56,189,248,0.35)'; k.fillRect(w / 2 - 74, ly - 8, 148, 16);
        k.fillStyle = '#38bdf8'; k.fillRect(w / 2 - 76, ly, 152, 2.5); break;
      }
      case 44: { // PIP Instructor Bubble
        k.fillStyle = '#151d30'; k.fillRect(0, 0, w, h);
        rr(k, 20, 18, w - 40, h - 36, 10); k.fillStyle = '#1f2942'; k.fill();
        k.fillStyle = '#64748b'; k.font = '700 13px sans-serif'; k.fillText('主屏幕实操演示画面', 120, 60);
        const pulse = 32 + Math.sin(t * 7) * 4;
        k.strokeStyle = '#2edba8'; k.lineWidth = 3; k.beginPath(); k.arc(72, h - 54, pulse, 0, TAU); k.stroke();
        k.fillStyle = '#f5c451'; k.beginPath(); k.arc(72, h - 54, 26, 0, TAU); k.fill();
        k.fillStyle = '#0b0d14'; k.font = '900 12px sans-serif'; k.textAlign = 'center'; k.fillText('讲师', 72, h - 50); k.textAlign = 'left'; break;
      }
      case 45: { // Hotkey Sequence Strip
        grid(k, w, h, '#101524');
        const idx = Math.floor(u * 3) % 3;
        ['⌘ C', '⌘ Tab', '⌘ V'].forEach((hk, i) => {
          const on = i === idx;
          rr(k, 30 + i * 130, h / 2 - 24, 102, 48, 10);
          k.fillStyle = on ? '#f5c451' : '#1e293b'; k.fill(); k.strokeStyle = on ? '#fff' : '#475569'; k.stroke();
          k.fillStyle = on ? '#0b0d14' : '#cbd5e1'; k.font = '900 16px sans-serif'; k.textAlign = 'center';
          k.fillText(hk, 81 + i * 130, h / 2 + 6);
        }); k.textAlign = 'left'; break;
      }
      case 46: { // Model Evolution Timeline
        grid(k, w, h, '#0c1222');
        k.strokeStyle = 'rgba(255,255,255,0.2)'; k.lineWidth = 3; k.beginPath(); k.moveTo(40, h / 2); k.lineTo(w - 40, h / 2); k.stroke();
        k.strokeStyle = '#f5c451'; k.beginPath(); k.moveTo(40, h / 2); k.lineTo(lerp(40, w - 40, p), h / 2); k.stroke();
        ['v1', 'v2', 'v3', 'v4'].forEach((v, i) => {
          const x = 52 + i * 105, on = p > i * 0.25;
          k.fillStyle = on ? '#f5c451' : '#334155'; k.beginPath(); k.arc(x, h / 2, on ? 12 : 8, 0, TAU); k.fill();
          k.fillStyle = on ? '#fff' : '#64748b'; k.font = '800 12px monospace'; k.textAlign = 'center'; k.fillText(v, x, h / 2 - 22);
        }); k.textAlign = 'left'; break;
      }
      case 47: { // Before/After Wipe Split
        const sx = lerp(60, w - 60, (Math.sin(t * 2) + 1) / 2);
        k.fillStyle = '#25171e'; k.fillRect(0, 0, sx, h);
        k.fillStyle = '#0f2924'; k.fillRect(sx, 0, w - sx, h);
        k.fillStyle = '#fca5a5'; k.font = '900 16px sans-serif'; k.fillText('传统痛点', 28, h / 2 + 6);
        k.fillStyle = '#6ee7b7'; k.fillText('AI 新解法', w - 108, h / 2 + 6);
        k.fillStyle = '#ffe14d'; k.fillRect(sx - 2, 0, 4, h);
        k.beginPath(); k.arc(sx, h / 2, 12, 0, TAU); k.fill(); break;
      }
      case 48: { // Pitfall Warning Banner
        k.fillStyle = '#181214'; k.fillRect(0, 0, w, h);
        const sc = u < 0.2 ? lerp(0.5, 1.05, eOut(u / 0.2)) : 1;
        k.save(); k.translate(w / 2, h / 2); k.scale(sc, sc);
        rr(k, -172, -34, 344, 68, 10); k.fillStyle = '#f5c451'; k.fill();
        rr(k, -166, -28, 332, 56, 7); k.fillStyle = '#1a1214'; k.fill();
        k.fillStyle = '#ff5459'; k.font = '900 20px sans-serif'; k.textAlign = 'center';
        k.fillText('⚠ 新手最易踩的 3 个坑', 0, 7); k.restore(); k.textAlign = 'left'; break;
      }
      case 49: { // Resource Pack CTA Card
        grid(k, w, h, '#0e1424');
        const dy = (1 - p) * 32;
        rr(k, 38, 32 + dy, w - 76, h - 64, 14); k.fillStyle = '#1b2640'; k.fill(); k.strokeStyle = '#f5c451'; k.lineWidth = 2; k.stroke();
        k.fillStyle = '#ffe14d'; k.font = '900 16px sans-serif'; k.fillText('🎁 免费领取 AI 提示词资料包', 62, 74 + dy);
        k.fillStyle = '#cbd5e1'; k.font = '700 12.5px sans-serif'; k.fillText('评论区回复关键词自动发你', 62, 104 + dy); break;
      }
      case 50: { // AI Skill Tree Unlock
        grid(k, w, h, '#0a1020');
        const nodes = [[w / 2, 138, '提问'], [w / 2 - 90, 88, 'Prompt'], [w / 2 + 90, 88, '工具'], [w / 2, 34, 'Agent']];
        [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, b], i) => {
          const on = u > i * 0.22;
          k.strokeStyle = on ? '#f5c451' : 'rgba(255,255,255,0.16)'; k.lineWidth = 2.5;
          k.beginPath(); k.moveTo(nodes[a][0], nodes[a][1]); k.lineTo(nodes[b][0], nodes[b][1]); k.stroke();
        });
        nodes.forEach(([x, y, lb], i) => {
          const on = u > i * 0.22;
          rr(k, x - 34, y - 14, 68, 28, 14); k.fillStyle = on ? '#f5c451' : '#1e293b'; k.fill();
          k.fillStyle = on ? '#0b0d14' : '#94a3b8'; k.font = '800 11.5px sans-serif'; k.textAlign = 'center'; k.fillText(lb, x, y + 4);
        }); k.textAlign = 'left'; break;
      }
    }
  };
})(window);
