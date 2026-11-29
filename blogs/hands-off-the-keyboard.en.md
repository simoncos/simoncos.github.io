---
tags: hack, ai, life
date: 2026-11-29
updated: 2026-11-29
description: On the third day after moving to Shenzhen, my working mode made another great leap, unlocking 90%+ voice input. The remaining pain became how to get both hands off the keyboard and the trackpad; within a few hours two setups had taken shape.
translation: Grok 4.7
---

# Both Hands Off the Keyboard

On the third day after moving to Shenzhen, my working mode made another great leap, unlocking 90%+ voice input as a way of interacting with my different agents. The remaining pain became how to get both hands off the keyboard and the trackpad, and actually work in any (physical) posture. Indoors, the MacBook's sound pickup is already quite good, so the key is how to remotely interact with the harness GUI through hotkeys.

I remembered a two-or-three-key vibe keyboard I had seen earlier on Xiaohongshu. Wow — I originally thought it was a bit of a joke, but now I find it makes sense. So I bought a few-dozen-kuai three-key customizable keyboard on Taobao (the hardware is the HanLinYue Free3 / 翰林阅, made in Shenzhen, used in Shenzhen), ground through it with Grok Bot, and got it working. The three keys are: Command+Tab (to switch back and forth between the two main harnesses), Dictate (speech-to-text input), and Enter (Go, Pikachu).

<figure>
<img src="assets/images/hands-off-the-keyboard/free3-handheld.jpg" alt="The HanLinYue Free3 from Taobao: an orange three-key keyboard held in one hand, with the room and a Grok Bot conversation on the TV behind it">
<figcaption>The HanLinYue Free3 from Taobao. Three keys. The TV is showing a conversation with Grok Bot.</figcaption>
</figure>

I started out thinking too simply. While doing this I discovered that the keys were far from enough. Even for voice input, limited to controlling two harnesses, everyday use still had this many kinds of interaction: switching windows and conversations, starting and stopping recording, tab and delete, Enter to send... I added it up — about 10 common operations.

<figure>
<img src="assets/images/hands-off-the-keyboard/three-keys.en.svg" alt="The keys were far from enough: Command+Tab, Dictate and Enter on the Free3, set against switching windows and conversations, starting and stopping recording, tab, delete, and Enter to send, about 10 common operations">
<figcaption>Three keys, and the everyday actions.</figcaption>
</figure>

Worse, shortcut support across different harness desktop apps is uneven: although Codex offers a large amount of customizable hotkey functionality, because it embeds a Chromium browser it steals some key combinations. Grok Bot, on the other hand, does not support customizing any shortcuts, and some of its built-in keys have no documentation.

Take Dictate, for example: Grok Bot's official Dictate is Command+D, and it cannot be changed in the app. Codex's Dictate is Command+Shift+D. I added a Karabiner-Elements rule that remaps Command+Shift+D to Command+D only when Grok Bot is frontmost. Codex's previous and next session were remapped to Option+Up and Option+Down, to match Grok Bot's native session keys.

Still, there are always more ways than problems. Within a few hours, my two Mac wireless vibe setups had taken shape. The first was based on the three-key keyboard + iPhone; I tried it and wasn't really satisfied, so I quickly made the second: based on a Nintendo Switch 1 Joy-Con game controller, it meets 80% of the need, most operations work with both harness apps, and as a game controller, the physical keys feel first-class, it supports long press, short press and macros, and still has unused keys left. It felt amazing. From then on the boundary between work and play blurred further. This is probably one of the ultimate ideals of a gamer+maker.

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-desktop-main.jpg" alt="The current Touch Portal Main page: desktop v4.7 build 2, page (main), with Mission Control, App Windows, Space Left, Space Right, Scroll Up, Scroll Down, Tab and Edit, and the free-tier 4×2 grid plus a Pro Upgrade banner">
<figcaption>Touch Portal desktop</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/two-paths.en.svg" alt="Two paths within a few hours: the pain was both hands off the keyboard and the trackpad, working in any (physical) posture; first the three-key keyboard plus iPhone, which I tried and wasn't really satisfied with; then a Nintendo Switch 1 Joy-Con, meeting 80% of the need, first-class physical feel, long and short press and macros, and unused keys left">
<figcaption>The first was based on the three-key keyboard + iPhone</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/inputconfig-joy-con-macropad.jpg" alt="InputConfig's layout view of the current Joy-Con Macropad: 20 bindings, ZL cursor left and ZR cursor right with key repeat, L and R still switching sessions. The interface is third-party software, and some labels are clipped">
<figcaption>Joy-Con Macropad layout view in InputConfig</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/joy-con-macropad-diagram.svg" alt="Labeled diagram of the same preset, held like a Switch: ZL is Cursor Left and ZR is Cursor Right, both with key repeat, unbound controls in gray">
<figcaption>Labeled diagram of the same preset, held like a Switch</figcaption>
</figure>

What we have not solved well yet is the focus problem of the composer and of the whole window UI. If the window is not focused, scroll up and scroll down do not work. Even with the window focused, transcript scroll (Page Up / Page Down) works better when the chat composer is not focused. There is no safe automatic blur. This is left for further exploration.

This is a bit like making Vim for the AI era. But I think it is only an intermediate solution: in the future we should no longer need physical keys, and no longer need an external controller, but move toward the multimodal — not only voice (real-time two-way voice is also a good direction; both Grok Bot and Codex support it, but it is not especially usable yet), and possibly also visual approaches (action commands, and the like) — even a more ultimate brain-computer interface.

What I personally find quite fulfilling is that the direction of both setups was not suggested by AI, but something I came up with quickly myself. The iPhone side was because I thought of the Apple ecosystem, plus iPhone air-conditioner remote apps I had played with before, and the Switch side was because I had read some mod posts before, plus experience controlling Steam with Switch / Xbox controllers. These ideas all came from my past experience and understanding; with AI's help I iterated quickly, and in just a few hours I had two solutions I could actually use.

The design, configuration flow, and pitfalls of the current setups, I have already fully open-sourced. You are welcome to try them and open PRs: [mac-control-pad](https://github.com/simoncos/mac-control-pad).

Besides that, I want to strongly thank these free or open-source powerful tools. Without them, today's AI might still have been able to burn some more tokens and get something made, but it would not have been this fast, and it would also have brought more maintenance cost and more difficulty getting started.

- Karabiner-Elements is open source. The source is at [pqrs-org/Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements)
- The Touch Portal I used is the official free tier, a free version of a commercial app
- InputConfig is a Mac App Store app. The app itself is free, and the source is public at [ryleighnewman/InputConfig](https://github.com/ryleighnewman/InputConfig) under the MIT license
- I also want to thank the designers and manufacturers of hardware like the Switch.

Finally, this is not what matters in the hands-on sense, but it is very important in worldview: whether a wheel was made by AI itself or already existed, none of it comes from the void. The glory behind it belongs to all the accumulation of human civilization from ancient times to now. In the distant future, whether carbon-based or silicon-based, all of that is the continuation of this grand low-entropy body.
