---
tags: hack, ai, life
date: 2026-11-29
updated: 2026-11-29
description: 搬到深圳第三天，我的工作模式发生了又一次大跃进，解锁了90%+语音输入。剩下的痛点变成如何双手脱离键盘和触摸板；几个小时内两套方案就成型了。
---

# 双手离开键盘

搬到深圳第三天，我的工作模式发生了又一次大跃进，解锁了90%+语音输入的形式与我的不同 agents 交互。剩下的痛点变成如何双手脱离键盘和触摸板，真正做到以任何（物理）姿势工作。在室内 MacBook 的收音效果已经挺好，那么关键就在于如何远程通过热键与 harness 的 GUI 做交互。

我想起了之前在小红书上看的只有两三个键的 vibe 键盘，乖乖，原本觉得是段子，但现在发现是有道理的。于是淘宝了一个几十块的三键可自定义键盘（硬件是翰林阅 / HanLinYue Free3，made in Shenzhen, used in Shenzhen），和 Grok Bot 吭哧一通研究搞定。三个键分别是：Command+Tab（保证了两个主要harness的来回切换）、Dictate（语音转文字输入）和 Enter（去吧皮卡丘）。

<figure>
<img src="assets/images/hands-off-the-keyboard/free3-handheld.jpg" alt="淘宝上的翰林阅 Free3：手持的橙色三键键盘，三颗键叠成一列，背景是房间和电视上的 Grok Bot 对话">
<figcaption>淘宝上的翰林阅 Free3，三颗键。电视上开着和 Grok Bot 的对话。</figcaption>
</figure>

一开始想得过于简单，做的过程中才发现，键位远远不足。原来就算是语音输入、只限控制两种 harness，日常也有这么多种交互动作：切换窗口和对话、开始和停止录音、tab 和删除、回车发送...合计了一下差不多 10 个常用操作。

<figure>
<img src="assets/images/hands-off-the-keyboard/three-keys.zh.svg" alt="键位远远不足：Free3 上的 Command+Tab、Dictate 和 Enter，对上切换 harness、切换其他应用、切换对话、开始和停止录音、tab、删除、回车发送，差不多 10 个常用操作">
<figcaption>三颗键，和日常那些动作。</figcaption>
</figure>

更麻烦的是，不同 harness 桌面 app 的快捷键支持参差不齐：Codex 虽然提供了大量可以自定义热键的功能，但因为内置了 Chromium 浏览器，抢走一部分键位组合。Grok Bot 则是不支持自定义任何快捷键，且部分内置键位没有文档。

拿 Dictate 来说：Grok Bot 官方的 Dictate 是 Command+D，在应用里改不了。Codex 的 Dictate 是 Command+Shift+D。我用 Karabiner-Elements 加了一条规则，只有 Grok Bot 在前台时，才把 Command+Shift+D 改成 Command+D。Codex 的上一条、下一条会话，改成了 Option+Up 和 Option+Down，与 Grok Bot 原生的会话键一致。

但办法总比问题多，几个小时内我的 Mac 版无线 vibe 两套方案就成型了，第一套基于三键键盘 + iPhone，试用感觉不太满意，于是迅速做出了第二套：基于游戏机 Nintendo Switch 1 的 Joy-Con 控制器，满足了 80% 的需求，绝大部分操作兼容两个harness app，且作为游戏手柄，物理键位手感一流，支持长按、短按和 macro，还留着空余键位，真是爽歪歪。从此工作和游戏的边界进一步模糊了，这大概是一个 gamer+maker 的终极理想之一吧。

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-desktop-main.jpg" alt="现在的 Touch Portal Main：桌面端 v4.7 build 2 的 (main) 页，八个按钮是 Mission Control、App Windows、Space Left、Space Right、Scroll Up、Scroll Down、Tab 和 Edit，右侧是免费档的 4×2 和 Pro Upgrade 提示">
<figcaption>Touch Portal 桌面端 v4.7 build 2，页面 (main)。按钮是 Mission Control、App Windows、Space Left、Space Right、Scroll Up、Scroll Down、Tab 和 Edit。右侧是免费档的 4×2，以及 Pro Upgrade 的提示。右下角的 Device Not Connected，是手机还没刷新连上时常见的状态。</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/two-paths.zh.svg" alt="几个小时里的两条路：痛点是双手脱离键盘和触摸板、以任何（物理）姿势工作；第一套三键键盘加 iPhone，试用感觉不太满意；第二套是 Nintendo Switch 1 的 Joy-Con，满足了 80% 的需求，物理键位手感一流，长按短按和 macro，还留着空余键位">
<figcaption>第一套基于三键键盘 + iPhone，试用感觉不太满意，于是迅速做出了第二套：Joy-Con。第三套不在这张图里。</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/inputconfig-joy-con-macropad.jpg" alt="InputConfig 的布局视图：现在的 Joy-Con Macropad，20 条绑定，ZL 是光标向左、ZR 是光标向右且按住重复，L 和 R 仍是切换会话。界面属于第三方软件，部分标签被裁切">
<figcaption>我这边 InputConfig 里的 Joy-Con Macropad，现在的布局视图，20 条绑定。ZL 是光标向左（左方向键），按住会重复。ZR 是光标向右（右方向键），按住会重复。L 仍是上一条会话（Option+Up），R 仍是下一条会话（Option+Down）。这个窗口宽度下，有的标签会被 InputConfig 自己的布局视图裁掉，包括 ZR 的 “repeats while held”、Codex 的 Command+Shift+D，以及 Space Right 的 Control+Right。画面是 InputConfig 自己的界面，属于第三方软件。<a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a> 的 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 覆盖仓库里的说明和预设，并不把这个界面重新许可为 CC BY 4.0。</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/joy-con-macropad-diagram.svg" alt="同一预设的示意图，双手握法与 Switch 相同：ZL 是 Cursor Left，ZR 是 Cursor Right，按住都会重复，未绑定的键是灰色">
<figcaption>同一预设的示意图，双手握法与 Switch 相同。按 11 月 29 日的映射改过：ZL 是 Cursor Left（左方向键），ZR 是 Cursor Right（右方向键），按住都会重复。L 和 R 仍是上一条、下一条会话。Capture、Home 和摇杆按下仍空着。紧急停止是按住 Minus 和 Plus 三秒。Simon（GitHub：<a href="https://github.com/simoncos">simoncos</a>），<a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。</figcaption>
</figure>

目前没有解决好的是输入框和整个窗口界面的焦点问题。如果窗口没有 focus，上滑下滑（scroll up / scroll down）其实是不行的。窗口有了焦点，聊天记录的滚动（Page Up / Page Down）在输入框没有焦点时更好用。没有既安全又自动的失焦。未来有待进一步探索。

这有点像在做 AI 时代的 Vim。但我觉得它只是一个中间方案：未来我们应该不再需要实体按键，也不需要外部控制器，而是走向多模态——不只是语音（实时双向语音也是一个好的方向，grok bot和codex都支持，但还不是特别好用），也可能包含视觉方案（动作指令等）——甚至是更终极的脑机接口。

个人挺有成就感的是，两套方案的方向不是 AI 建议的，而是我自己快速想出来的。iPhone 那边是因为想到了苹果全家桶，再加上我以前玩过 iPhone 上的空调遥控 app，Switch 则是因为以前看过一些魔改帖子，再加上我用 Switch / Xbox 控制器控制 Steam 的经验。这些点子都来自我过去的体验和认知，借助 AI 快速迭代，短短几个小时的时间，就有了两套能实际用起来的解决方案。

目前方案的设计、配置流程及踩过的坑，我已经全部开源，欢迎大家试用、提 PR：[mac-control-pad](https://github.com/simoncos/mac-control-pad)。

此外，要大力感谢这些免费或开源的强大工具，没有它们，现在的 AI 或许也可以多烧一些 token 做出来，但不会有这么快，也会带来更多维护成本和上手难度。

- Karabiner-Elements 是开源的，源码在 [pqrs-org/Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements)
- Touch Portal 我用的是官方免费档，它是商业软件的免费版本
- InputConfig 是 Mac App Store 上的应用，应用本身免费，源码在 [ryleighnewman/InputConfig](https://github.com/ryleighnewman/InputConfig)，以 MIT 许可公开
- 也要感谢像是 Switch 这些硬件的设计者和制造者。

最后，实操不重要但三观上很重要的是，AI 自己造的轮子也好，已有的轮子也好，都不是来自虚空，背后的荣光属于整个人类文明由古至今的所有积累。遥远的未来里，无论碳基还是硅基，都是这个恢弘低熵体的延续。
