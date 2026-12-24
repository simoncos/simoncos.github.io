---
tags: ai
date: 2026-12-24
updated: 2026-12-24
translation: Codex (GPT-6)
description: Two insurance licensing papers, with AI as my engineer, QA team, reviewer and coach. Where it genuinely saved time, and what I had to do myself.
---

# I Treated AI as an Exam-Prep Team

I passed both papers of the Hong Kong insurance licensing exam (IIQE) on the first try: Paper 1, Principles and Practices of Insurance, and Paper 3, Long Term Insurance. Preparation took about two full days in total, and I sat both papers in a single afternoon, finishing early each time — 45 minutes for Paper 1, 35 for Paper 3.

This is not about the questions. It is about method. Over the course of preparing, AI played engineer, QA team, reviewer, coach and illustrator, and it saved me a great deal of time.

## 1. The problem: the materials were not connected

I had two question banks, close to two thousand questions between them, and two official study manuals, four hundred-odd pages in total.

Answering questions was not the hard part. The hard part was what happened after I got one wrong: to find out what the manual actually said, I had to go and look it up. A few minutes per question; a thousand questions is days. The material was all there. It simply did not connect.

So the first thing I did was not start drilling. I had AI connect the questions to the manual first.

## 2. AI as engineer: turning the material into a tool

I described what I needed; AI wrote the code: parse the PDF question banks, split the manuals into sections, match every question to the most relevant passage of the manual, and generate a single HTML file.

![The quiz tool's question screen: a stem, four options, the wrong and right answers marked, and below them an explanation from the official manual with its section number.](assets/images/ai-exam-prep-team/tool-ui.jpg)

The finished file opens with a double-click, runs entirely offline, sits in my IMA knowledge base, and works on a phone or tablet once downloaded. It has the quiz, instant feedback, a wrong-answer notebook, export and import, and an overview of knowledge points with duplicates merged.

I did not write a single line of code. What I did was state requirements, accept or reject the result, and set the rules at the points that mattered.

The most important rule was this: **if the matched manual passage does not actually answer the question, fall back to the original annotation. Be conservative rather than wrong.** AI does not propose that rule by itself. It tends to attach a "looks relevant" explanation to every question. For exam preparation, a wrongly matched authoritative passage is more dangerous than no explanation at all.

## 3. AI as QA team: several subagents looking in parallel

Once the tool worked, I sent several subagents off in parallel to do QA: one on the answering flow, one on layout, one on data integrity, one on the experience of using it, each writing its own report. They found a string of problems — the manual text on the results page would not open, the screen overflowed sideways on a phone, a double tap skipped a question. After the fixes I had them retest.

But the worst bug was not one they found. I found it by using the tool: answer half a paper, go back to the home screen, tap the paper again, and the progress was gone. Importing a backup did the same.

The reason is simple. The tests covered "start to finish" and never covered "leave and come back". AI tests what you tell it to test, while real use always finds the scenario you did not think of. AI testing can replace a great deal of repetitive work, but it cannot replace actually using the thing yourself.

## 4. AI as reviewer: checking, question by question, whether the explanation answers the question

There were more than eighteen hundred explanations, more than I could check by hand, so I sent them to a large model in batches and had it judge each one as good, weak or wrong.

The result for Paper 3 was a little alarming: 31% good, 66% weak, 3% wrong.

That number says what automatic matching achieves is "relevant", which is still a step short of "answers the question". The fix was direct: for the weak ones, add the verbatim manual passage that does answer the question; for the wrong ones, fall back to the original annotation. Afterwards, the share of explanations quoting the manual rose from 78% to 86% on Paper 1, and to 89% on Paper 3.

Partway through, one model ran out of quota, so I switched to another and carried on. As long as the review rules are written down clearly, the process does not depend on any one model.

The value of this step was not only fixing data. It told me which explanations I could trust directly and which needed a trip back to the manual. When you are preparing for an exam, knowing what to believe matters as much as knowing the answer.

## 5. AI as coach: using wrong-answer data to show me where I was weak

After one pass through Paper 3, I exported the wrong-answer record and gave it to AI to analyse.

By chapter, two chapters accounted for more than half the wrong answers. That was useful, but not surprising. What actually changed how I revised was the cut by question type:

| Question type | Error rate |
|---|---|
| Ordinary | 16.5% |
| Negative ("which of the following is NOT correct") | 25.7% |
| Multi-statement combination | 30.4% |
| Contains "none of the above" | 44.4% |

The problem was not only knowledge but how I read: I was in the habit of looking for the right option, while these types ask you to eliminate first. So in the exam I made myself look for the negative word in every question before reading on.

AI also picked out a few questions whose answer key contradicted the manual directly. Those are not worth memorising; memorising them would make you wrong.

Finally, I had it turn the lost points into a revision document. In the last round before the exam, that was the only thing I read.

## 6. AI draws, I check

There are many kinds of life insurance and the relationships between them are messy: some are subordinate, some mutually exclusive, some merely different names for the same thing. Text alone does not build the structure, so I had AI draw a relationship map.

![A map of life insurance types: four branches — traditional life, non-traditional life, annuities and contract form — expanding layer by layer down to specific products.](assets/images/ai-exam-prep-team/life-insurance-map.jpg)

The first version left out pure survival (annuities). Its risk runs in the opposite direction to life cover, which is exactly why it is easy to forget when classifying. I was the one who spotted the gap; only after adding it did the map close.

AI draws quickly, but whether the map is right depends on someone actually understanding the subject. And the other way round, checking the map is itself excellent revision: wherever you cannot see a problem, that is where you do not yet understand.

## 7. Keeping everything within reach

The tool, the notes, the weak-point analysis, the revision document, the map and the answer records all went into a knowledge base. On the commute I can look things up on my phone, and ask questions when I have them.

The worst thing for exam material is being scattered. Put it somewhere you can open at any time and it will actually get used.

## 8. AI also helped me stop

After the exam I thought about turning the tool into an app to sell to other candidates, and asked AI to check the licensing.

The answer was unambiguous: the study manuals belong to the regulator and may not be used for sale or profit; the question banks are not mine to distribute either. That road was closed, so I dropped it.

AI is good at helping you build things, and it can also tell you what not to do — provided you ask.

## 9. Post-mortem: how AI and I divided the work

What AI was good at:

- building a usable tool from nothing
- large batches of repetitive review and testing
- finding patterns in data
- turning scattered material into a document you can revise from

What had to be me:

- setting the standard, such as "if it does not answer the question, fall back"
- actually using the thing, and finding what the tests did not cover
- judging what is right, such as the branch missing from the map
- deciding what to do, and what not to do

For me the biggest gain was not the hours saved, but moving my time from organising material to understanding the questions.

Three things worth reusing:

1. **Let AI connect the material before you start drilling.** Being able to see the source the moment you get one wrong changes everything about revision.
2. **Anything AI generates needs an exit and a spot check.** If it does not answer the question, say so; do not let error dress up as authority.
3. **Find your weak points with wrong-answer data, not by feel.** They are rarely where you think.

One last thing: the tool does not guarantee a pass. In the exam room, you still read the question yourself.
