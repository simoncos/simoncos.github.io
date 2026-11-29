---
tags: hack, ai, life
date: 2026-11-29
updated: 2026-11-29
description: 搬到深圳第三天，工作模式又跳了一档，90% 以上已经是语音输入。剩下的痛点是让双手离开键盘和触控板；几个小时里两套无线方案成形了，方向是我自己想到的。
---

# 双手离开键盘

搬到深圳第三天，我的工作模式又跳了一档：不同的 harness、不同的 agent，90% 以上已经是语音输入。

剩下的痛点变成了：怎样让双手同时离开键盘和触控板，并且真的能以任意的身体姿势把工作做完。

在室内，MacBook 的麦克风已经相当好。关键是远程触发快捷键，去和这些 harness 的界面交互。

我想起以前在小红书上看到过一种只有几颗键的 “vibe keyboard”。我起初觉得它有点像个段子，后来意识到它是说得通的。

于是我在淘宝上买了一块便宜的、可以自定义快捷键的三键键盘，和 Grok Bot 一起把它弄明白了。三颗键是 Command+Tab、Dictate 和 Enter。硬件是翰林阅 / HanLinYue Free3。这三颗键我后来没有改。

<figure>
<img src="assets/images/hands-off-the-keyboard/free3-handheld.jpg" alt="淘宝上的翰林阅 Free3：手持的橙色三键键盘，三颗键叠成一列，背景是房间和电视上的 Grok Bot 对话">
<figcaption>淘宝上的翰林阅 Free3，三颗键。背景是房间，电视上开着和 Grok Bot 的对话。</figcaption>
</figure>

做的过程中我发现，三颗键远远不够。哪怕把语音输入限制在两个 harness 上，日常交互仍然需要很多动作：切换 harness 和其他应用，切换对话，开始和停止录音，Tab，Delete，用 Enter 发送。加起来大约十个常用操作。

<figure>
<img src="assets/images/hands-off-the-keyboard/three-keys.zh.svg" alt="三颗键远远不够：Free3 上的 Command+Tab、Dictate 和 Enter，对上切换 harness、切换其他应用、切换对话、开始和停止录音、Tab、Delete、Enter 发送，大约十个常用操作">
<figcaption>三颗键，和日常那些动作。Dictate 在 Free3 上就叫 Dictate，我没有把它写成某一组具体的组合键。</figcaption>
</figure>

更麻烦的是，不同 harness 的快捷键支持并不均匀。Codex 提供很多可自定义的键位，但因为它嵌入了一个 Chromium 浏览器，会抢走一些组合键，Dictate 就是一个例子。Grok Bot 不支持自定义任何快捷键，有些内置键也没有文档。不过，办法总比问题多。

就拿 Dictate 来说：Grok Bot 官方的 Dictate 是 Command+D，在应用里改不了。Codex 的 Dictate 是 Command+Shift+D。我用 Karabiner-Elements 加了一条规则，只有 Grok Bot 在前台时，才把 Command+Shift+D 改成 Command+D。Codex 的上一条、下一条会话，改成了 Option+Up 和 Option+Down，与 Grok Bot 原生的会话键一致。

几个小时之内，两套 Mac 上的无线 “vibe” 方案成形了。第一套是三键键盘加 iPhone。我试了试，并不太满意，于是很快做了第二套：初代 Nintendo Switch 的 Joy-Con。这一套大约覆盖 80% 的需求，手感非常好，支持长按、短按和宏，还有空余键位。工作和玩又模糊了一点。这大概是玩家 + maker 的终极理想之一。

手机那一半，用的是官方免费的 Touch Portal，两页，4×2。Touch Portal Pro 和 Stream Deck 考虑过，没有买。

下面这张是做的过程中较早的一版 Main，还不是仓库里现在的两页布局。

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-main-earlier.png" alt="较早的 Touch Portal Main：iPhone 截图，标题是 Touch Portal - Main，时间 21:43，八个按钮为 Mission Control、Space Left、Space Right、Tab、Prev Session、Next Session、Scroll Up、Scroll Down">
<figcaption>做的过程中、还在改的一版 Touch Portal Main，时间显示 21:43。这一页是 Mission Control、Space Left、Space Right、Tab，以及 Prev Session、Next Session、Scroll Up、Scroll Down。它不是 <a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a> 里现在的布局。现在的 Main 是 Mission Control、App Windows、Space Left、Space Right、Scroll Up、Scroll Down、Tab 和 Edit；Dictate、Delete 和 Enter 在 Edit 页。</figcaption>
</figure>

下面这张才是仓库里现在的 Main，桌面端看到的那一页。

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-desktop-main.jpg" alt="现在的 Touch Portal Main：桌面端 v4.7 build 2 的 (main) 页，八个按钮是 Mission Control、App Windows、Space Left、Space Right、Scroll Up、Scroll Down、Tab 和 Edit，右侧是免费档的 4×2 和 Pro Upgrade 提示">
<figcaption>仓库里现在的 Main。Touch Portal 桌面端 v4.7 build 2，页面 (main)。按钮是 Mission Control、App Windows、Space Left、Space Right、Scroll Up、Scroll Down、Tab 和 Edit。右侧是免费档的 4×2，以及 Pro Upgrade 的提示。右下角的 Device Not Connected，是手机还没刷新连上时常见的状态。</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/two-paths.zh.svg" alt="几个小时里的两条路：痛点是双手离开键盘和触控板、以任意姿势工作；第一套三键键盘加 iPhone，试过并不太满意；第二套是初代 Switch 的 Joy-Con，大约 80%，手感、长按短按和宏，还有空余键位">
<figcaption>先是三键键盘加 iPhone，不太满意，于是很快是 Joy-Con。第三套不在这张图里。</figcaption>
</figure>

Joy-Con 要按 Switch 上的握法双手握，不要横过来。映射只用 Mac App Store 上的官方 InputConfig 1.11（id 6777759147）。预设名叫 Joy-Con Macropad，20 条绑定。Command+Tab 只留在 Free3 上，Joy-Con 没有这组键。

<figure>
<img src="assets/images/hands-off-the-keyboard/inputconfig-joy-con-macropad.jpg" alt="InputConfig 的布局视图：现在的 Joy-Con Macropad，20 条绑定，ZL 是光标向左、ZR 是光标向右且按住重复，L 和 R 仍是切换会话。界面属于第三方软件，部分标签被裁切">
<figcaption>我这边 InputConfig 里的 Joy-Con Macropad，现在的布局视图，20 条绑定。ZL 是光标向左（左方向键），按住会重复。ZR 是光标向右（右方向键），按住会重复。L 仍是上一条会话（Option+Up），R 仍是下一条会话（Option+Down）。这个窗口宽度下，有的标签会被 InputConfig 自己的布局视图裁掉，包括 ZR 的 “repeats while held”、Codex 的 Command+Shift+D，以及 Space Right 的 Control+Right。画面是 InputConfig 自己的界面，属于第三方软件。<a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a> 的 <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 覆盖仓库里的说明和预设，并不把这个界面重新许可为 CC BY 4.0。</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/joy-con-macropad-diagram.svg" alt="同一预设的示意图，双手握法与 Switch 相同：ZL 是 Cursor Left，ZR 是 Cursor Right，按住都会重复，未绑定的键是灰色">
<figcaption>同一预设的示意图，双手握法与 Switch 相同。按 11 月 29 日的映射改过：ZL 是 Cursor Left（左方向键），ZR 是 Cursor Right（右方向键），按住都会重复。L 和 R 仍是上一条、下一条会话。Capture、Home 和摇杆按下仍空着。紧急停止是按住 Minus 和 Plus 三秒。Simon（GitHub：<a href="https://github.com/simoncos">simoncos</a>），<a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。</figcaption>
</figure>

光标向左、向右，现在只在 Joy-Con 上。L 和 R 仍是上一条、下一条会话（Option+Up / Option+Down）。ZL 是左方向键，光标向左；ZR 是右方向键，光标向右。按住会重复，和 B 上的 Delete 是同一个意思。iPhone 上的两套都没有这两颗键。官方免费的 Touch Portal 已经是竖屏两页 4×2。多出来的那一页，就是免费档允许的额外一页。再加第三页，或者把格子做大，都要 Touch Portal Pro。这两颗键我暂时不加到 iPhone 上。加上去就要为 Touch Portal Pro 付费，那也是一条走得通的路。Pro 没有买，Stream Deck 也没有买。

我们目前没有解决好的就是这个输入焦点问题。还有一个局限性跟这个输入焦点有关：其实是整个窗口界面的焦点问题。如果窗口没有 focus，上滑下滑（scroll up / scroll down）其实是不行的。窗口有了焦点，聊天记录的滚动（Page Up / Page Down）在输入框没有焦点时更好用。没有既安全又自动的失焦。要失焦，现在是先退出全屏，再点标题栏中间，避开红绿灯。Escape 不安全：它会关掉 Grok Bot 的菜单，也可能在 Codex 里拒绝一条审批。Shift+Esc 在 ChatGPT 是 Focus Input，在 Codex 是 Clear all unread indicators。Command+I 只是 Grok Bot 的 Focus prompt，三套方案都没有这个键。Codex 的 focusMainChat（Alt+L）不能可靠地聚焦输入框。听写不需要先聚焦输入框。

这有点像在做 AI 时代的 Vim。但它只是中间方案：最后应该不再需要实体按键，也不需要外部控制器，而是走向多模态——不只是语音，也可能包含动作，以及一些视觉方案——甚至脑机接口。

特别让我满意的是：这两套方案的方向，都不是 AI 指出来的。两个都是我自己很快想到的，而且是同时想到的。iPhone 这边，是苹果的生态，加上我早先用 iPhone 当空调遥控的经验。Switch 这边，是我读过的改装帖，加上用 Switch、Xbox 手柄控制 Steam 的经验。这些想法来自我自己过去的经验和知识。AI 帮我快速迭代。几个小时里，我就有了两套真正能用的方案。

配置是和 Grok Bot 一起改出来的。这篇短文也是在 Grok Bot 和 Infra Bot 的协助下起草的。方向不是它们指出来的。

设计、配置流程和坑已经开源。欢迎试用，也欢迎提 PR：[mac-control-pad](https://github.com/simoncos/mac-control-pad)。署名 Simon（GitHub：[simoncos](https://github.com/simoncos)），以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权。

同一套两页 Touch Portal 后来也可以单独用在 iPhone 上，不依赖 Free3，所以仓库里现在记着三套；这篇写的是头几个小时里成形的前两套。

我要强烈感谢那些让这件事成为可能的免费或开源工具。没有它们，AI 或许仍然可以烧掉更多 token，把东西做出来，但不会这么快。Karabiner-Elements 是开源的，源码在 [pqrs-org/Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements)。Touch Portal 我用的是官方免费档，它是商业软件的免费版本，不是开源。InputConfig 是 Mac App Store 上的应用，应用本身免费，源码在 [ryleighnewman/InputConfig](https://github.com/ryleighnewman/InputConfig)，以 MIT 许可公开。也要感谢像是 Switch 这些硬件的设计者和制造者。

这也许不是动手意义上最重要的事，但在世界观上非常重要：一个轮子，无论是 AI 做出来的，还是本来就存在的，都不是从虚空里来的。它背后的荣光，属于人类文明从古至今积累下来的工作。遥远的未来里，无论碳基还是硅基，都是这个文明低熵的延续。
