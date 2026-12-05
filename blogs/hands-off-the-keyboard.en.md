---
tags: hack, ai, life
date: 2026-11-29
updated: 2026-12-05
description: On my third day after moving to Shenzhen, the way I work took another big leap. I could do over 90% of my input by voice. Getting both hands off the keyboard and trackpad was the next challenge, and within a few hours I'd put together two setups.
translation: Grok 4.7
---

# Hands Off the Keyboard

On my third day after moving to Shenzhen, the way I work took another big leap. I'd unlocked a way of interacting with my different agents through 90%+ voice input. The remaining snag was getting both hands off the keyboard and trackpad so I could actually work in any (physical) position. My MacBook already picks up my voice pretty well indoors, so I needed a way to control the harness GUIs with hotkeys from a distance.

I remembered seeing a vibe keyboard with just two or three keys on Xiaohongshu. I'd thought it was a joke. Turns out it actually made sense. So I bought a programmable three-key keyboard on Taobao for a few dozen yuan (HanLinYue Free3 / 翰林阅, made in Shenzhen, used in Shenzhen). Grok Bot and I tinkered until we got it working. I set the three keys to Command+Tab (to flip between my two main harnesses), Dictate (speech to text), and Enter (Go, Pikachu!).

<figure>
<img src="assets/images/hands-off-the-keyboard/free3-handheld.jpg" alt="The HanLinYue Free3 from Taobao: an orange three-key keyboard held in one hand, with the room and a Grok Bot conversation on the TV behind it">
<figcaption>The HanLinYue Free3 from Taobao. Three keys. The TV is showing a conversation with Grok Bot.</figcaption>
</figure>

Once I started setting it up, I realized how badly I'd underestimated the number of keys I'd need. Even with voice input and just two harnesses to control, I still had to switch windows and conversations, start and stop recording, hit Tab, delete, press Enter to send... I counted about 10 things I do all the time.

Things got trickier because the desktop apps handle shortcuts so differently. Codex lets you customize a lot of hotkeys, though its built-in Chromium browser grabs some key combinations for itself. Grok Bot's shortcuts are fixed, and some of them are undocumented.

Take Dictate. In Grok Bot it's Command+D, with no way to change it in the app. In Codex it's Command+Shift+D; you can customize it, but because of Chromium you can't change it to Command+D.

There's always a way around things. Within a few hours I'd put together two wireless vibe setups for my Mac. I started with the three-key keyboard and my iPhone. I wasn't quite happy with how it worked, so I quickly put together a second setup using a Joy-Con from the original Nintendo Switch. It covers 80% of what I need, and nearly everything works in both harness apps. The buttons feel every bit as good as you'd expect from a game controller. I can use long presses, short presses, and macros, and I've still got buttons to spare. It's an absolute blast. The line between work and play just got a little blurrier. This might be one of the ultimate gamer+maker dreams.

I built it mainly for Grok Bot and Codex; the same pad now also works with WorkBuddy and ZCode.

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-desktop-main.jpg" alt="The current Touch Portal Main page: desktop v4.7 build 2, page (main), with Mission Control, App Windows, Space Left, Space Right, Scroll Up, Scroll Down, Tab and Edit, and the free-tier 4×2 grid plus a Pro Upgrade banner">
<figcaption>Touch Portal desktop</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/touch-portal-iphone-main-edit.png" alt="Touch Portal on iPhone: the Main page on the left and the Edit page on the right">
<figcaption>The actual iPhone remote-control interface</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/inputconfig-joy-con-macropad.jpg" alt="InputConfig's layout view of the current Joy-Con Macropad: 20 bindings, ZL cursor left and ZR cursor right with key repeat, L and R still switching sessions. The interface is third-party software, and some labels are clipped">
<figcaption>Joy-Con Macropad layout view in InputConfig</figcaption>
</figure>

<figure>
<img src="assets/images/hands-off-the-keyboard/joy-con-macropad-diagram.svg" alt="Labeled diagram of the same preset, held like a Switch: ZL is Cursor Left and ZR is Cursor Right, both with key repeat, unbound controls in gray">
<figcaption>Labeled diagram of the same preset, held like a Switch</figcaption>
</figure>

I'm still working out how to manage focus for the chat input and the window itself. Scroll Up and Scroll Down only work when the window has focus. Once it does, Page Up and Page Down work better for scrolling through the chat history with focus off the chat input. I haven't found a safe way to take focus away from the input automatically. More to explore there.

**Update (2026-12-05)**: *The focus issue is now largely solved when the composer is focused. I changed the right stick from Page Up / Page Down keys to official InputConfig Mouse Wheel (the same kind of scroll events as a mouse or trackpad, not a literal two-finger gesture). I tried it and confirmed it scrolls in that scenario. After the first trial I asked for a slightly higher speed (now 6) and for the direction to be reversed because it felt more intuitive. Caveat: if the pointer sits on the input box, the wheel may scroll the input box instead of the transcript. Window-not-focused scrolling and a safe automatic unfocus are still not solved.*

*The same pad is also usable with Google Antigravity, via in-app shortcut remaps (same approach as WorkBuddy / ZCode: do not change the pad map for the app).*

*Other later refinements: short press A is Command+D (Grok Bot Dictate) and hold A is Command+Shift+D (Codex Dictate); X short press is Command+R (refresh); hold Plus about 3 seconds is Command+Enter (Codex Steer); official InputConfig deactivate is hold Minus+Plus 3 seconds; stick deadzone is 0.55. See the open-source repo [mac-control-pad](https://github.com/simoncos/mac-control-pad) for the current map.*

It feels a bit like building Vim for the AI era. I think it's a stopgap, though. Eventually we should be able to move beyond physical keys and external controllers to multimodal input. Real-time two-way voice seems promising. Grok Bot and Codex both support it already, though it's still a little clunky. There could be visual input too, like using gestures to give commands. Maybe even a brain-computer interface someday.

I'm pretty proud of how quickly I came up with both ideas on my own. The iPhone idea came from thinking about the Apple ecosystem and remembering an app I'd played with that turned my iPhone into an air conditioner remote. The Switch idea came from modding posts I'd read and my experience using Switch and Xbox controllers with Steam. I was drawing on things I'd already seen, tried, and learned. AI helped me iterate quickly, and in just a few hours I had two setups I could actually use.

I've open-sourced the designs, the setup steps, and all the gotchas I ran into along the way. Give the setups a try, and feel free to open a PR at [mac-control-pad](https://github.com/simoncos/mac-control-pad).

A big thank-you to the people behind these free or open-source tools. They do a lot of the heavy lifting. Without them, today's AI might still manage to build something by burning more tokens. It would take longer, and the result would be harder to maintain and harder to get started with.

- Karabiner-Elements is open source, with its code at [pqrs-org/Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements).
- I used the official free tier of Touch Portal, a commercial app.
- InputConfig is free on the Mac App Store. Its source code is available under the MIT license at [ryleighnewman/InputConfig](https://github.com/ryleighnewman/InputConfig).
- Thanks, too, to the people who designed and made hardware like the Switch.

One last thought. It matters little in practice and a great deal to how I see the world. Whether AI makes its own wheel or uses one that already exists, none of those wheels came out of thin air. The credit belongs to everything human civilization has built up from ancient times to the present. In the distant future, this grand low-entropy body will live on, whether in carbon-based or silicon-based form.
