---
tags: hack, ai, life
date: 2026-11-29
updated: 2026-11-29
description: On the third day after moving to Shenzhen, my working mode made another great leap, unlocking 90%+ voice input. The remaining pain became how to get both hands off the keyboard and the trackpad; within a few hours two setups took shape, and the directions were my own.
translation: Grok 4.7
---

# Both Hands Off the Keyboard

On the third day after moving to Shenzhen, my working mode made another great leap, unlocking 90%+ voice input as a way of interacting with my different harnesses/agents. The remaining pain became how to get both hands off the keyboard and the trackpad, and actually work in any (physical) posture. Indoors, the MacBook's sound pickup is already quite good, so the key is how to remotely interact with the harness GUIs through hotkeys.

I suddenly remembered a few-key vibe keyboard I had seen earlier on Xiaohongshu. Wow — I originally thought it was a bit of a joke, but now I find it makes sense. So I bought a few-dozen-kuai three-key customizable shortcut keyboard on Taobao, ground through it with Grok Bot, and got it working. The three keys are Command+Tab, Dictate, and Enter. The hardware is the HanLinYue Free3 (翰林阅). I left those three keys unchanged.

<figure>
<img src="assets/images/hands-off-the-keyboard/free3-handheld.jpg" alt="The HanLinYue Free3 from Taobao: an orange three-key keyboard held in one hand, with the room and a Grok Bot conversation on the TV behind it">
<figcaption>The HanLinYue Free3 from Taobao. Three keys. The room is behind it, and the TV is showing a conversation with Grok Bot.</figcaption>
</figure>

While doing this I discovered that the keys were far from enough. Even for voice input, limited to controlling two harnesses, everyday use still had this many kinds of interaction: harnesses and other apps need switching, conversations need switching, you need to start and stop recording, you need tab and delete, you need Enter to send. I added it up — about 10 common operations.

<figure>
<img src="assets/images/hands-off-the-keyboard/three-keys.en.svg" alt="The keys were far from enough: Command+Tab, Dictate and Enter on the Free3, set against switching harnesses, switching other apps, switching conversations, starting and stopping recording, tab, delete, and Enter to send, about 10 common operations">
<figcaption>Three keys, and the everyday actions. On the Free3 the key is called Dictate. I do not write it as some more specific chord.</figcaption>
</figure>

Worse, shortcut support across different harnesses is uneven: although Codex offers a large amount of customizable keybinding functionality, because it embeds a Chromium browser it steals some key combinations (take Dictate as the example), while Grok Bot does not support customizing any shortcuts, and some of its built-in keys have no documentation. Still, there are always more ways than problems. Within a few hours, my two Mac wireless vibe setups had taken shape. The first was based on the three-key keyboard + iPhone; I tried it and wasn't really satisfied, so I quickly made the second: based on a Nintendo Switch 1 Joy-Con game controller, it meets 80% of the need, the physical keys feel first-class, it supports long press, short press and macros, and still has unused keys left. It felt amazing. From then on the boundary between work and play blurred further. This is probably one of the ultimate ideals of a gamer+maker.

Take Dictate, for example: Grok Bot's official Dictate is Command+D, and it cannot be changed in the app. Codex's Dictate is Command+Shift+D. I added a Karabiner-Elements rule that remaps Command+Shift+D to Command+D only when Grok Bot is frontmost. Codex's previous and next session were remapped to Option+Up and Option+Down, to match Grok Bot's native session keys.

The iPhone half is the official free Touch Portal: two pages, 4×2. I considered Touch Portal Pro and Stream Deck, and did not buy them.

The picture below is an earlier Main page from when this was being worked out. It is not yet the two-page layout now in the repo.

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-main-earlier.png" alt="An earlier Touch Portal Main page: an iPhone screenshot titled Touch Portal - Main at 21:43, with Mission Control, Space Left, Space Right, Tab, Prev Session, Next Session, Scroll Up and Scroll Down">
<figcaption>An earlier, in-progress Touch Portal Main page, at 21:43. The eight buttons are Mission Control, Space Left, Space Right, Tab, Prev Session, Next Session, Scroll Up and Scroll Down. This is not the layout now documented in <a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a>. The current Main page is Mission Control, App Windows, Space Left, Space Right, Scroll Up, Scroll Down, Tab and Edit. Dictate, Delete and Enter are on the Edit page.</figcaption>
</figure>

The next picture is the Main page as it stands in the repo, seen in the desktop app.

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-desktop-main.jpg" alt="The current Touch Portal Main page: desktop v4.7 build 2, page (main), with Mission Control, App Windows, Space Left, Space Right, Scroll Up, Scroll Down, Tab and Edit, and the free-tier 4×2 grid plus a Pro Upgrade banner">
<figcaption>The Main page now in the repo. Touch Portal desktop, v4.7 build 2, page (main). The buttons are Mission Control, App Windows, Space Left, Space Right, Scroll Up, Scroll Down, Tab and Edit. The sidebar shows the free tier's 4×2 grid and a Pro Upgrade banner. Device Not Connected, at the lower right, is the usual state until the phone refreshes and connects.</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/two-paths.en.svg" alt="Two paths within a few hours: the pain was both hands off the keyboard and the trackpad, working in any (physical) posture; first the three-key keyboard plus iPhone, which I tried and wasn't really satisfied with; then a Nintendo Switch 1 Joy-Con, meeting 80% of the need, first-class physical feel, long and short press and macros, and unused keys left">
<figcaption>The first was based on the three-key keyboard + iPhone; I tried it and wasn't really satisfied, so I quickly made the second: the Joy-Con. The third setup is not in this figure.</figcaption>
</figure>

The Joy-Con pair should be held in the Switch grip, both hands, not sideways. The mapper is official InputConfig 1.11 from the Mac App Store only (id 6777759147). The preset is named Joy-Con Macropad, with 20 bindings. Command+Tab stays only on the Free3. The Joy-Con does not have that chord.

<figure>
<img src="assets/images/hands-off-the-keyboard/inputconfig-joy-con-macropad.jpg" alt="InputConfig's layout view of the current Joy-Con Macropad: 20 bindings, ZL cursor left and ZR cursor right with key repeat, L and R still switching sessions. The interface is third-party software, and some labels are clipped">
<figcaption>Joy-Con Macropad in my copy of InputConfig, the current layout view, with 20 bindings. ZL is cursor left (Left Arrow) and repeats while held. ZR is cursor right (Right Arrow) and repeats while held. L is still previous session (Option+Up). R is still next session (Option+Down). At this window size InputConfig's own layout view clips some labels, including ZR's "repeats while held," the Codex Command+Shift+D chord, and Space Right's Control+Right. The picture is InputConfig's own interface, which is third-party software. The <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> terms of <a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a> cover the setup documentation and the preset files. They do not relicense that UI.</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/joy-con-macropad-diagram.svg" alt="Labeled diagram of the same preset, held like a Switch: ZL is Cursor Left and ZR is Cursor Right, both with key repeat, unbound controls in gray">
<figcaption>Labeled diagram of the same preset, held like a Switch. Updated to the 29 November mapping: ZL is Cursor Left (Left Arrow) and ZR is Cursor Right (Right Arrow), both with key repeat. L and R are still previous and next session. Capture, Home and the stick clicks stay unbound. Emergency stop: hold Minus and Plus for 3 seconds. Simon (GitHub: <a href="https://github.com/simoncos">simoncos</a>), <a href="https://github.com/simoncos/mac-control-pad">mac-control-pad</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

Cursor left and cursor right are on the Joy-Con only now. L and R stay previous and next session (Option+Up / Option+Down). ZL is Left Arrow, cursor left; ZR is Right Arrow, cursor right. They repeat while held, the same idea as Delete on B. Neither iPhone setup has these two keys. The official free Touch Portal layout is already two portrait 4×2 pages. That extra page is the one extra page the free tier allows. A third page, or a larger grid, needs Touch Portal Pro. For now I am not adding these two buttons on the iPhone. Adding them would mean paying for Touch Portal Pro, and that is also a viable path. Pro was not purchased, and neither was Stream Deck.

What we have not solved well yet is this input-focus problem. There is another limitation tied to this input focus: it is really a focus problem of the whole window UI. If the window is not focused, scroll up and scroll down do not work. Even with the window focused, transcript scroll (Page Up / Page Down) works better when the chat composer is not focused. There is no safe automatic blur. To blur, the current way is to leave full screen and click the middle of the title bar, away from the traffic lights. Escape is unsafe: it closes Grok Bot's menus, and it can decline a Codex approval. Shift+Esc is Focus Input in ChatGPT, and Clear all unread indicators in Codex. Command+I is only Grok Bot's Focus prompt, and it is not on any of the three setups. Codex's focusMainChat (Alt+L) does not reliably focus the composer. Dictate does not need the composer focused first.

This is a bit like making Vim for the AI era. But it is only an intermediate solution: in the end there should be no need for physical keys, and no need for an external controller, but a move toward the multimodal — not only voice, but possibly also actions (gestures and movement), and some visual approaches — even a brain-computer interface.

What feels especially fulfilling is that the direction of both setups was not pointed out by AI, but something I thought of quickly myself, and at the same time. The iPhone side was because I thought of the Apple ecosystem, plus iPhone air-conditioner remote apps I had played with before. The Switch side was mod posts I had read before, plus experience controlling Steam with Switch/Xbox controllers. These ideas all came from my past experience and understanding, then through AI's help I iterated quickly, and in a few hours I had two solutions I could actually use.

I worked out the configuration with Grok Bot. This essay was also drafted with help from Grok Bot and Infra Bot. They did not point out the directions.

The design, configuration flow, and pitfalls of the current setups, I have already open-sourced. You are welcome to try them and open PRs: [mac-control-pad](https://github.com/simoncos/mac-control-pad). Credit Simon (GitHub: [simoncos](https://github.com/simoncos)). Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The same two-page Touch Portal layout can also be used on an iPhone alone, without the Free3, so the repo now documents three setups. This essay is about the first two, the ones that took shape within those few hours.

I want to strongly thank these free or open-source powerful tools. Without them, today's AI might still have been able to burn more tokens and get something made, but it would not have been this fast. Karabiner-Elements is open source. The source is at [pqrs-org/Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements). The Touch Portal I used is the official free tier, a free version of a commercial app, not open source. InputConfig is a Mac App Store app. The app itself is free, and the source is public at [ryleighnewman/InputConfig](https://github.com/ryleighnewman/InputConfig) under the MIT license. I also want to thank the designers and manufacturers of hardware like the Switch.

This is not what matters in the hands-on sense, but it is very important in worldview: whether a wheel was made by AI itself or already existed, none of it comes from the void. The glory behind it belongs to all the accumulation of human civilization from ancient times to now. In the distant future, whether carbon-based or silicon-based, all of that is this civilization's continuation of low entropy.
