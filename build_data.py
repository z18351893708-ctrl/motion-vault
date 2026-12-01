#!/usr/bin/env python3
"""
Motion Vault V4 Data Builder + Self-Contained GitHub Pages Web Asset Syncer.
Aggregates:
  1. 150 100%-Unique Original Live ProFX (50 AI + 50 Image + 50 Vector)
  2. 288 Live 60fps Motion-Prompt Effects (264 MIT + 24 NEW Motion3 -> 72 Motion Graphics!)
  3. 30 Real LottieFiles Free Featured JSON Animations (live lottie-web rendering!)
  4. 156+ Philosophy & Humanities Visual Assets
  5. 41 Characters (21 brand-new virtual illustrated characters + bespoke gouache + historical portraits)
  6. 23+ Landmarks (including 12+ Chinese domestic landmarks, deduplicated!)
  7. 24 Tech/PC/AI + 21 Metaphor Objects + 20 Business/Mood B-Roll
  8. 10 HD Mixkit Dynamic Video Backgrounds + 4 Overlays + 13 SFX + 4 BGM
Syncs lightweight GitHub-Pages-safe copies into ./web_assets/ so relative paths
work 100% identically on BOTH local http://127.0.0.1:8765/motion-vault/ AND GitHub Pages!
"""

import csv
import json
import shutil
from datetime import datetime
from pathlib import Path
from PIL import Image

VAULT = Path("/Volumes/扩展存储/antigravity/motion-vault")
WEB_ASSETS = VAULT / "web_assets"
ASSETS = Path("/Volumes/扩展存储/antigravity/auto-edit/assets")
MP_CAT = VAULT / "vendor/motion-prompt/api/v1/catalog.json"
V3_MANIFEST = VAULT / "data/v3_manifest.json"

PACK_GROUP_MAP = {
    "motion": ("motion", "动态图形"),
    "motion2": ("motion", "动态图形"),
    "motion3": ("motion", "动态图形"),
    "camera": ("camera", "运镜与转场"),
    "camera2": ("camera", "运镜与转场"),
    "diagram": ("diagram", "数据与图表"),
    "photo": ("photo", "摄影与光影"),
    "artstyle": ("artstyle", "美术风格"),
    "ui": ("ui_web", "界面与网页特效"),
    "lp": ("ui_web", "界面与网页特效"),
    "lp2": ("ui_web", "界面与网页特效"),
    "lp3": ("ui_web", "界面与网页特效"),
}

MOTION3_META = [
    ("弹性重力球", "Squash & Stretch Bounce", "入场与物理", "真实挤压拉伸弹性跳动，赋予圆点与图标物理生命力", "使用 motion3 弹性重力球挤压拉伸节奏"),
    ("轨道卫星环绕", "Orbital Satellites", "科技与空间", "三层椭圆轨道卫星错速公转，科技系统与生态结构绝配", "使用 motion3 轨道卫星环绕动效"),
    ("液态融合形变", "Liquid Metaball Morph", "有机与流体", "有机液态边界平滑蠕动，适合 AI 灵感、创意与未来感", "使用 motion3 液态融合形变动效"),
    ("霓虹激光路径", "Neon Laser Trace", "线条与光效", "发光青色激光沿折线高速扫绘，突出数据拐点与路径", "使用 motion3 霓虹激光路径描绘"),
    ("机械翻页时钟", "Flip Clock Counter", "数字与计时", "复古机械翻牌数字咔哒跳动，适合倒计时与核心数据", "使用 motion3 机械翻页时钟数字动效"),
    ("雷达扇形扫描", "Radar Ping Sweep", "科技与探测", "绿色雷达扇面旋转扫描并点亮脉冲目标点，适合洞察与检索", "使用 motion3 雷达扇形扫描探测"),
    ("多米诺波浪接力", "Domino Wave Cascade", "节奏与序列", "九枚彩色长条顺次波动传递，视觉韵律感拉满", "使用 motion3 多米诺波浪接力动效"),
    ("磁吸网格对齐", "Magnetic Snap Grid", "布局与秩序", "散乱色块瞬间磁吸对齐成秩序网格，隐喻梳理混乱", "使用 motion3 磁吸网格对齐动效"),
    ("错层裂变标题", "Kinetic Split Headline", "文字与排版", "大字沿中线上下反向滑入合体并弹出红线，强冲击开场", "使用 motion3 错层裂变标题动效"),
    ("双丝带正弦翻卷", "Kinetic Ribbon Wave", "有机与流体", "蓝金双丝带正弦波浪流动，流畅优雅的过渡装饰", "使用 motion3 双丝带正弦翻卷"),
    ("节拍音频均衡器", "Beat Equalizer Bars", "音乐与声波", "15 段彩色均衡柱随节拍律动，播客与旁白氛围神器", "使用 motion3 节拍音频均衡器"),
    ("旋涡粒子聚散", "Particle Vortex", "粒子与宇宙", "发光粒子沿螺旋向心汇集或发散，适合 AI 算力与思维汇聚", "使用 motion3 旋涡粒子聚散"),
    ("等距立体方块叠升", "Isometric Cube Stack", "3D 几何", "三层等距立体方块呼吸叠升，讲解架构分层与模块叠加", "使用 motion3 等距立体方块叠升"),
    ("手风琴卡片折展", "Accordion Card Expand", "界面与卡片", "四栏色卡轮流平滑展开聚焦当前项，多点并列讲解神器", "使用 motion3 手风琴卡片折展"),
    ("双束聚光灯交叉", "Dual Stage Spotlights", "光影与强调", "舞台双束金蓝追光交叉扫过核心词，大片登场仪式感", "使用 motion3 双束聚光灯交叉"),
    ("牛顿摆物理碰撞", "Newton's Cradle", "入场与物理", "五球物理碰撞动量传递，讲解因果链条与杠杆传导", "使用 motion3 牛顿摆物理碰撞"),
    ("三棱镜分光折射", "Prism Light Refract", "光影与强调", "一束白光穿过三棱镜折射出六色彩虹，象征深度拆解", "使用 motion3 三棱镜分光折射"),
    ("极客代码弹幕流", "Code Stream Ticker", "科技与空间", "深色控制台逐行打出关键脚本并高亮绿色通过状态", "使用 motion3 极客代码弹幕流"),
    ("礼花彩纸欢庆爆发", "Confetti Pop Celebration", "转场与强调", "五彩纸屑向四周弹性爆开并受重力飘落，成果欢呼必备", "使用 motion3 礼花彩纸欢庆爆发"),
    ("无穷循环光轨", "Infinity Loop Glow", "有机与流体", "金色光尾沿 ∞ 莫比乌斯轨迹循环奔流，象征正向飞轮", "使用 motion3 无穷循环光轨"),
    ("扑克扇形亮牌", "Card Deck Fan", "界面与卡片", "五张卡片自底部中心呈扇形优雅展开，展示多方案/案例", "使用 motion3 扑克扇形亮牌"),
    ("赛博条带错位故障", "Cyber Glitch Slice", "科技与探测", "红青色差叠加横向切条微震，AI 科技与反转重音必用", "使用 motion3 赛博条带错位故障"),
    ("呼吸同心波纹扩散", "Breathing Concentric Pulse", "转场与强调", "蓝色能量波纹自金色核心持续向外扩散，强调影响力", "使用 motion3 呼吸同心波纹扩散"),
    ("折纸菱形立体展开", "Origami Diamond Unfold", "3D 几何", "四片撞色折纸三角弹性旋转张开，现代感品牌片头", "使用 motion3 折纸菱形立体展开"),
]

BASE_CHAR_META = {
    "char_socrates.png": ("苏格拉底 · 手绘水粉思考者", "手绘水粉立绘 · 含透明抠图", "适合哲学科普、底层逻辑、苏格拉底式 AI 提问教学"),
    "char_ai_creator.png": ("AI 科技博主 · 蓝衬衫立绘", "手绘水粉立绘 · 含透明抠图", "爆款 AI 工具/Prompt 教学同款温暖水粉风主角立绘"),
    "char_v_female_ai.png": ("女 AI 知识博主 · 奶油针织衫", "手绘水粉立绘 · 含透明抠图", "温暖手绘水粉风女科技博主，向上指重点姿势"),
    "char_einstein.png": ("爱因斯坦 · 黑板公式肖像", "经典历史人物 · 公共领域", "适合第一性原理、科学思维与认知颠覆类讲解"),
    "char_aristotle.png": ("亚里士多德 · 古典大理石像", "经典哲学人物 · 公共领域", "适合逻辑推理、修辞说服、哲学思辨科普"),
    "char_tesla.png": ("尼古拉·特斯拉 · 蓝色肖像", "经典科技先驱 · 公共领域", "适合硬核科技、能源算力与极客创新故事"),
    "char_davinci.png": ("达·芬奇 · 经典肖像", "文艺复兴通才 · 公共领域", "适合跨学科思维、审美设计与多模态创意讲解"),
}

BASE_PHOTO_META = {
    "landmarks": {
        "lm_shanghai_lujiazui.png": ("上海陆家嘴与东方明珠夜景", "中国地标 · 上海", "适合国内财经、励志追梦、都市商业叙事"),
        "lm_wallstreet.png": ("纽约证交所华尔街石柱", "世界地标 · 金融中心", "适合美股/A股政策、资本市场、宏观经济背景"),
        "lm_parthenon.png": ("雅典卫城帕特农神庙", "世界地标 · 古典哲学", "适合哲学思维、第一性原理、人文历史类视频"),
        "lm_silicon_valley.png": ("硅谷 Apple Park 环状总部", "世界地标 · 科技前沿", "适合 AI 大模型发布、科技趋势、硅谷创业故事"),
        "lm_tokyo_night.png": ("东京塔城市夜景俯瞰", "世界地标 · 霓虹都市", "适合深夜思考、城市节奏、AI 时代个体成长故事"),
        "lm_golden_gate.png": ("旧金山金门大桥云海日落", "世界地标 · 湾区地标", "适合硅谷 AI 创业浪潮、跨越周期与宏大转场"),
    },
    "tech_pc": {
        "pc_macbook_code.png": ("暗蓝背光键盘微距实拍", "电脑实拍 · AI 编程", "AI 编程、Prompt 实战、快捷键效率教学首选暗调底图"),
        "pc_dual_monitor.png": ("极简 Apple 多设备办公桌面", "电脑实拍 · AI 工作台", "Mac + iPad + 键盘极简俯拍，适合效率工具与自动化讲解"),
        "pc_coffee_notebook.png": ("明亮白桌笔记本与咖啡杯", "电脑实拍 · 轻办公日常", "适合学习方法、个人成长、自律日常与轻知识口播"),
        "pc_server_rack.png": ("超算数据中心蓝色服务器机柜", "科技实拍 · 算力机房", "NERSC 真实机房实拍，适合大模型算力、云计算与 AI 基础设施科普"),
    },
    "objects": {
        "obj_brass_scale.png": ("暗金黄铜双向天平微距", "物品隐喻 · 杠杆与权衡", "适合风险收益对比、双向杠杆、决策取舍隐喻"),
        "obj_pocket_watch.png": ("复古金色怀表与链条特写", "物品隐喻 · 时间与复利", "适合效率翻倍、长期主义、时间杠杆与复利效应"),
        "obj_glowing_bulb.png": ("暗黑背景暖光钨丝灯泡", "物品隐喻 · 灵感与顿悟", "适合破局思路、Prompt 技巧、创意启发转折点"),
        "obj_ai_chip.png": ("金色硅晶圆与微处理器芯片", "物品隐喻 · 底层算力", "适合 AI 芯片、算力演进、技术底层逻辑拆解"),
        "obj_chess_king.png": ("黑白国际象棋「王」微距", "物品隐喻 · 博弈与战略", "适合商业博弈、人生战略、AI 时代核心竞争力隐喻"),
        "obj_hourglass.png": ("木质透明沙漏特写", "物品隐喻 · 倒计时与稀缺", "白底易抠图，适合时间紧迫感、窗口期与效率对比"),
    },
}

PHOTO_SUB_LABELS = [
    ("philosophy", "哲学与思想人文"),
    ("landmarks", "标志性建筑地标"),
    ("tech_pc", "电脑与AI科技实拍"),
    ("objects", "核心物品隐喻特写"),
    ("business_mood", "财经商业与情绪空镜"),
]


def sync_web_image(src: Path, rel_sub: str, max_px: int = 720) -> str:
    """Syncs a fast web-optimized JPEG copy inside ./web_assets/ for GitHub Pages."""
    dst_dir = WEB_ASSETS / rel_sub
    dst_dir.mkdir(parents=True, exist_ok=True)
    out_name = src.stem + ".jpg"
    dst = dst_dir / out_name
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        try:
            im = Image.open(src)
            if im.mode in ("RGBA", "LA", "P"):
                bg = Image.new("RGB", im.size, (246, 243, 236))
                im_rgba = im.convert("RGBA")
                bg.paste(im_rgba, mask=im_rgba.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            im.thumbnail((max_px, max_px))
            im.save(dst, "JPEG", quality=82, optimize=True)
        except Exception:
            shutil.copy2(src, dst)
    return f"./web_assets/{rel_sub}/{out_name}"


def sync_web_file(src: Path, rel_sub: str, max_mb: float = 12.0) -> str:
    """Copies small files (Lottie JSON, SFX, BGM) into ./web_assets/ for GitHub Pages."""
    if src.stat().st_size > max_mb * 1024 * 1024:
        return f"../auto-edit/assets/{rel_sub}/{src.name}"
    dst_dir = WEB_ASSETS / rel_sub
    dst_dir.mkdir(parents=True, exist_ok=True)
    dst = dst_dir / src.name
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        shutil.copy2(src, dst)
    return f"./web_assets/{rel_sub}/{src.name}"


def load_csv(path: Path) -> list[dict]:
    if not path.exists():
        return []
    with open(path, "r", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def main():
    manifest = json.loads(V3_MANIFEST.read_text(encoding="utf-8")) if V3_MANIFEST.exists() else {}

    # 1. Motion-Prompt (264 MIT) + Motion3 (24 NEW) = 288!
    cat = json.loads(MP_CAT.read_text(encoding="utf-8"))
    cat_labels = {}
    for p in cat.get("packs", []):
        for c in p.get("categories", []):
            cat_labels[(p["pack"], c["slug"])] = c.get("zh-Hans") or c.get("en") or c["slug"]

    mp_items = []
    for el in cat.get("elements", []):
        pk = el["pack"]
        grp_id, grp_zh = PACK_GROUP_MAP.get(pk, ("other", "其他"))
        mp_items.append({
            "id": el["id"], "pack": pk, "cellIndex": int(el["no"]) - 1, "slug": el["slug"],
            "group": grp_id, "groupZh": grp_zh,
            "subCategory": cat_labels.get((pk, el.get("category", "")), el.get("category", "")),
            "nameZh": el.get("name", {}).get("zh-Hans") or el.get("name", {}).get("en") or el["slug"],
            "nameEn": el.get("name", {}).get("en") or el["slug"],
            "meaningZh": el.get("meaning", {}).get("zh-Hans") or el.get("meaning", {}).get("en") or "",
            "askZh": el.get("ask", {}).get("zh-Hans") or el.get("ask", {}).get("en") or "",
            "width": el.get("width", 539), "height": el.get("height", 208), "cycle": el.get("cycle", 4.7),
        })

    # Append 24 brand-new Motion3 graphics (IDs 265..288) into 'motion' group!
    for idx, (zh, en, subc, meaning, ask) in enumerate(MOTION3_META):
        mp_items.append({
            "id": str(265 + idx), "pack": "motion3", "cellIndex": idx, "slug": f"motion3-{idx + 1:02d}",
            "group": "motion", "groupZh": "动态图形", "subCategory": subc,
            "nameZh": zh, "nameEn": en, "meaningZh": meaning, "askZh": ask,
            "width": 539, "height": 208, "cycle": 4.7,
        })

    # 2. Characters (41: custom gouache + 20 virtual illustrated + historical)
    characters = []
    char_dir = ASSETS / "characters"
    char_man = manifest.get("characters", {})
    if char_dir.exists():
        for p in sorted(list(char_dir.glob("*.png")) + list(char_dir.glob("*.jpg"))):
            if "_cutout" in p.stem:
                continue
            if p.name in BASE_CHAR_META:
                title, tag, desc = BASE_CHAR_META[p.name]
            elif p.name in char_man:
                m = char_man[p.name]
                title, tag, desc = m["title"], m["tag"], m["desc"]
            else:
                title, tag, desc = p.stem, "虚拟人物形象", "免版权人物立绘素材"
            rel_web = sync_web_image(p, "characters", max_px=640)
            characters.append({
                "id": f"CHAR-{p.stem}", "filename": p.name, "title": title, "tag": tag, "desc": desc,
                "relPath": rel_web, "absPath": str(p),
            })

    # 3. Curated Photos (Philosophy 156 + Landmarks 23 + Tech 24 + Objects 21 + Business/Mood 20)
    photos = []
    for subcat, sub_zh in PHOTO_SUB_LABELS:
        d = ASSETS / "photos" / subcat
        if not d.exists():
            continue
        sub_man = manifest.get(subcat, {})
        base_man = BASE_PHOTO_META.get(subcat, {})
        for p in sorted([x for x in d.iterdir() if x.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}]):
            if p.name in base_man:
                title, tag, desc = base_man[p.name]
            elif p.name in sub_man:
                m = sub_man[p.name]
                title, tag, desc = m["title"], m["tag"], m["desc"]
            else:
                title, tag, desc = p.stem, sub_zh, "高清免版权视觉素材"
            rel_web = sync_web_image(p, f"photos/{subcat}", max_px=760)
            photos.append({
                "id": f"IMG-{p.stem}", "sub": subcat, "subZh": sub_zh, "filename": p.name,
                "title": title, "tag": tag, "desc": desc, "relPath": rel_web, "absPath": str(p),
            })

    # 4. LottieFiles Free JSON Animations (30+)
    lottie_list = []
    lt_dir = ASSETS / "lottie"
    lt_man = manifest.get("lottie", {})
    if lt_dir.exists():
        for p in sorted(lt_dir.glob("*.json")):
            m = lt_man.get(p.name, {})
            title = m.get("title") or p.stem
            tag = m.get("tag") or "LottieFiles 免费"
            desc = m.get("desc") or "免费矢量 JSON 动画，支持网页与 Remotion 原生渲染"
            rel_web = sync_web_file(p, "lottie", max_mb=5.0)
            lottie_list.append({
                "id": f"LOTTIE-{p.stem}", "filename": p.name, "title": title, "tag": tag, "desc": desc,
                "relPath": rel_web, "absPath": str(p),
            })

    # 5. Video Backdrops Module (300+ verified landscape HD from video_backdrops_manifest.json) + Overlays
    vbg_manifest_path = VAULT / "data/video_backdrops_manifest.json"
    vid_rows = load_csv(ASSETS / "VIDEO_ASSETS_LEDGER.csv")
    backgrounds, overlays = [], []
    vbg_groups = []
    seen_bg_files = set()

    if vbg_manifest_path.exists():
        vbg_data = json.loads(vbg_manifest_path.read_text(encoding="utf-8"))
        vbg_groups = vbg_data.get("groups", [])
        for r in vbg_data.get("items", []):
            fpath = Path(r["absPath"])
            if not fpath.exists():
                continue
            seen_bg_files.add(r["filename"])
            ori = r.get("orientation") or ("vertical" if r.get("height", 720) > r.get("width", 1280) else "landscape")
            ori_zh = "竖屏 9:16" if ori == "vertical" else "横屏 16:9"
            backgrounds.append({
                "id": r["id"],
                "filename": r["filename"],
                "title": r.get("title") or r["filename"],
                "bgGroup": r.get("bgGroup", "abstract_soft"),
                "bgGroupZh": r.get("bgGroupZh", "柔和流光"),
                "orientation": ori,
                "orientationZh": ori_zh,
                "tag": f"{ori_zh} · {r.get('width', 1280)}×{r.get('height', 720)} · {r.get('duration', 0)}s",
                "desc": f"{r.get('sourceSite', 'Stock')} · {r.get('bgGroupZh', '')}（{ori_zh}，{r.get('sizeMb', 0)}MB）",
                "sourceSite": r.get("sourceSite", "Mixkit"),
                "width": r.get("width", 1280),
                "height": r.get("height", 720),
                "duration": r.get("duration", 0),
                "blendMode": "normal",
                "license": r.get("license", "免费商用免署名"),
                "sizeMb": r.get("sizeMb", 0),
                "relPath": r["relPath"],
                "thumbPath": r.get("thumbPath", ""),
                "absPath": str(fpath),
            })

    seen_vid = set()
    for r in vid_rows:
        fn = r["filename"]
        if fn in seen_vid:
            continue
        seen_vid.add(fn)
        folder = r.get("folder", "backgrounds")
        if folder == "backgrounds" and fn in seen_bg_files:
            continue
        fpath = ASSETS / folder / fn
        if not fpath.exists():
            continue
        size_mb = round(fpath.stat().st_size / (1024 * 1024), 1)
        rel_p = sync_web_file(fpath, folder, max_mb=15.0)
        if folder == "overlays":
            overlays.append({
                "id": f"OV-{fn.split('.')[0]}",
                "filename": fn, "title": r.get("category") or fn,
                "blendMode": r.get("blend_mode", "screen"), "license": r.get("license_type", "Mixkit 免署名"),
                "sizeMb": size_mb, "relPath": rel_p, "absPath": str(fpath),
            })
        elif not vbg_manifest_path.exists():
            backgrounds.append({
                "id": f"BG-{fn.split('.')[0]}",
                "filename": fn, "title": r.get("category") or fn,
                "bgGroup": "abstract_soft", "bgGroupZh": "柔和流光",
                "sourceSite": r.get("source_site", "Mixkit"),
                "blendMode": r.get("blend_mode", "normal"), "license": r.get("license_type", "Mixkit 免署名"),
                "sizeMb": size_mb, "relPath": rel_p, "thumbPath": "", "absPath": str(fpath),
            })

    # Auto-discover any extra overlay MP4s placed directly into assets/overlays/
    seen_ov_files = {x["filename"] for x in overlays}
    ov_dir = ASSETS / "overlays"
    if ov_dir.exists():
        for p in sorted(ov_dir.glob("*.mp4")):
            if p.name in seen_ov_files:
                continue
            size_mb = round(p.stat().st_size / (1024 * 1024), 1)
            overlays.append({
                "id": f"OV-{p.stem}",
                "filename": p.name, "title": p.stem.replace("_", " "),
                "blendMode": "screen", "license": "免署名商用",
                "sizeMb": size_mb, "relPath": sync_web_file(p, "overlays", max_mb=15.0), "absPath": str(p),
            })

    # 6. SFX & BGM (CSV ledgers + auto-discover newly dropped MP3s)
    sfx_rows = load_csv(ASSETS / "sfx" / "SFX_LEDGER.csv")
    sfx_cat_zh = {
        "whoosh": "转场呼啸 (Whoosh)", "riser/whoosh": "上升蓄势 (Riser)",
        "impact": "盖章重击 (Impact)", "pop": "气泡弹出 (Pop)",
        "camera": "相机快门 (Shutter)", "paper": "翻纸滑纸 (Paper)",
        "ding": "清脆提示 (Ding)", "tick/click": "跳数微击 (Tick)",
        "typing/keyboard": "机械键盘打字 (Keyboard)",
        "error/pitfall": "错误避坑提示 (Error)",
        "success/unlock": "成功解锁和弦 (Success)",
    }
    sfx_list = []
    seen_sfx_files = set()
    for r in sfx_rows:
        fpath = ASSETS / "sfx" / r["filename"]
        if not fpath.exists():
            continue
        seen_sfx_files.add(r["filename"])
        sfx_list.append({
            "id": f"SFX-{r['filename'].split('.')[0]}", "filename": r["filename"],
            "category": r.get("category", "other"),
            "categoryZh": sfx_cat_zh.get(r.get("category", ""), r.get("category", "其他")),
            "license": r.get("license_type", "Mixkit 免署名"),
            "relPath": sync_web_file(fpath, "sfx", max_mb=5.0), "absPath": str(fpath),
        })
    sfx_dir = ASSETS / "sfx"
    if sfx_dir.exists():
        for p in sorted(sfx_dir.glob("*.mp3")):
            if p.name in seen_sfx_files:
                continue
            sfx_list.append({
                "id": f"SFX-{p.stem}", "filename": p.name,
                "category": "custom", "categoryZh": "自收拟真音效",
                "license": "免署名商用",
                "relPath": sync_web_file(p, "sfx", max_mb=5.0), "absPath": str(p),
            })

    bgm_meta = {
        "mixkit_31_dreaming_big.mp3": ("Dreaming Big（励志渐进爆发）", "89–136 BPM", "励志 vlog / 四段情绪曲拼首选"),
        "mixkit_32_driving_ambition.mp3": ("Driving Ambition（理性财经脉动）", "99.4 BPM", "财经解说 / AI 教学稳健底乐"),
        "mixkit_587_discover.mp3": ("Discover（纪录片探索弦乐）", "86.1 BPM", "深度故事 / 哲学思维 / 书摘"),
        "mixkit_601_skyline.mp3": ("Skyline（都市科技快节奏）", "172.3 BPM", "快切混剪 / AI 工具展示 / 城市夜景"),
    }
    bgm_list = []
    for p in sorted((ASSETS / "bgm").glob("*.mp3")):
        title, bpm, use = bgm_meta.get(p.name, (p.stem, "—", "通用免费商用配乐"))
        bgm_list.append({
            "id": f"BGM-{p.stem}", "filename": p.name, "title": title, "bpm": bpm, "usage": use,
            "license": "Mixkit 免署名商用",
            "relPath": sync_web_file(p, "bgm", max_mb=8.0), "absPath": str(p),
        })

    used_path = VAULT / "data/used_assets.json"
    used_assets = json.loads(used_path.read_text(encoding="utf-8")).get("used", []) if used_path.exists() else []

    pro_fx_count = 150
    phil_count = sum(1 for p in photos if p["sub"] == "philosophy")
    total = len(mp_items) + pro_fx_count + len(lottie_list) + len(characters) + len(photos) + len(backgrounds) + len(overlays) + len(sfx_list) + len(bgm_list)

    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    site_cfg_path = VAULT / "data/site_config.json"
    site_cfg = json.loads(site_cfg_path.read_text(encoding="utf-8")) if site_cfg_path.exists() else {}
    public_base_url = (site_cfg.get("publicBaseUrl") or "").rstrip("/")

    data = {
        "generatedAt": now_str,
        "publicBaseUrl": public_base_url,
        "stats": {
            "total": total,
            "motionPromptCount": len(mp_items),
            "proFxCount": pro_fx_count,
            "lottieCount": len(lottie_list),
            "characterCount": len(characters),
            "photoCount": len(photos),
            "philosophyCount": phil_count,
            "backgroundCount": len(backgrounds),
            "overlayCount": len(overlays),
            "sfxCount": len(sfx_list),
            "bgmCount": len(bgm_list),
            "usedCount": len(used_assets),
        },
        "usedAssets": used_assets,
        "vbgGroups": vbg_groups,
        "characters": characters,
        "photos": photos,
        "lottie": lottie_list,
        "backgrounds": backgrounds,
        "overlays": overlays,
        "sfx": sfx_list,
        "bgm": bgm_list,
        "motionPrompt": mp_items,
    }

    out_dir = VAULT / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    out_js = out_dir / "vault_data.js"
    out_js.write_text("window.VAULT_DATA = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")

    # Build lightweight static catalog.json for external AI / script direct discovery & pulling
    catalog_items = []
    for x in lottie_list:
        catalog_items.append({"id": x["id"], "kind": "lottie", "title": x["title"], "tag": x.get("tag", ""), "relPath": x["relPath"], "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in characters:
        catalog_items.append({"id": x["id"], "kind": "char", "title": x["title"], "tag": x.get("tag", ""), "relPath": x["relPath"], "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in photos:
        catalog_items.append({"id": x["id"], "kind": "photo", "sub": x.get("sub", ""), "title": x["title"], "tag": x.get("tag", ""), "relPath": x["relPath"], "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in backgrounds:
        catalog_items.append({"id": x["id"], "kind": "bg", "title": x["title"], "orientation": x.get("orientation", "landscape"), "bgGroup": x.get("bgGroupZh", ""), "relPath": x["relPath"], "thumbPath": x.get("thumbPath", ""), "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in overlays:
        catalog_items.append({"id": x["id"], "kind": "ov", "title": x["title"], "relPath": x["relPath"], "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in sfx_list:
        catalog_items.append({"id": x["id"], "kind": "sfx", "title": x.get("categoryZh", x["filename"]), "relPath": x["relPath"], "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in bgm_list:
        catalog_items.append({"id": x["id"], "kind": "bgm", "title": x["title"], "bpm": x.get("bpm", ""), "relPath": x["relPath"], "pullableWeb": x["relPath"].startswith("./web_assets/")})
    for x in mp_items:
        catalog_items.append({"id": f"MP-{x['id']}", "kind": "mp", "title": f"{x['nameZh']} ({x['nameEn']})", "pack": x["pack"], "cellIndex": x["cellIndex"], "pullableWeb": True})
    catalog_payload = {
        "generatedAt": now_str,
        "publicBaseUrl": public_base_url,
        "total": len(catalog_items) + pro_fx_count,
        "endpoints": {
            "search": "/motion-vault/api/assets?q=<keyword>&kind=<kind>&limit=20",
            "asset": "/motion-vault/api/asset/<id>",
            "raw": "/motion-vault/api/raw/<id>",
        },
        "items": catalog_items,
    }
    (out_dir / "catalog.json").write_text(json.dumps(catalog_payload, ensure_ascii=False), encoding="utf-8")

    sync_status = {
        "generatedAt": now_str,
        "unixTs": int(datetime.now().timestamp()),
        "publicBaseUrl": public_base_url,
        "stats": data["stats"],
    }
    (out_dir / "sync_status.json").write_text(json.dumps(sync_status, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"BUILT_VAULT_DATA_V5_OK ({now_str}) -> {out_js} | stats={data['stats']}")


if __name__ == "__main__":
    main()
