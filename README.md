# Motion Vault V4 · 全场景短视频动效与素材总库

面向 **AI 教学 / 哲学科普 / 财经商业 / 励志成长** 视频创作者的免费商用动效与视觉素材资产库（共 **785 项**零重复资产，支持账号/邮箱登录与实时在线预览）。

## 核心资产一览
- **150 项零重复原创 60fps 动效**（50 AI 教学 + 50 图片动态化 + 50 原创矢量动效）
- **288 项动效词典**（264 MIT `motion-prompt` + 24 新增 `Motion3` Apple 风格动态图形，动态图形总计 72 项）
- **31 项 LottieFiles 官方免费精选矢量 JSON 动画**（`lottie-web` 原生实时渲染）
- **156 项哲学与思想人文素材**（克利夫兰艺术博物馆 CC0 + 高清免版权实拍）
- **41 位人物形象与虚拟立绘**（含定制水粉风透明抠图 ＋ 20 位不重样虚拟插画人物 ＋ 经典历史人物）
- **23 处国内与世界标志性建筑地标**（含故宫、长城、广州塔、重庆洪崖洞、西湖、西安大雁塔、苏州园林、黄鹤楼、南京、上海外滩/陆家嘴、鸟巢、台北 101 及全球地标）
- **电脑科技 (24) · 隐喻物品 (21) · 财经与情绪空镜 (20) · 动态视频底 (10) · 漏光叠加 (4) · 音效 (13) · 配乐 (4)**

## 默认登录账号
- 用户名：`creator` 或邮箱：`creator@motionvault.local`
- 默认密码：`Vault2026!`
- 也支持在登录界面直接切换「注册新账号」。

## 本地运行（含真实后端登录 & 上传入库）
```bash
python3 serve.py 8765
# 浏览器打开 http://127.0.0.1:8765/motion-vault/
```

## 一键发布到 GitHub Pages
```bash
cd /Volumes/扩展存储/antigravity/motion-vault
git remote add origin https://github.com/<你的用户名>/motion-vault.git
git push -u origin main
```
然后在 GitHub 仓库 `Settings → Pages → Build and deployment → Source` 选择 **GitHub Actions**，自动部署生效。
