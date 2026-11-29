---
tags: hack, ai, life
date: 2026-11-29
updated: 2026-11-29
description: On the third day after moving to Shenzhen, my working mode made another great leap, unlocking 90%+ voice input. The remaining pain became how to get both hands off the keyboard and the trackpad; within a few hours the two setups had already taken shape.
translation: Grok 4.7
---

# Both Hands Off the Keyboard

On the third day after moving to Shenzhen, my working mode made another great leap, unlocking 90%+ voice input as the form of interacting with my different agents. The remaining pain became how to get both hands off the keyboard and the trackpad, and actually work in any (physical) posture. Indoors, the MacBook's sound pickup is already quite good, so the key is how to remotely interact with the harness's GUI through hotkeys.

I remembered a two- or three-key vibe keyboard I had seen earlier on Xiaohongshu. Wow — I originally thought it was a bit of a joke, but now I find it makes sense. So I bought a few-dozen-kuai three-key customizable keyboard on Taobao (the hardware is the HanLinYue Free3, 翰林阅, made in Shenzhen, used in Shenzhen), ground through it with Grok Bot, and got it working. The three keys are: Command+Tab (it keeps the two main harnesses switching back and forth), Dictate (speech to text), and Enter (go, Pikachu).

<figure>
<img src="assets/images/hands-off-the-keyboard/free3-handheld.jpg" alt="The HanLinYue Free3 from Taobao: an orange three-key keyboard held in one hand, with the room and a Grok Bot conversation on the TV behind it">
<figcaption>The HanLinYue Free3 from Taobao. Three keys. The TV is showing a conversation with Grok Bot.</figcaption>
</figure>

At the start I had thought of it too simply. While doing it I discovered that the keys were far from enough. Even for voice input, limited to controlling two harnesses, everyday use still had this many kinds of interaction: switching windows and conversations, starting and stopping recording, tab and delete, Enter to send... I added it up — about 10 common operations.

<figure>
<img src="assets/images/hands-off-the-keyboard/three-keys.en.svg" alt="The keys were far from enough: Command+Tab, Dictate and Enter on the Free3, set against switching harnesses, switching other apps, switching conversations, starting and stopping recording, tab, delete, and Enter to send, about 10 common operations">
<figcaption>Three keys, and the everyday actions.</figcaption>
</figure>

Worse, shortcut support across the desktop apps of different harnesses is uneven: although Codex offers a large amount of customizable hotkey functionality, because it embeds a Chromium browser it steals some key combinations. Grok Bot does not support customizing any shortcuts, and some of its built-in keys have no documentation.

Take Dictate: Grok Bot's official Dictate is Command+D, and it cannot be changed in the app. Codex's Dictate is Command+Shift+D. I added a Karabiner-Elements rule that remaps Command+Shift+D to Command+D only when Grok Bot is frontmost. Codex's previous and next session were remapped to Option+Up and Option+Down, matching Grok Bot's native session keys.

But there are always more ways than problems. Within a few hours, my two Mac wireless vibe setups had already taken shape. The first was based on the three-key keyboard + iPhone; I tried it and wasn't really satisfied, so I quickly made the second: based on a Nintendo Switch 1 Joy-Con game controller. It meets 80% of the need, most operations work with both harness apps, and as a gamepad the physical keys feel first-class. It supports long press, short press and macros, and still has unused keys left. It felt amazing. From then on the boundary between work and play blurred further. This is probably one of the ultimate ideals of a gamer+maker.

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-desktop-main.jpg" alt="The current Touch Portal Main page: desktop v4.7 build 2, page (main), with Mission Control, App Windows, Space Left, Space Right, Scroll Up, Scroll Down, Tab and Edit, and the free-tier 4×2 grid plus a Pro Upgrade banner">
<figcaption>Touch Portal desktop</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/two-paths.en.svg" alt="Two paths within a few hours: the pain was both hands off the keyboard and the trackpad, working in any (physical) posture; first the three-key keyboard plus iPhone, which I tried and wasn't really satisfied with; then a Nintendo Switch 1 Joy-Con, meeting 80% of the need, first-class physical feel, long and short press and macros, and unused keys left">
<figcaption>The first, based on the three-key keyboard + iPhone</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/inputconfig-joy-con-macropad.jpg" alt="InputConfig's layout view of the current Joy-Con Macropad: 20 bindings, ZL cursor left and ZR cursor right with key repeat, L and R still switching sessions. The interface is third-party software, and some labels are clipped">
<figcaption>The Joy-Con Macropad layout view in InputConfig</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/joy-con-macropad-diagram.svg" alt="Labeled diagram of the same preset, held like a Switch: ZL is Cursor Left and ZR is Cursor Right, both with key repeat, unbound controls in gray">
<figcaption>Diagram of the same preset, held the same way as a Switch</figcaption>
</figure>

What has not been solved well yet is the focus problem of the input box and the whole window UI. If the window is not focused, scroll up and scroll down do not work. With the window focused, scrolling the chat transcript (Page Up / Page Down) works better when the input box is not focused. There is no blur that is both safe and automatic. That is left for further exploration.

This is a bit like making Vim for the AI era. But I think it is only an intermediate solution: in the future we should no longer need physical keys, and no longer need an external controller, but move toward the multimodal — not only voice (real-time two-way voice is also a good direction; Grok Bot and Codex both support it, but it is not especially usable yet), but possibly also visual approaches (action commands and the like) — even the more ultimate brain-computer interface.

What I personally find quite fulfilling is that the direction of the two setups was not suggested by AI, but something I thought up quickly myself. The iPhone side was because I thought of the Apple ecosystem, plus an iPhone air-conditioner remote app I had played with before. The Switch side was because of some mod posts I had read before, plus my experience controlling Steam with Switch / Xbox controllers. These ideas all came from my past experience and understanding. With AI's help iterating quickly, in just a few hours, I had two solutions I could actually use.

The design, configuration flow, and pitfalls of the current setups, I have open-sourced in full. You are welcome to try them and open PRs: [mac-control-pad](https://github.com/simoncos/mac-control-pad).

Also, I want to strongly thank these free or open-source powerful tools. Without them, today's AI might still have been able to burn some more tokens and get something made, but it would not have been this fast, and it would have brought more maintenance cost and a harder start.

- Karabiner-Elements is open source. The source is at [pqrs-org/Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements)
- The Touch Portal I use is the official free tier. It is the free version of a commercial app
- InputConfig is a Mac App Store app. The app itself is free, and the source is public at [ryleighnewman/InputConfig](https://github.com/ryleighnewman/InputConfig) under the MIT license
- I also want to thank the designers and manufacturers of hardware like the Switch.

Finally, this is not what matters in the hands-on sense, but it is very important in worldview: whether a wheel was made by AI itself or already existed, none of it comes from the void. The glory behind it belongs to all the accumulation of human civilization from ancient times to now. In the distant future, whether carbon-based or silicon-based, all of that is the continuation of this grand low-entropy body.
