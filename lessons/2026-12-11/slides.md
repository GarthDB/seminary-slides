---
theme: default
addons:
  - ../addons/seminary
routerMode: hash
background: https://source.unsplash.com/1920x1080/?scripture,faith
class: text-center
highlighter: shiki
lineNumbers: false
info: |
  ## Seminary Lesson - December 11, 2026
  Weekly lesson for Seminary class
  Zechariah 7–14: The Day of the Lord Cometh
  Source materials available in ./materials/
drawings:
  persist: false
transition: slide-left
title: Seminary Lesson - December 11, 2026
mdc: true
---

# Seminary Lesson
## December 11, 2026

### Zechariah 7–14
**The Day of the Lord Cometh**

<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    Press Space for next page <carbon:arrow-right class="inline"/>
  </span>
</div>

<div class="abs-br m-6 flex gap-2">
  <button @click="$slidev.nav.openInEditor()" title="Open in Editor" class="text-xl slidev-icon-btn opacity-50 !border-none !hover:text-white">
    <carbon:edit />
  </button>
</div>

<!--
Presenter Notes:
- Class runs about 40 minutes total (adjust to your schedule).
- Source: Old Testament Seminary Teacher Manual, Lesson 157 (see ./materials/README.md).
- Student prep in the manual: read "Second Coming of Jesus Christ" in Topics and Questions; worth a reminder before class.
-->

---
layout: default
---

# Welcome to Seminary

<div class="grid grid-cols-2 gap-4 text-sm">

<div>

## Today's Focus
- **Scripture Study**: [Zechariah 7–14](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/7?lang=eng)
- **Key idea**: This lesson can help students feel confident that the Savior will be with them during the events preceding the Second Coming.
- **Application**: Look for one way to turn to Christ this week

</div>

<div>

## Class Structure (40 min)
1. **Opening Prayer** (2 min)
2. **QT Time** (10 min) — Marcelle Pearson
3. **Scripture / lesson focus** (15 min)
4. **Discussion & application** (10 min)
5. **Closing** (3 min)

</div>

</div>

<!--
Presenter Notes:
- QT: student-led question, breakout groups, return and have one reporter per group share briefly.
-->

---
layout: default
---

# Opening Activities

<div class="space-y-6">

## 🙏 Opening Prayer

<div class="text-gray-800 bg-blue-50 p-4 rounded-lg">
Ask someone to offer the opening prayer.
</div>

## 💬 QT Time

<div class="text-gray-800 bg-purple-50 p-4 rounded-lg">

**Marcelle Pearson is leading QT Time this week.**

**Question:** *What is everyone’s favorite parable?*

**Flow:** Small groups → discuss → return together → one person per group shares a highlight.

</div>

</div>

<!--
Presenter Notes:
- QT (~10 min): opening question, breakouts, gather and report.
- If time is tight, shorten breakouts or limit group reporters to 1–2 sentences each.
-->

---
layout: default
---

# Setting the Scene: Zechariah's World

<div class="grid grid-cols-2 gap-6 text-sm">

<div class="space-y-3">

<div class="text-gray-800 p-3 bg-gray-100 rounded-lg"><strong>586 BC</strong> — Babylon destroys Jerusalem and Solomon's temple</div>
<div class="text-gray-800 p-3 bg-gray-100 rounded-lg"><strong>538 BC</strong> — Cyrus of Persia lets the Jews return; Zerubbabel and Joshua lead the way</div>
<div class="text-gray-800 p-3 bg-gray-100 rounded-lg"><strong>~536–520 BC</strong> — Rebuilding stalls for about 16 years under opposition and discouragement</div>
<div class="text-gray-800 p-3 bg-blue-50 rounded-lg"><strong>520 BC</strong> — Haggai and Zechariah stir the people to finish the temple</div>
<div class="text-gray-800 p-3 bg-gray-100 rounded-lg"><strong>516/515 BC</strong> — The second temple is completed (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/ezra/6?lang=eng&amp;id=p15" target="_blank">Ezra 6:15</a>)</div>

</div>

<div class="space-y-3">

## Why Zechariah matters

- A small, poor, discouraged community
- The new temple looked plain next to Solomon's
- Zechariah's message: God hasn't left you, and the best is still ahead
- Chapters 9–14 look past the rebuilt temple to the coming Messiah

</div>

</div>

<!--
Presenter Notes:
- ~2 min. Zechariah son of Berechiah, son of Iddo, from a priestly family. He prophesied in the second year of Darius I (520 BC), alongside Haggai.
- Zechariah 7 is dated to the fourth year of Darius (518 BC). A delegation asks whether to keep the fasts that mourned the temple's destruction.
- Chapters 9–14 are undated; scholars debate when they were written. Say plainly that they look ahead to the Messiah, and let students notice how much the New Testament quotes them.
-->

---
layout: default
---

# Two Temples, One Purpose

<div class="grid grid-cols-2 gap-6">

<div class="text-center">
<img src="./images/solomon-temple-model.jpg" alt="A model of Solomon's Temple with its courtyard, altar, and bronze basins" class="h-60 w-full object-cover rounded-lg shadow" style="object-position: 50% 16%" />
<div class="mt-2 text-2xl font-semibold">Solomon's Temple</div>
<div class="text-sm opacity-70">c. 960–586 BC</div>
</div>

<div class="text-center">
<img src="./images/herod-temple-model.jpg" alt="A model of Herod's Temple in Jerusalem with gold-trimmed marble sanctuary and surrounding courts" class="h-60 w-full object-cover rounded-lg shadow" style="object-position: 50% 49%" />
<div class="mt-2 text-2xl font-semibold">Herod's Temple</div>
<div class="text-sm opacity-70">Begun c. 20 BC, destroyed AD 70</div>
</div>

</div>

<div class="text-center text-xs opacity-60 mt-3">
Reconstruction models, not photographs. Solomon's: SalemOptix (CC0). Herod's: Holyland Model, Israel Museum, Berthold Werner (public domain).
</div>

<!--
Presenter Notes:
- ~1 min. Ask: "What differences do you notice?" Let students name them before the next slide.
- Zerubbabel's temple (516 BC), the one Zechariah's audience was building, sat between these two. We have no image of it. Herod later rebuilt and expanded it, so the model on the right is that same temple, much grander.
- Extra images in ./images/ if you want them: solomon-temple-engraving.jpg (Leon, 1665) and newton-temple-plate.jpg (Newton, 1728), both public domain.
-->

---
layout: default
---

# How the Temples Differ

<table class="text-xs w-full">
<thead>
<tr class="text-left">
<th class="w-24"></th>
<th class="p-2">Solomon's <span class="opacity-60 font-normal">960 BC</span></th>
<th class="p-2">Zerubbabel's <span class="opacity-60 font-normal">516 BC</span></th>
<th class="p-2">Herod's <span class="opacity-60 font-normal">20 BC–AD 70</span></th>
</tr>
</thead>
<tbody class="text-gray-800">
<tr>
<td class="p-2 font-semibold">Builder</td>
<td class="p-2 bg-amber-50">Solomon, king of a united and wealthy Israel, with Tyrian craftsmen (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/1-kgs/5?lang=eng" target="_blank">1 Kings 5–6</a>)</td>
<td class="p-2 bg-green-50">Zerubbabel and Joshua, returned exiles, poor and under Persian rule (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/ezra/3?lang=eng" target="_blank">Ezra 3–6</a>)</td>
<td class="p-2 bg-blue-50">Herod the Great, a king under Rome, partly to win favor and honor</td>
</tr>
<tr>
<td class="p-2 font-semibold">Look</td>
<td class="p-2 bg-amber-50">Stone and cedar, overlaid with gold inside; sanctuary 60 cubits long (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/1-kgs/6?lang=eng" target="_blank">1 Kings 6</a>)</td>
<td class="p-2 bg-green-50">Modest. Older people who remembered Solomon's wept (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/ezra/3?lang=eng&amp;id=p12" target="_blank">Ezra 3:12</a>; <a href="https://www.churchofjesuschrist.org/study/scriptures/ot/hag/2?lang=eng&amp;id=p3" target="_blank">Haggai 2:3</a>)</td>
<td class="p-2 bg-blue-50">White marble and gold on a Temple Mount platform greatly expanded</td>
</tr>
<tr>
<td class="p-2 font-semibold">Ark</td>
<td class="p-2 bg-amber-50">The ark of the covenant stood in the Holy of Holies</td>
<td class="p-2 bg-green-50">No ark</td>
<td class="p-2 bg-blue-50">Still no ark; Josephus describes the Holy of Holies as empty</td>
</tr>
<tr>
<td class="p-2 font-semibold">God's presence</td>
<td class="p-2 bg-amber-50">A cloud of the Lord's glory filled the house (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/1-kgs/8?lang=eng&amp;id=p10-p11" target="_blank">1 Kings 8:10–11</a>)</td>
<td class="p-2 bg-green-50">A promise: "I come, and I will dwell in the midst of thee" (<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/zech/2?lang=eng&amp;id=p10" target="_blank">Zech 2:10</a>)</td>
<td class="p-2 bg-blue-50">The Savior taught here and called it "my Father's house" (<a href="https://www.churchofjesuschrist.org/study/scriptures/nt/john/2?lang=eng&amp;id=p16" target="_blank">John 2:16</a>)</td>
</tr>
<tr>
<td class="p-2 font-semibold">End</td>
<td class="p-2 bg-amber-50">Burned by Babylon, 586 BC</td>
<td class="p-2 bg-green-50">Rebuilt and expanded by Herod</td>
<td class="p-2 bg-blue-50">Destroyed by Rome, AD 70 (<a href="https://www.churchofjesuschrist.org/study/scriptures/nt/matt/24?lang=eng&amp;id=p1-p2" target="_blank">Matt 24:1–2</a>)</td>
</tr>
</tbody>
</table>

<div class="text-center text-sm mt-4 text-gray-800 p-2 bg-gray-100 rounded-lg">
<a href="https://www.churchofjesuschrist.org/study/scriptures/ot/zech/4?lang=eng&amp;id=p10" target="_blank">Zechariah 4:10</a> — "For who hath despised the day of small things?"
</div>

<!--
Presenter Notes:
- ~2 min. The middle column is the one Zechariah's audience was building. It was the smallest of the three, yet it is the one God spoke most hopefully about through Zechariah.
- Ask: "If you were one of the builders, what would you have needed to hear?" Then read Zechariah 4:10.
- Honest caveats: the Bible does not say what became of the ark after 586 BC. "No ark" in the second temple comes from Josephus and Jewish tradition. The Herod column's size and materials come from Josephus and archaeology.
-->

---
layout: default
---

# How do you feel about the Second Coming?

<div class="text-xl max-w-3xl mx-auto space-y-5">

Think of a big event you're looking forward to. Now think of **the Savior's return**.

<div class="grid grid-cols-4 gap-3 text-lg">
  <div class="text-gray-800 p-2 bg-green-50 rounded">excited</div>
  <div class="text-gray-800 p-2 bg-green-50 rounded">ready</div>
  <div class="text-gray-800 p-2 bg-green-50 rounded">confident</div>
  <div class="text-gray-800 p-2 bg-green-50 rounded">peaceful</div>
  <div class="text-gray-800 p-2 bg-yellow-50 rounded">uncertain</div>
  <div class="text-gray-800 p-2 bg-yellow-50 rounded">unsure</div>
  <div class="text-gray-800 p-2 bg-yellow-50 rounded">nervous</div>
  <div class="text-gray-800 p-2 bg-yellow-50 rounded">scared</div>
</div>

</div>

<!--
Presenter Notes:
- Show an image of the Second Coming if you have one. Invite a few words in chat or aloud (~2 min).
- Normalize every answer: feelings here are honest, not wrong.
-->

---
layout: default
---

# In your study journal

<div class="space-y-5 text-xl max-w-3xl mx-auto text-left">

1. Which words describe how **you** feel about the Second Coming?
2. What influences how you feel about it?
3. Write down any **questions** you have.

<div class="text-gray-800 p-4 bg-green-50 rounded-lg text-base">
As we study, listen for impressions from the Spirit about how to feel more confident that the Savior will be with you.
</div>

</div>

<!--
Presenter Notes:
- Give about 2 minutes of quiet writing, then invite a few to share. Sharing is optional.
- You don't need to answer every question. If you don't know, say so and invite students to search with you (Topics and Questions: "Second Coming of Jesus Christ").
-->

---
layout: default
---

# What Zechariah saw

<div class="space-y-4 text-lg max-w-3xl mx-auto text-left">

1. **A great battle** near Jerusalem — Armageddon ([Revelation 16:16](https://www.churchofjesuschrist.org/study/scriptures/nt/rev/16?lang=eng&id=p16))
2. **All nations gather** against Jerusalem ([Zechariah 12:2–3](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/12?lang=eng&id=p2-p3))
3. **The city is under siege** ([Zechariah 14:2](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/14?lang=eng&id=p2))
4. **The Savior appears** on the Mount of Olives ([Zechariah 14:4](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/14?lang=eng&id=p4))

</div>

<!--
Presenter Notes:
- Read or summarize in under a minute. Students can skim the chapter headings for Zechariah 10 and 12–14.
- If students ask about the wicked, point them to Zechariah 14:12–13, 17–19.
-->

---
layout: default
---

# What will the Savior do for…?

<div class="grid grid-cols-3 gap-4 text-sm">

<div class="text-gray-800 p-4 bg-blue-50 rounded-lg">

### His covenant people before His Second Coming?
[Zechariah 10:6, 8–9, 12](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/10?lang=eng&id=p6,p8-p9,p12)

<span class="text-xs">In verse 8, *hiss* means "call."</span>

</div>

<div class="text-gray-800 p-4 bg-purple-50 rounded-lg">

### The Jews who acknowledge Him as the Messiah?
[Zechariah 12:10](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/12?lang=eng&id=p10); [13:6, 8–9](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/13?lang=eng&id=p6,p8-p9)

<span class="text-xs">See also [Doctrine and Covenants 45:51–53](https://www.churchofjesuschrist.org/study/scriptures/dc-testament/dc/45?lang=eng&id=p51-p53)</span>

</div>

<div class="text-gray-800 p-4 bg-green-50 rounded-lg">

### The people under attack at Jerusalem?
[Zechariah 12:8–9](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/12?lang=eng&id=p8-p9); [14:2–5, 8–9](https://www.churchofjesuschrist.org/study/scriptures/ot/zech/14?lang=eng&id=p2-p5,p8-p9)

</div>

</div>

<div class="mt-6 text-center text-lg">
Look for words and phrases that describe what the Savior <strong>promises to do</strong>.
</div>

<!--
Presenter Notes:
- Questions and verses are from the manual handout "What Will the Savior Do For…" (Lesson 157).
- On Zoom: three breakout groups (~5 min), one question each; each group shares one or two phrases. Or read the verses together and fill in the handout as a class.
- Then invite questions. If you're unsure of an answer, say so and search together.
-->

---
layout: default
---

# What do these passages teach about Jesus Christ?

<div class="text-gray-800 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl text-xl leading-relaxed max-w-3xl mx-auto">

Invite students to say it in **one sentence**.

<div class="mt-4 text-2xl font-semibold text-center">
Jesus Christ will return in the last days and gather, save, and protect His people.
</div>

</div>

<!--
Presenter Notes:
- Let students try wording it themselves first; this sentence is the manual's example, not the only answer.
-->

---
layout: default
---

# Facing His coming with confidence

<div class="space-y-4 text-xl max-w-3xl mx-auto text-left">

- How can knowing this truth help us face His Second Coming **with confidence**?
- How does Jesus Christ **gather, save, and protect** His people today?

</div>

<div class="grid grid-cols-3 gap-3 mt-6 text-sm">
  <div class="text-gray-800 p-3 bg-blue-50 rounded-lg"><strong>Gathers</strong> by inviting all to come to Him, follow His gospel, and receive temple blessings</div>
  <div class="text-gray-800 p-3 bg-purple-50 rounded-lg"><strong>Saves</strong> through His Atonement and the ordinances of the gospel</div>
  <div class="text-gray-800 p-3 bg-green-50 rounded-lg"><strong>Protects</strong> by revealing His will through living prophets and scriptures</div>
</div>

<!--
Presenter Notes:
- Ask the two questions first and let students answer; reveal the three boxes only if they need help.
- Tie back to the temple (last lesson) if it fits naturally.
-->

---
layout: default
---

# Show what you know

<div class="space-y-4 text-lg max-w-3xl mx-auto text-left">

Write a new verse for **"Come, O Thou King of Kings"** (Hymns, no. 59).

- Include what Zechariah says the Savior will do for His people
- Show how those promises help you feel **confident** He will be with them

</div>

<!--
Presenter Notes:
- Optional: play the video "Come, O Thou King of Kings" (3:43, ChurchofJesusChrist.org) and read the lyrics first.
- Individually or in pairs (~4 min). Invite a few to share; sing a verse together if time allows.
- If time is short, skip this and use the discussion slide only.
-->

---
layout: default
---

# This week

<div class="text-gray-800 p-6 bg-yellow-50 rounded-lg text-lg max-w-3xl mx-auto space-y-3">

- Look for **one way** the Savior gathers, saves, or protects you this week.
- Write **one sentence** about what you noticed.

</div>

<!--
Presenter Notes:
- Bear brief testimony as prompted by the Spirit: how the Savior helps you look forward to His coming with confidence.
-->

---
layout: end
---

# Closing

<div class="text-center space-y-6">

## 🙏 Closing Prayer

Ask someone to offer the closing prayer.

</div>

<div class="abs-br m-6 text-xs text-gray-400">
Seminary Lesson - December 11, 2026
</div>

<!--
Presenter Notes:
- Thank students; remind them of the next reading (Malachi 3 for next week).
-->
