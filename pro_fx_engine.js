/* Motion Vault V4 · Unified 150-Unique ProFX Engine Loader (Zero Duplicates!) */
(function (G) {
  const ai = (G.AI_FX_META || []).map(([demo, title, en, desc], i) => ({
    id: `FX-AI-${String(i + 1).padStart(2, '0')}`, sub: 'ai', demo, num: i + 1, title, en, desc,
    prompt: `使用 [FX-AI-${String(i + 1).padStart(2, '0')} ${title}] 做 AI 教学/科普画面表现`,
  }));
  const img = (G.IMG_FX_META || []).map(([demo, title, en, desc], i) => ({
    id: `FX-IMG-${String(i + 1).padStart(2, '0')}`, sub: 'image', demo, num: i + 1, title, en, desc,
    prompt: `使用 [FX-IMG-${String(i + 1).padStart(2, '0')} ${title}] 让静态图片动态呈现`,
  }));
  const vec = (G.VEC_FX_META || []).map(([demo, title, en, desc], i) => ({
    id: `FX-VEC-${String(i + 1).padStart(2, '0')}`, sub: 'vector', demo, num: i + 1, title, en, desc,
    prompt: `使用 [FX-VEC-${String(i + 1).padStart(2, '0')} ${title}] 强化节奏与观点表达`,
  }));
  G.PRO_FX_CATALOG = [...ai, ...img, ...vec];
  G.drawProFxCanvas = function (ctx, w, h, sec, sub, num) {
    if (sub === 'ai' && G.drawAIUnique) G.drawAIUnique(ctx, w, h, sec, num);
    else if (sub === 'image' && G.drawIMGUnique) G.drawIMGUnique(ctx, w, h, sec, num);
    else if (G.drawVECUnique) G.drawVECUnique(ctx, w, h, sec, num);
  };
})(window);
