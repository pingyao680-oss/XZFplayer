---
layout: home

hero:
  name: "XZFplayer"
  text: "OSR2+ / SR6 全能桌面同步工作台"
  tagline: "浅紫 MFP 风格热力图 · 四引擎一键出稿 · XZF AxisFlow 大模型 AI 定轴 · 六轴衍生与沉浸播放 · 免费闭源分发"
  image:
    src: /logo.png
    alt: XZFplayer Logo
  actions:
    - theme: brand
      text: 下载最新版 v1.15.0
      link: /download
    - theme: alt
      text: 上手指南
      link: /guide
    - theme: alt
      text: 查看 GitHub 发布页
      link: https://github.com/pingyao680-oss/XZFplayer/releases

features:
  - icon: 🎨
    title: MFP 风格浅紫热力图
    details: 复刻 MultiFunPlayer 行程上下包络与绝对物理速度光谱，支持滚轮局部放大（最高 32x）、双击复位与右键切换多轴/标尺。
  - icon: 🤖
    title: XZF AxisFlow 大模型 AI 定轴
    details: 自动切分镜头片段，支持手画框选重点排除干扰、或接入 DeepSeek / OpenRouter / 硅基流动 / OpenAI 视觉大模型一键批量标向。
  - icon: ⚡
    title: 四引擎全场景脚本生成
    details: 一站集成 Goblin（GPU 连贯首选）、FunAuto（CPU 免显卡极速）、DeepFun（内置工作台）与 XZF AxisFlow，全部带实时进度条。
  - icon: 🛠️
    title: 精修工作台与六轴衍生
    details: 内置保峰平滑、RDP 点位精简、机械限速护机、长停顿回中与 L0 → L1/L2/R0/R1/R2 六轴衍生（保存自动生成 .bak 备份）。
  - icon: 🔌
    title: 全通道驱动 & VR 联动
    details: 原生支持 USB 串口、UDP、WebSocket、蓝牙低功耗接入与六轴上下限/反向调节；内置沉浸边栏抽屉、无视频简洁控制与 VR 联动。
  - icon: 💬
    title: AI 小酒馆 & 离线四语
    details: 内置角色卡互动小酒馆（支持将对话情绪与动作刺激实时映射到设备驱动）与简中 / 英文 / 日文 / 韩文实时切换。
---

## 界面实拍预览

<div class="xzf-showcase-grid">
  <div class="xzf-shot-card">
    <h3>播放器与浅紫 MFP 热力图</h3>
    <p>同时展示 0–100% 行程包络与 <code>%/s</code> 速度光谱，支持六轴独立行程限位、多轴波形模拟与毫秒级音画脚本延迟微调。</p>

![播放器与浅紫 MFP 热力图](/screenshots/player-mfp.png)

  </div>

  <div class="xzf-shot-card">
    <h3>脚本生成中心（五模块一站直达）</h3>
    <p>按硬件条件与片源类型一键选引擎：有 N/A 卡走 Goblin，无独显快批走 FunAuto，精调或二次元分镜定轴用 XZF AxisFlow。</p>

![脚本生成中心](/screenshots/scriptgen-hub.png)

  </div>

  <div class="xzf-shot-card">
    <h3>单轴精修与 L0 → OSR 六轴工作台</h3>
    <p>左侧实时用 MFP 热力对比平滑与限速前后的变化，右侧一键生成 <code>.surge / .sway / .twist / .roll / .pitch</code> 副轴脚本并试跑。</p>

![精修与六轴工作台](/screenshots/lab-workbench.png)

  </div>
</div>

::: tip 关于开源与免费获取说明
**XZFplayer** 为作者制作并发行的**免费闭源桌面软件**，本仓库仅公开官方说明站与二进制安装包的 GitHub Releases 发布页，**不提供客户端程序核心源码**。任何付费倒卖本软件的行为均为非授权倒卖，请认准官方发布通道获取最新版本。
:::
