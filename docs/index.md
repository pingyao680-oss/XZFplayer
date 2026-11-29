---
layout: home

hero:
  name: "XZFplayer"
  text: "OSR2+ / SR6 全能桌面交互工作台"
  tagline: "色块化+折线热力图 · 不用脚本的简洁控制 · AI 小酒馆联动 · 内置多脚本生成方案 & XZF AxisFlow · 专业设备调试台 · 免费闭源分发"
  image:
    src: /logo.png
    alt: XZFplayer Logo
  actions:
    - theme: brand
      text: 下载最新版 v1.15.0
      link: /download
    - theme: alt
      text: 全部功能与教程
      link: /guide
    - theme: alt
      text: 前往 GitHub Releases
      link: https://github.com/pingyao680-oss/XZFplayer/releases

features:
  - icon: 🎨
    title: 色块化 + 折线风格热力图
    details: 融合全局速度色块包络与放大高频折线视图：1.0× 全局色块看清行程深浅与快慢节奏，滚轮无级放大自动透出高清动作折线，支持右键切换多轴查看。
  - icon: 🎚️
    title: 简洁控制（不用脚本也能玩）
    details: 不想找脚本、不想配环境？打开简洁控制页，配合 2D OSR2 实时运动模型预览，只需拖动「幅度」与「节奏」滑块即可零门槛直接驱动设备。
  - icon: 🌊
    title: 单轴秒变多轴：多轴模拟 & 延迟微调
    details: 针对没有副轴的脚本自动补充波浪/随机运动（有真多轴时自动优先）；配合六轴独立限位、反向、±0.1s 音画对齐及高刷新率舵机模式。
  - icon: ⚡
    title: 内置多脚本生成方案（全流程进度监控）
    details: 一站集成显卡高连贯推理、无独显 CPU 极速批处理与内置交互模型等多套自动脚本生成方案，统一可视化进度条与已耗时统计，开箱即用。
  - icon: 🤖
    title: XZF AxisFlow：分镜框选与 AI 定轴
    details: 自动拆切镜头片段，支持手画框选排除头发/背景干扰，并可接入 DeepSeek / OpenRouter / 硅基流动 / OpenAI 等视觉大模型批量自动识别视角与推进方向。
  - icon: 🛠️
    title: 单轴精修 & L0→六轴衍生工作台
    details: 内置保峰平滑、RDP 抽稀、机械限速护机与长停顿自动回中，一键衍生 OSR 六轴副轴脚本；覆盖保存前自动生成 .bak 原稿备份。
  - icon: 💬
    title: AI 小酒馆：文字角色互动驱设备
    details: 支持导入通用角色卡（JSON / PNG）、世界书与 CG 相册；开启设备联动后，将对话剧情情绪实时映射为快慢动作反馈，内置常驻微动与 F8 一键急停。
  - icon: 🥽
    title: VR 头显联动 & 内置零依赖转接服务
    details: 原生直连 DeoVR / HereSphere（含局域网视频库共享与内置 WebXR 播片）；自带 Intiface (Buttplug v1–v4) 服务，直接畅玩网页互动与 3D 游戏（支持纯震动转抽插）。
  - icon: 🔧
    title: 内置专业调试台 & 固件管理
    details: 告别外部串口工具！支持 USB 串口 / 蓝牙 / WebSocket / UDP 四模接入，内置 2.4G Wi-Fi 配网、机种切换、舵机 500–2500μs 零点微调、原始指令监视与固件刷写。
---

## 界面实拍预览

<div class="xzf-showcase-grid">
  <div class="xzf-shot-card">
    <h3>播放器与「色块化 + 折线」热力图</h3>
    <p>载入长片脚本后，用柔和浅紫背景上的连续色块与行程包络直观呈现节奏起伏与速度分布；支持滚轮局部放大透视高精度折线、六轴限位保护与实时多轴模拟。</p>

![播放器与色块化热力图](/screenshots/player-mfp.png)

  </div>

  <div class="xzf-shot-card">
    <h3>内置多脚本生成方案 & XZF AxisFlow 工作台</h3>
    <p>同时整合多套本地显卡/免显卡自动生成路线，以及独家三步式 XZF AxisFlow 精细定轴管线与单轴精修工具，新手也能按需求一步选对工具并实时追踪生成进度。</p>

![脚本生成中心](/screenshots/scriptgen-hub.png)

  </div>

  <div class="xzf-shot-card">
    <h3>单轴精修与 L0 → OSR 六轴衍生工作台</h3>
    <p>在同一个面板里同时对比精修前后的色块热力与折线走势，右侧实时预览 <code>L1 / L2 / R0 / R1 / R2</code> 五条衍生轨迹并一键导出，支持 <code>.bak</code> 防误覆自动备份。</p>

![精修与六轴工作台](/screenshots/lab-workbench.png)

  </div>
</div>

::: tip 关于开源与免费获取说明
**XZFplayer** 为作者制作并发行的**免费闭源桌面软件**，本仓库仅公开官方说明站与二进制安装包的 GitHub Releases 发布页，**不提供客户端程序核心源码**。任何付费倒卖本软件的行为均为非授权倒卖，请认准官方发布通道获取最新版本。
:::
