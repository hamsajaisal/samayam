# Samayam (സമയം) – User Guide (mouse / touchpad)

**Screen reader users:** [open the guide for keyboard and screen reader users here](USER_GUIDE_EN.md). Press Enter on this link.

**School timetable and substitution – guide for sighted users**

Malayalam version: [USER_GUIDE_VISUAL.md](USER_GUIDE_VISUAL.md)

This guide is for people who look at the screen and work with a **mouse or a laptop touchpad**. Every task is written as "where to look, what to click". At any time, click **"User guide"** (📖) in the menu on the left, or press **F1**, and this guide opens inside the app. It **does not need the internet.**

---

## Contents

1. [About this app](#1-about-this-app)
2. [Installing](#2-installing)
3. [The screen and the basics](#3-the-screen-and-the-basics)
4. [First steps: try the demo school](#4-first-steps-try-the-demo-school)
5. [Setting up your own school – step by step](#5-setting-up-your-own-school--step-by-step)
6. [School Profile](#6-school-profile)
7. [Teachers](#7-teachers)
8. [Classes & Subjects](#8-classes--subjects)
9. [Timetable](#9-timetable)
10. [Leave & Substitution](#10-leave--substitution)
11. [Now](#11-now)
12. [Today dashboard](#12-today-dashboard)
13. [Reports](#13-reports)
14. [Import / Export / Backup](#14-import--export--backup)
15. [Settings](#15-settings)
16. [Daily use – an example](#16-daily-use--an-example)
17. [A few keyboard shortcuts that save time](#17-a-few-keyboard-shortcuts-that-save-time)
18. [Common questions and problems](#18-common-questions-and-problems)
19. [Exam Duty](#19-exam-duty)

---

## 1. About this app

### Why this app?

When a teacher is on leave, someone has to go to that teacher's classes. Often nobody finds the time to arrange substitutions, and the children sit idle in those periods.

**Samayam** was built so that a visually impaired teacher can use it without anyone's help. For sighted users it is an ordinary app with a colourful timetable grid, drag-and-drop, and buttons that work with one click. A visually impaired teacher and a sighted teacher in the same school can use the same app and the same data.

### What does it do?

- **School profile:** LP, UP, HS and HSS in any combination. Periods per day, the time of each period, weekly holidays (Saturday–Sunday, Friday–Sunday, Sunday only), and different timings on some days such as Friday.
- **Classes:** enter "Standard 5 has 3 divisions" and 5A, 5B, 5C are created, each with its standard subjects.
- **Teachers:** subjects, maximum periods per week and per day, the days they come. Import the whole list from an **Excel / Google Sheets** file.
- **Timetable:** one click creates the timetable. No teacher is in two classes at once; subjects are spread across the week; teachers keep free periods every day. Afterwards you can drag periods with the mouse to swap them.
- **Language groups:** 6A, 6B and 6C meet together for Language and split into Malayalam, Arabic and Urdu groups.
- **Substitution:** enter who is on leave and the app shares the work **fairly** among free teachers. Share the list on **WhatsApp** or print it as a **PDF**.
- **Now:** who is in which class right now, and who is free.
- **Reports:** substitutions taken, leave taken, periods lost per class.
- **Different timings for sections:** LP, UP, HS and HSS can have their own timings and number of periods. Clashes are found by the real time.
- **Exam duty:** give the dates and rooms, and the app shares out room duty, reserves and off days equally, and finds a replacement for sudden leave.
- **Also:** English / Malayalam interface; light, dark and high-contrast themes; adjustable text size.

### Privacy

All data stays on your computer. No internet is needed. A message leaves the computer only when you share it on WhatsApp with the people you choose.

### Free and open source

Free software under the MIT licence. Source code: <https://github.com/hamsajaisal/samayam>

---

## 2. Installing

1. Open <https://github.com/hamsajaisal/samayam/releases> in your browser.
2. The newest version is at the top, for example "Samayam 1.5.0". Below it is a section called **"Assets"**. If it is closed, click the word "Assets" to open it.
3. It has two main files:
   - **Samayam-Setup-…exe** – the normal installer. Creates icons in the Start menu and on the Desktop. Best for most people.
   - **Samayam-Portable-…exe** – runs without installing. Can be carried on a pen drive.
4. Click the file you want. It downloads.
5. Open it by double-clicking it in the browser's download list or in your **Downloads** folder.
6. A blue **"Windows protected your PC"** box may appear. This is because the file is not digitally signed; it is safe.
   - Click the **"More info"** link below the text in that box.
   - A **"Run anyway"** button appears at the bottom right. Click it.
7. In the installer click **Next**, **Install** and **Finish**. You can change the install folder there, but usually you do not need to.
8. To open the app later: double-click the **Samayam** icon on the Desktop. Or click Start at the bottom of the screen, type "Samayam" and click the app.

> **Tip:** once the app is open, right-click the Samayam icon in the taskbar at the bottom and choose **"Pin to taskbar"**. Then one click opens it.

> **New versions:** from version 1.5 the app itself checks for a new version and helps you install it ([section 15](#15-settings)). Your data is kept.

---

## 3. The screen and the basics

> **About colours:** by default the app follows Windows. If Windows is in dark mode, the app has a dark background and light text. The meaning of the colours of buttons and messages (blue = main, green = fine, orange = take note, red = problem) is the same in both. You can fix Light or Dark in Settings → Theme ([section 15](#15-settings)).

### The two parts of the window

**1. The dark blue bar on the left (side bar):**

- **At the very top:** the ⏰ icon and the name **"Samayam"**, with your school's name in small letters below.
- **Language button (🌐):** below that, a button with a thin white border. When the app is in English it says "മലയാളം"; when it is in Malayalam it says "English". Click it to switch ([see below](#changing-the-language)).
- **New version button:** only when a new version is available, an orange-bordered **"⬆️ New version …"** button appears below the language button.
- **Main menu:** twelve buttons. Each has a picture (icon) on the left and, on the right in faint letters, its keyboard shortcut:

| Icon | Menu (English) | In Malayalam | What for |
|---|---|---|---|
| 🏠 | Today | ഇന്ന് | Today's summary (dashboard) |
| 🕒 | Now | ഇപ്പോൾ | Who is where right now |
| 🔁 | Leave & Substitution | ലീവ് & സബ്സ്റ്റിറ്റ്യൂഷൻ | Record leave, choose substitutes |
| 📅 | Timetable | ടൈം ടേബിൾ | Create, change and print the timetable |
| 📝 | Exam Duty | എക്സാം ഡ്യൂട്ടി | Room duty, reserves and off days in exams |
| 📚 | Classes & Subjects | ക്ലാസുകളും വിഷയങ്ങളും | Each class's subjects, periods and teachers |
| 👩‍🏫 | Teachers | അധ്യാപകർ | Add and edit teachers |
| 🏫 | School Profile | സ്കൂൾ പ്രൊഫൈൽ | School details, timings, classes |
| 📊 | Reports | റിപ്പോർട്ടുകൾ | Figures |
| 💾 | Import / Export | ഇമ്പോർട്ട് / എക്സ്പോർട്ട് | Excel, backup |
| ⚙️ | Settings | ക്രമീകരണങ്ങൾ | Language, theme, text size, updates |
| 📖 | User guide | ഉപയോക്തൃ ഗൈഡ് | This guide |

- The button of the page that is open has a lighter background, a light blue line on its left and bold text.
- Click a menu button to open that page on the right.
- **Before the school profile is saved**, the menu shows only School Profile, Import / Export, Settings and User guide. The rest appear after you save the profile.

**2. The main area on the right:**

- At the top, the page name in large letters, for example "Timetable".
- Below it, a short explanation in grey.
- Then **cards** – boxes with a border. Each card has a heading at the top, for example "Add teacher".
- If a page is long, scroll with the mouse wheel or with two fingers on the touchpad. The menu on the left stays where it is.

> **Small screen:** if the app window is narrow (below about 900 pixels), the menu moves to the top of the page. Click the square Maximize button at the top right of the window to make it full screen and get the normal layout back.

### Kinds of buttons

| Looks like | Meaning |
|---|---|
| **Blue with white text** | The main action of that page, for example "Generate timetable", "Create substitutions". |
| **Grey** | An ordinary button. |
| **Red text and red border** | Delete / remove. Most of these ask you to confirm first. |
| **Faded** | Not available right now. For example "Create substitutions" is faded while nobody is on the leave list. Hovering shows a 🚫 pointer. |
| **Heading with a ▸ arrow** | A section that opens. For example "Fill timings automatically", "Message preview". Click the heading to open it; click again to close. |

### Colours of message boxes

Pages show message boxes with a thick coloured line on the left:

- **Blue line** – information.
- **Green line** – all good. For example "✓ Timetable generated. All periods placed without clashes."
- **Orange line** – take note. For example some periods are left over.
- **Red line** – a problem. For example clashes in the timetable.

Tables use the same colours in small rounded **badges**: green "35/35", orange "33/35", red "Over limit".

### The short messages the app shows

After each action a small box at the **bottom right of the screen** says what happened, for example "Saved.", "Sreeja K added.". It fades away by itself after about 4 seconds. You do not need to click it.

### Saving

- **Most places have no "Save" button and do not need one.** Change a box and click anywhere outside it, or press Enter, and it is saved. Choosing from a list or clicking a checkbox saves at once.
- **Exceptions:** in the **School Profile** form click the blue "Save school profile" button, and in **dialogs** click "Save".
- **Unfinished entries:** Half-filled forms (School Profile, number of divisions, Add teacher and so on) are not lost. Go to another page, or close and reopen the app, and continue where you stopped. If you don't want them, use the "Discard these entries" button.
- Every change is written to the computer at once. There is no "Do you want to save?" question when you close the app.

### Dialogs (pop-up windows)

Some actions open a small window in the middle of the screen and darken the rest. For example editing a teacher, changing a period, or before deleting something.

- At the **bottom right** of the dialog is the main button in blue: **Save** (or Yes, Delete, Restore, Generate and so on). To its left is **Cancel**.
- If the content is long, scroll inside the dialog.
- To close without changing anything, click **Cancel** or press **Esc** on the keyboard.
- While a dialog is open you cannot click the page behind it. Close the dialog first.

### Lists (drop-downs)

Boxes with a small ⌄ arrow on the right are lists. For example "Leave type", "Substitute", "Theme".

1. Click the box. The options open below it.
2. Click the one you want. It is saved at once.

Some lists have groups. The group name is shown in bold, for example "Teaches this subject", "Other teachers". You cannot click the group name; click a name under it.

### Boxes where you type or pick a name

Some boxes for choosing a class or a teacher let you type as well as pick. For example the "Class" box on the Timetable page, the "Type or choose a teacher" box on the leave page, the "Class / Teacher" box on the Now page.

1. Click the box. The current name is highlighted in blue, so what you type replaces it.
2. Type a few letters of the name, for example `7b`, `+1 s1`, `sree`, or a teacher's short name `SK`.
3. A small list of matching names opens below the box. Click the right one.
4. Then press **Enter**, or click anywhere outside the box. "6B selected." appears at the bottom right.

- **To see all names:** clear the box (Backspace). Then click the box once more, or click the small ⌄ arrow that appears at its right end when you hover.
- **More than one match:** typing only `8` matches 8A, 8B and others. The app shows "2 matches. Type more…" and nothing changes. Type more, or click one in the list.

### Number, date and time boxes

- **Number box:** click and type the number. When you hover, small ▲▼ arrows appear at the right end; click them to go up or down.
- **Date box:** click the 📅 calendar icon at the right end. A calendar opens. Change the month with the ↑ ↓ arrows at the top and click the date. You can also type the day, month and year directly.
- **Time box:** three parts – hour, minute, AM/PM. Click a part and type. For example click the hour and type `0930` for 09:30, then `A` (AM) or `P` (PM). You can also click the 🕒 icon at the right end and choose from a list.

### Changing the language

The app works in English or Malayalam. It opens in English the first time.

- **Easiest:** click the **🌐 language button** at the top left. Works on every page, including the first Welcome page.
- **Or:** Settings → "Language" list → English or മലയാളം.
- On the keyboard, **Alt+L** also switches.

The app remembers the language. In Malayalam the menu, headings and main buttons are in Malayalam. Some small buttons and explanations are still in English.

> **Button names in this guide:** this English guide uses the English names you see when the app is in English. The Malayalam guide ([USER_GUIDE_VISUAL.md](USER_GUIDE_VISUAL.md)) also gives the Malayalam name where the app shows one.

### Reading this guide inside the app

- Click **📖 User guide** in the menu, or press **F1**.
- **Ctrl+F1 – help for where you are:** click a box or button, then press Ctrl+F1, and only the part of the guide about it opens in a dialog. For example, click a cell of the timetable grid and press Ctrl+F1 to get "9.3 Reading the grid". In Exam Duty, "19.6" under Sudden leave and "19.3" in the table of teachers; on the section timings in School Profile, just the part about them. It works on every page. **Close** (or Esc) closes it; **"Open full guide"** opens the whole guide at that part.
- **Only the keyboard shortcuts:** they are all in [section 17](#17-a-few-keyboard-shortcuts-that-save-time), and also in a table on the **Settings** page (Alt+0).
- Click any link in "Contents" at the top to jump to that section.
- Three buttons at the top of the guide:
  - **"മലയാളം ഗൈഡ്" / "English guide"** – change only the language of the guide.
  - **"⌨️ Keyboard & screen reader guide"** – open the keyboard guide for visually impaired users. In that guide, the same place has a **"🖱️ Mouse & touchpad guide"** button that brings you back here.
  - **"Open online version"** – with internet, open the GitHub copy in your browser.
- When you are done, click any page in the menu on the left.

> **Which guide opens:** if a screen reader such as NVDA, JAWS or Narrator is running, the app opens the keyboard guide by itself; otherwise this mouse guide. If you switch guides once with the button at the top, the app remembers your choice.

---

## 4. First steps: try the demo school

Before entering your own school, get to know the app with a demo school. It is also useful for showing the app to others.

1. The first time the app opens you see **"Welcome! Set up your school"**.
2. Click the **"🎓 Try with demo school"** button below the heading.
   - Later, any time: menu **Import / Export** → **"🎓 Load demo school"**.
3. The demo loads and the **Timetable** page opens. The demo school has Standards 5 to 10, two divisions each, and about 26 teachers.
4. Click the blue **"⚡ Generate timetable"** button at the top left of the page.
   - A "Check before generating" dialog with some warnings may appear. Click the blue **"Generate"** button at its bottom right.
   - For a few seconds you see a spinning circle and "Generating timetable, please wait…".
   - Then a green "✓ Timetable generated. All periods placed without clashes." message and the coloured timetable grid appear.
5. To explore the grid see [section 9](#9-timetable). Try double-clicking a period and dragging one period onto another.
6. Click **Leave & Substitution** in the menu, mark a teacher on leave and create substitutions ([section 10](#10-leave--substitution)).

> **Note:** loading the demo replaces all current data. To start your own school after the demo: **Import / Export** → red **"Delete all data"** button → **"Delete everything"** in the dialog.

---

## 5. Setting up your own school – step by step

Do it in this order the first time. Each step is explained in the later sections.

| Step | In the menu | What to do |
|---|---|---|
| 1 | 🏫 School Profile | School name, sections, weekly holidays, periods per day, period timings. Then the blue "Save school profile" button. |
| 2 | 🏫 School Profile → Classes and divisions | Enter the number of divisions per standard and click "Create classes". |
| 3 | 📚 Classes & Subjects → Periods per week by standard | Correct the periods per week of each subject. All badges in the "Total" row at the bottom must turn green. |
| 4 | 📚 Classes & Subjects → Combined periods | If divisions sit together for Language, set that up. |
| 5 | 👩‍🏫 Teachers | Add teachers one by one, or all at once from Excel. |
| 6 | 📚 Classes & Subjects | The blue "Auto-assign teachers" button at the top. Then change what you need by hand. |
| 7 | 🏫 School Profile → Classes and divisions | Choose a class teacher for each class (optional). |
| 8 | 📅 Timetable | "Generate timetable". Then make any changes. |
| 9 | 📅 Timetable | Save "PDF: all classes" and "PDF: all teachers" and print them. |
| 10 | 💾 Import / Export | "Save backup" and keep it on a pen drive or Google Drive. |

The **"Setup checklist"** card on the **🏠 Today** page shows what is left: ✅ for done, ⬜ for not done. Click **"Go"** next to an unfinished item to open that page.

---

## 6. School Profile

Click **🏫 School Profile** in the menu.

At the top is a small **"On this page:"** card with four small buttons: **Basic details**, **Periods and timings**, **Classes and divisions**, **Special days**. Click one to scroll straight to that part. The first time, only the first two exist; the others appear after you save the profile.

### 6.1 Basic details

1. **School name** – click the box and type. Required.
2. **Place** – the box next to it.
3. **Sections in this school** – four checkboxes. Click the small square of each section you have:
   - Lower Primary (LP): 1–4
   - Upper Primary (UP): 5–7
   - High School (HS): 8–10
   - Higher Secondary (HSS): +1, +2
4. **Weekly holidays** – round radio buttons. Click one:
   - **Saturday and Sunday** – most schools (Monday–Friday working)
   - **Friday and Sunday** – Monday–Thursday and Saturday working
   - **Sunday only** – Monday–Saturday working
   - **Other** – tick the working days below yourself
5. **Working days** – checkboxes for Monday to Saturday. They follow the choice above automatically.
6. Below that, a row of number boxes:
   - **Periods per day** – 1 to 12. Changing it changes the number of rows in the timings table below at once.
   - **Lunch break after period** – for example 4. Half-day leave ("Forenoon" / "Afternoon") is split by this.
   - **Max substitutions per teacher per day** – usually 2.
   - **Minimum free periods per teacher per day** – usually 1.
   - **Fairness window (days)** – how many days back to look when sharing substitutions fairly. Usually 30.
   - **Default max periods per week (teacher)** – usually 25.
   - **Max periods per week (senior / HM)** – 0 means the normal limit.
7. **"▸ What are the workload rules?"** – click this line to open a short explanation of the workload rules.

> These rules come from the Kerala Education Rules (KER) and High Court judgments. Orders change; confirm the latest with your HM.

### 6.2 Periods and timings

Enter when each period starts and ends. The **Now** page, substitution messages and PDFs use these times.

**Easy way – fill timings automatically:**

1. Click **"▸ Fill timings automatically"** to open it.
2. Five boxes appear:
   - **First period starts at** (default 09:30)
   - **Period length (minutes)** (default 45)
   - **Short break after period**
   - **Short break (minutes)**
   - **Lunch break (minutes)**
3. Click the **"Fill timings automatically"** button below them. The table below fills in the time of every period.

**The timings table:** one row per period, with **Starts** and **Ends** time boxes. To change just one time, click that box and type.

#### One day with different timings (such as Friday)

For example, the other days start at 10:00 and Friday starts at 9:30, or Friday has a longer lunch break.

1. Make sure the **"Timings for"** list shows **"Normal days"** and enter the normal timings.
2. Click the same list and choose **Friday**.
3. A **"Friday has different timings"** checkbox appears to its right. Click it to tick it. A copy of the normal timings appears in the table.
4. Change Friday's timings. "Fill timings automatically" also works for Friday alone.
5. Days with their own timings show "Friday – own timings" in the list. In the timetable grid, "own timings" appears in small letters under that day's name.
6. To go back to the normal timings, untick the checkbox.

#### Sections with different timings (LP, UP, HS, HSS)

**If everyone in your school has the same timings, skip this.** You do not have to do anything. If the school has only one section, this choice is not shown at all.

Use it when, for example, UP and HS start, have lunch or finish at different times, or have a different number of periods.

**Example:** UP has 7 periods from 10:00 to 4:00. HS has 8 periods from 9:30 to 4:30.

1. First enter the timings used by most sections, as explained above. These are the **common timings**. In the example: the UP timings.
2. Under the heading "Periods and timings", click to tick **"Some sections have different timings"**.
3. A box **"Sections with their own timings"** appears, with a checkbox for each section. Tick only the section that differs. In the example: High School.
4. A copy of the common timings is now used for HS, so you change only what differs:
   - **Periods per day – HS** – in the example, 8.
   - **Lunch break after period – HS**.
   - The start and end of each period in the table. "Fill timings automatically" also works, and fills only the HS timings.
5. If Friday is different for HS too, choose Friday in the **"Timings for"** list, and change it as explained above. The Friday timings of HS and of the common timings are separate.
6. Press **"Save school profile"**.
7. Open the Timetable page and **generate the timetable again**.

**Seeing or changing the timings later:** the **"Section"** list decides whose timings you see below: **"Common timings"** (with the names of those sections), or HS. If "Periods per day" at the top of the form is changed, that is for the common timings only.

**Good to know:**

- At least one section must use the common timings. So the last remaining checkbox cannot be ticked.
- **Every period needs a start and an end time.** The app compares the time to see whether a teacher is in two sections at once. If a time is missing or wrong, a message with the section and the day appears. Until you correct it, the app compares the period numbers instead.
- When you save, the app tells you if the present timetable has clashes with the new timings.
- **If you untick a section by mistake**, tick it again. Its timings come back, as long as the app has not been closed.
- If a section gets fewer periods than before, the periods at the end of its day are removed from the timetable.

**What changes in the app after this:**

- **Timetable:** a teacher of both UP and HS never gets two classes that overlap. The real time counts, not the period number. For example, HS period 4 (11:45–12:25) and UP period 5 (12:10–12:50) cannot be given to the same teacher ([section 9.2](#92-generating-the-timetable)).
- **Substitution:** only teachers who are really free during those minutes are suggested.
- **Now:** each section is shown in its own period.
- **PDF, Excel and messages:** each class has its own times.

#### Saving the timings

**Finally:** click the blue **"Save school profile"** button at the very bottom of the form. "Saved." appears at the bottom right. Until you click it the changes are not used, but they are kept and you can continue later.

### 6.3 Classes and divisions

After you save the profile for the first time, the page scrolls straight to this card.

**Creating all divisions at once:**

1. Each section (for example "Upper Primary (UP)") has a bordered area with a number box per standard, labelled like "Standard 5 – divisions". Type the number of divisions; 3 gives 5A, 5B, 5C.
2. Higher Secondary has "+1 Science – batches", "+1 Commerce – batches", "+1 Humanities – batches" and so on, which give names like `+1 S1`, `+1 C1`, `+1 H1`.
3. Click the blue **"Create classes"** button. "15 classes created with standard subjects." appears.
4. Each class gets the standard subjects of its section. These are **starting values** you can change ([section 8](#8-classes--subjects)).
5. Need one more division later? Raise the number and click "Create classes" again. Only the new ones are added.

**Adding a single class ("Add one class"):** type the Class name (for example 8 D), choose the Section (LP / UP / HS / HSS), the Stream for HSS, keep "Add standard subjects" ticked, and click **Add**.

**The class table** below lists every class. Each row has:

- **Class name** – in a box. Click, change it, click outside and it is saved.
- **Section**.
- **Class teacher** – choose from the list. The class teacher gets a small preference for substitutions, and the name appears on the class PDF.
- A red **Delete** button. It asks to confirm first.

### 6.4 Special days

**When you need it:**

- After rain holidays, classes are held on a Saturday **following Monday's timetable**.
- A working day is declared a holiday.

**To add one**, in the "📆 Special days" card from left to right:

1. **Date** – click the calendar icon and pick the date.
2. **What happens** – "Classes, following the timetable of…" or "Holiday – no classes".
3. **Timetable of** – which day's timetable (for example Monday).
4. **Note** – for example "Collector's order".
5. Click **Add**.

The table below lists the special days. Remove one with its red **Remove** button. You can also do this straight from the leave page ([section 10.1](#101-choosing-the-date)).

---

## 7. Teachers

Click **👩‍🏫 Teachers** in the menu. From top to bottom the page has the Excel import card, the "Add teacher" card, and the table of teachers.

### 7.1 Importing from Excel or Google Sheets

This is the easiest way. Ask the HM or office staff to fill in one sheet.

**Download the template:**

1. In the top card, click **"Download teachers template"**.
2. The Windows "Save As" window opens with the file name `Teachers_template.xlsx`. Choose a folder on the left (for example Documents or Desktop) and click **Save**.
3. The file has three sheets (tabs at the bottom in Excel): **Teachers** (to fill in), **Subjects list** (the exact subject names – copy from here), **Classes list** (class names).

**Columns of the Teachers sheet:**

| Column | What to write | Required? |
|---|---|---|
| Name | Full name, or initials like "J.K.P" | Yes |
| Short name | Short name shown in the timetable (for example JKP). Left empty, the app makes one. | No |
| Senior/Junior | Senior or Junior | No |
| Subjects | Subjects taught, separated by commas (for example English, Hindi, Basic Science) | Yes |
| Classes | Classes to give this teacher (for example 5A, 6B). A whole standard: just 8. | No |
| Max periods per week | Maximum periods per week | No |
| Available days | Days a part-time teacher comes (for example Monday, Wednesday). Empty means every day. | No |
| Phone | Phone number | No |

**Using Google Sheets:** upload the template to Google Drive, open it in Google Sheets and share it with the HM. When it is filled in, click **File → Download → Microsoft Excel (.xlsx)**.

**Import:**

1. Click the blue **"Import teachers from Excel"** button.
2. The Windows "Open" window appears. Find the filled-in file, click it and click **Open** (or double-click the file). `.xlsx` and `.csv` files are accepted.
3. **If the app cannot recognise some subjects**, a "Match the subjects in the file" dialog appears. For example, if the file says only "Malayalam", the app cannot tell whether it is Malayalam I or II. (Common short forms such as "Maths", "Social", "Eng" are recognised automatically.)
   - Each such name has a list headed "In the file: "Malayalam"". Click it and choose:
     - **Create a new subject** – make a new subject with this name (for example Music).
     - **Ignore** – leave it out.
     - A subject under **"Same as"** – it is that subject.
   - Then click the blue **"Continue import"**.
4. A "Teachers imported" dialog says how many were added and updated, and lists any classes that were not found.
5. Click the blue **"Assign and generate timetable"** in this dialog to give the remaining subjects to qualified teachers and create the timetable in one go. To do it later, click **"Not now"**.

**Importing the same file again** does not add duplicates. Teachers with the same name or short name are only updated.

### 7.2 Adding a teacher by hand

In the "Add teacher" card:

1. **Name** – required.
2. **Short name** – the box shows a faint "auto"; left empty, the app uses the initials.
3. **Phone**, **Max periods/week**, **Max periods/day**.
4. **Senior teacher / HM** – checkbox.
5. **Subjects** – checkboxes for every subject in the school. Click the ones this teacher teaches. Clicking the subject name works too.
6. Click the blue **"Add teacher"** button.

The form clears and the cursor goes back to Name, ready for the next teacher.

### 7.3 The table of teachers

At the bottom of the page. Each row has:

- **Name** – with a small "Senior" badge for senior teachers.
- **Short name**.
- **Subjects** – each subject as a small rounded label in its colour (for example ENG, MAT). The timetable grid uses the same colours.
- **Workload** – for example "24 / 25": assigned periods / limit. A red "Over limit" badge if it is above the limit.
- **Class teacher** – the class they are class teacher of.
- Three buttons: **Edit**, **Timetable** (opens this teacher's timetable), red **Delete**.

### 7.4 Editing a teacher

Click **Edit** in the teacher's row. A dialog opens:

- Name, Short name, Phone, Max periods/week, Max periods/day.
- **Minimum free periods per day** – for this teacher only. Left empty, the school value is used (shown faintly in the box).
- **Senior teacher / HM** – checkbox.
- **"Comes to this school on"** – a checkbox for every working day. For teachers of Music, Drawing and the like who come only on some days, untick the days they do not come. They get no periods or substitutions on those days.
- **Subjects** – checkboxes.
- **"Not available at these times"** – a table with days in rows and P1, P2, … in columns, and a checkbox in each cell. Tick the periods when this teacher always has other work (for example the HM's office work). Scroll down inside the dialog to see it.

Finally click the blue **Save** at the bottom right of the dialog. **Cancel** closes it without changes.

**If some sections have their own timings:** this table follows the common timings, and the time is written under each period number. In the other sections, the periods at the same time are avoided too.

---

## 8. Classes & Subjects

Click **📚 Classes & Subjects** in the menu.

This page decides which subjects each class has, how many periods per week, and who teaches them. Periods in a week = working days × periods per day (for example 5 × 7 = 35). The subjects of each class must add up to **exactly** this number. The grey explanation at the top of the page shows it.

### 8.1 The Auto-assign teachers button

The blue **"Auto-assign teachers"** button at the top. For every subject without a teacher, it picks the qualified teacher with the lowest workload. Subjects that already have a teacher are not changed. If no one can teach a subject, it says so; then tick that subject for someone on the Teachers page.

### 8.2 All classes – summary

One row per class:

- **A small button with the class name** – click it to open that class in the "Subjects for" card below.
- **Periods planned** – badge: green "35/35" = correct; orange "33/35" = too few; red "37/35" = too many.
- **Teachers** – green "All assigned", or orange "2 without teacher".

If every row is green at a glance, you are ready to generate the timetable.

### 8.3 Subjects for – one class

1. Choose the class in the **Class** box at the top of the card ([a box where you type or pick](#boxes-where-you-type-or-pick-a-name)), or click the class's button in the All classes table above.
2. Below it is a message box: green "35 of 35 periods planned ✓", or orange / red with how many too few or too many.
3. The table has one row per subject:
   - **Subject** – the coloured short name and the full name.
   - **Teacher** – a list. Click it: first "Teaches this subject", then "Other teachers". Each name shows the workload, for example "Sreeja K (SK) – 22/25".
   - **＋** button – hover to see "Add a parallel teacher…". Click it when two teachers take the same period (for example Arabic / Sanskrit / Malayalam II at the same time). A second Teacher list appears.
   - **Periods/week**.
   - **Max/day** – 2 allows a double period.
   - Red **Remove** – remove the subject from this class.
   - A language group shows 🔗 "Combined: 6A + 6B + 6C" with its own **Edit** button.
4. **Add subject** – add one more subject to this class: Subject list, Periods/week, **Add**.
5. **"Copy this plan to other divisions"** – the button to the right of the Class box. Copies this class's subjects and period counts to the other divisions of the same standard (for example from 7A to 7B and 7C). Their teachers stay. It asks to confirm first.

**If some sections have their own timings:** the weekly total is counted for each class from the number of periods of its own section. For example 35 for UP (5 × 7) and 40 for HS (5 × 8).

### 8.4 Periods per week by standard

The easiest way to set the subjects of all standards together in one table.

- **Rows** = subjects. **Columns** = standards (for example "Std 8"), with that standard's divisions in small letters under the column heading (8A, 8B).
- Each cell has a number box. Click, change the number and press Enter, or click outside.
  - It changes in **every division** of that standard.
  - **0** removes the subject from that standard.
  - A number in a standard that did not have the subject adds it there.
- An orange **"≠"** badge in a cell means the divisions of that standard have different numbers for that subject. Enter a new number to make them all the same.
- **Total** row (at the very bottom): each standard's total. Correct the numbers **until all are green**.
- Subjects in use are listed first; unused ones below.

### 8.5 Combined periods – language groups

**When:** 6A, 6B and 6C have Language at the same time, and the children split into Malayalam, Arabic and Urdu groups with three teachers.

**To create one:** in the "🔗 Combined periods" card, click **"▸ Create a combined period"** to open it (it is already open if you have none yet).

1. **Subject** – from the list (for example "Malayalam II / Arabic / Sanskrit").
2. **Periods/week**, **Max/day**.
3. **"Classes that join together"** – tick the classes that sit together (for example 6A, 6B, 6C).
4. **"Teachers (one for each group…)"** – tick the teacher of each group. Each name shows their subjects in brackets.
5. **"Remove the separate period of this subject from these classes"** – normally leave it ticked.
6. Click the blue **"Create combined period"**.

**Result:** the period is placed at the same time in all three classes, and those cells show 🔗 in the grid. If one group's teacher is on leave, only that group gets a substitution. Change it later with **Edit** in the card's table; remove it with the red **Delete**.

**Classes of two sections with different timings** (for example 7A and 8A): they can sit together only in periods that start and end at exactly the same time in both sections. If there are too few such periods in the week, the app says so before generating.

### 8.6 All subjects

- **New subject:** type "New subject name" and "Short name" and click **"Add subject"**. For example Music, MUS.
- **For each subject in the table:**
  - Name and short name – click to change.
  - **Colour** – a small rounded label in the subject's colour and a **slider** next to it. Drag the slider's round handle left or right; the colour changes at once. The timetable grid and the Teachers table use this colour. If two subjects look almost the same, changing one makes the grid easier to read.
  - How many classes use it.
  - Red **Delete**.

---

## 9. Timetable

Click **📅 Timetable** in the menu.

### 9.1 How the page is laid out

From top to bottom:

1. **First row of buttons:**
   - Blue **⚡ Generate timetable**
   - **↶ Undo** – undo the last change. Faded when there is nothing to undo.
   - **Clear unlocked periods**
   - After a thin divider, the print buttons: **PDF: this**, **PDF: all classes**, **PDF: all teachers**, **PDF: master**, **Excel**
2. **Messages:** the result of the last generation (green = all good; orange = some periods could not be placed). If there are clashes, a red box lists them: "Sreeja K: Monday Period 3 – 8A, 9B".
3. **Second row:**
   - **View by** – two radio buttons: **Class**, **Teacher**.
   - **Class** (or **Teacher**) box – whose timetable to show.
   - **List view** – checkbox.
   - "… periods filled" – how many periods are filled in the whole school.
4. **The grid** – the timetable.
5. **"▸ Saved versions"** – at the very bottom of the page.

### 9.2 Generating the timetable

1. Click the blue **"⚡ Generate timetable"**.
2. **If there are errors to fix**, a "Please fix these first" dialog appears. For example a class has 38 periods planned but the week has only 35 slots. Click **Close**, fix them and try again.
3. **If there are only warnings**, a "Check before generating" dialog appears. For example some subjects have no teacher. Click the blue **"Generate"** to continue, or **Cancel** to fix them first.
4. While it works you see a spinning circle and "Generating timetable, please wait…". It usually takes a few seconds (at most about 10).
5. **Result:**
   - Green: "✓ Timetable generated. All periods placed without clashes."
   - Orange: "… periods could not be placed:" with the class, subject and count below. Generate again (each try gives a different result), or see [section 18](#18-common-questions-and-problems). You can also place the rest by hand in the empty (dashed) cells.
6. **Locked (🔒) periods** stay where they are when you generate. Everything else is made fresh.
7. Don't like the result? Click **↶ Undo** to get the previous timetable back.

**If some sections have their own timings:** the app looks at the real time, not the period number, so a teacher never gets two classes that overlap even by a few minutes. After changing the timings in School Profile, always generate again.

### 9.3 Reading the grid

- **Left column:** the days (Monday, Tuesday …). A day with its own timings shows "own timings: 09:00–09:40" in small letters under its name.
- **Top row:** Period 1, Period 2 …, each with its time in small letters.
- **In each cell:**
  - At the top in bold, the **subject's short name** (for example MAT).
  - Below in small letters, the **teacher's short name** (for example SK). Two teachers: "AK+SN".
  - The **background colour** belongs to the subject. Same colour = same subject.
- **Small symbols in the top right corner:**

| Symbol / look | Meaning |
|---|---|
| 🔗 | Combined language period – also at this time in other classes |
| 🔒 | Locked period – not moved when you generate |
| ⚠️ + red border | Clash: this teacher has another class at the same time, or is marked "Not available" then |
| Uncoloured cell with a dashed border | Empty period |
| Blue dashed border | A "picked" period (when swapping with the keyboard) |
| Thick yellow border | The cell that is selected now |

**If some sections have their own timings:** each class has as many columns as its own section has periods, with the times of that section. Clashes are found by time, so the clash list shows two periods with their times, for example "Period 4 (11:45–12:25) / Period 5 (12:10–12:50)".

### 9.4 Changing a period – double-click

1. **Double-click** the cell you want to change (on a touchpad, tap twice quickly).
2. A dialog opens. Its title has the class, day, period and time: for example "7B: Monday, Period 3 (10:30–11:15)".
3. **"Choose the subject for this period"** lists all subjects of this class as radio buttons. Each shows:
   - The coloured short name, subject and teacher.
   - In small letters below: "3/5 placed" (3 of the 5 periods a week are already placed).
   - **⚠** and where, if the teacher has another class at that time. Better to avoid these.
   - At the very top, **Empty** – to leave the period empty.
4. Click the subject you want.
5. At the bottom, **"Lock this period (generator will keep it)"** – tick it to lock this period.
6. Click the blue **Save**.
7. If you chose a subject with ⚠, it asks "Place it anyway?". If you are sure, click **"Place anyway"**.

**To empty a period:** double-click → **Empty** → Save.

**To lock / unlock:** double-click → tick or untick "Lock this period" → Save. A locked cell shows 🔒.

> **When to lock:** for example the last period on Friday must always be PT. Place it by hand, lock it, then generate; everything else is arranged around it.

### 9.5 Swapping two periods – drag and drop

1. **Press and hold** the left mouse button on a cell.
2. Without letting go, move the mouse over another cell. That cell darkens slightly and gets a blue dashed outline.
3. **Let go** of the button there. The two periods swap places. "Swapped Monday Period 2 and Wednesday Period 5." appears at the bottom.

- **On a touchpad:** hold down the touchpad's left button with one finger and move with another. Or tap the cell twice and keep your finger down on the second tap while moving (depends on your Windows touchpad settings).
- Dragging onto an empty cell moves the period there and leaves the old place empty.
- If the swap gives a teacher a clash, it asks "Swap anyway?".
- **🔒 Locked periods** cannot be dragged. Unlock them first.
- **🔗 Combined periods** cannot be dragged, because they must move together in the other classes too. Double-click the empty cell where it should go and choose it there; it moves in all its classes together.
- Made a mistake? **↶ Undo**. Up to the last 40 changes can be undone.

### 9.6 Teacher view

Click the **Teacher** radio button next to **View by**, then choose a name in the Teacher box. The **Timetable** button of a teacher on the Teachers page also brings you straight here.

- Each cell shows the class this teacher goes to (at the top, in bold) and the subject. An empty cell means free.
- You cannot make changes in this view; it is for viewing.
- To open the class in a cell: click that cell once and press **Enter** on the keyboard. That class's timetable opens, where you can make changes.

**A teacher of two sections with different timings:** the same period number is not the same time in both. So the time is shown with every class, for example "10:35–11:15: 9A, Malayalam I". One cell can have two classes at different times; that is not a clash. A cell without a class reads "No class", not "Free", because the teacher may be in the other section at that time. For the day in time order, use the Now page → One teacher.

### 9.7 List view

Tick **List view** and the grid is replaced by a heading for each day with a list of its periods. Each line ends with a **Change** button that opens the same dialog as double-clicking. Useful when the grid feels cramped on a small screen. Untick it to go back to the grid.

### 9.8 Saved versions

Keep a timetable to bring back later, for example "Term 1", "Exam week".

1. At the very bottom of the page, click **"▸ Saved versions"** to open it.
2. Type a name in **Version name** and click **"Save as version"**.
3. The table below lists each version with **Restore** and a red **Delete** button. A restore can be undone with Undo too.

### 9.9 PDF and Excel

| Button | What you get |
|---|---|
| **PDF: this** | The timetable of the class / teacher on screen now |
| **PDF: all classes** | Every class, one per page, with the class teacher's name. For the classroom walls. |
| **PDF: all teachers** | Every teacher, one per page. To hand out. |
| **PDF: master** | One page per day with all classes in one table. For the staff room. |
| **Excel** | Everything in one Excel file: a sheet for each class, teacher and day |

Clicking a button opens the Windows "Save As" window. Choose a folder and click **Save**. The PDFs are landscape. To print, open the PDF and press **Ctrl+P**.

**If some sections have their own timings:** each class has its own times in the PDF and Excel, and the master PDF has a separate table for each set of timings on every day.

---

## 10. Leave & Substitution

Click **🔁 Leave & Substitution** in the menu, or the blue **"🔁 Mark leave & create substitutions"** button on the Today page. This is the most important part of the app; use it every morning.

### 10.1 Choosing the date

In the top card:

- The **Date** box has today's date already. Click the calendar icon to change it.
- **Today** and **Tomorrow** buttons – one click for today or tomorrow. You can prepare tomorrow's substitutions the evening before.
- To their right, the chosen date in full in bold, for example "Tuesday 24 November 2026".
- **On a normal holiday** (for example a Saturday) an orange box says "There are no classes on this day…". If there are classes that day, choose a day in **"Classes on this day? Follow the timetable of"** and click **"Make it a working day"**.
- **On a normal working day** there is a small **"Mark this day as a holiday"** button.
- **On a special day** you see "📆 Special day: …" and an **"Undo special day"** button.

### 10.2 Adding the teachers on leave

In the "Absent teachers" card. The number in brackets in the heading is how many you have added.

1. Click the **"Type or choose a teacher"** box.
2. Type the first letters of the name (for example `sree`) or the short name (`SK`). You can click the right name in the list that opens below.
3. Choose the leave type in the **Leave type** list to its right:
   - **Full day**
   - **Forenoon** – the periods before lunch
   - **Afternoon**
   - **Specific periods**
4. Click **Add**. Pressing Enter in the name box works too.
5. The box clears for the next teacher. Teachers already added no longer appear in the name list.

**Each teacher added gets a row below:**

- The teacher's name in bold on the left.
- **Leave type** – can be changed later here.
- **"Work for the class (optional)"** – what the children should do. For example "Revise chapter 2", "Page 45 exercise". It goes into the substitution message and the PDF.
- A red **Remove** at the right end – take them off the list.
- With **Specific periods**, checkboxes numbered 1, 2, 3 … appear under the row. Tick the periods of leave.

**If some sections have their own timings:** "Forenoon" and "Afternoon" follow the lunch break of each class's own section. With "Specific periods", the period numbers are those of each class; the classes the teacher has are written next to the number, for example "4 (9A)".

### 10.3 Creating the substitutions

1. Click the blue **"🔁 Create substitutions"** at the bottom of the card. (It is faded while nobody is on the list or when there are no classes that day.)
2. A new card appears below, headed for example "Substitutions for Tue, 24 Nov 2026: 9 periods, 9 covered".
3. Each row of the table has: **Period** (with time), **Class**, **Subject**, **Absent** (the teacher on leave), and **Substitute** (the teacher who goes – a list). A row with nobody shows "⚠ No substitute".

**How the app picks a substitute:**

- Only teachers who are **free** in that period.
- **Preferred:** teachers of that class, teachers of the same subject, the class teacher.
- **Fairness:** teachers with fewer periods today and fewer substitutions in the last 30 days come first.
- **Left out:** teachers who have reached the daily substitution limit (usually 2), and teachers who would lose their last free period of the day. A period with classes just before and after gets lower priority.
- Only if nobody else is free is someone over the limit used; that row shows an orange "over daily limit" badge.

**Changing a substitute by hand:**

1. Click the **Substitute** list in that row.
2. The list has:
   - At the top, **"⚠ No substitute"** – nobody.
   - The **"Free"** group – teachers free in that period, best first, each with the reason: for example "Divya Mohan – teaches this class · 1 periods today".
   - **"Busy at this time"** – teachers with a class then, and which class. Do not choose these.
3. Click the name you want. It is saved at once: "Anil Kumar P will take 7B, Period 3.".

**"Re-assign automatically"** throws away the changes you made by hand and lets the app decide everything again.

**Everything is saved automatically.** Open the same date later and the leave list and substitutions are still there.

**If the leave list changes later** (for example one more teacher is absent), an orange box says "The absent list changed. Press Create substitutions again…". Click "Create substitutions" again. Rows you changed by hand are kept as far as possible.

**If some sections have their own timings:** the app suggests only teachers who are free during those very minutes, in every section. The message and the PDF are in time order, with the time of each class.

### 10.4 Sharing on WhatsApp, PDF

Four buttons below the table:

- Blue **💬 Share on WhatsApp**:
  1. WhatsApp Desktop opens with the message ready.
  2. Choose who to send it to (for example the staff group) and send.
  3. The message is also copied to the clipboard. If it does not appear in WhatsApp, open the group, right-click where you type and choose **Paste** (or press **Ctrl+V**).
  4. Without WhatsApp Desktop, WhatsApp Web opens in the browser.
- **📋 Copy text** – copies the message. Paste it anywhere: Telegram, SMS, email.
- **📄 Save PDF** – a PDF such as `Substitution_2026-11-24.pdf` with the school name, date, teachers on leave, the table, a signature column on every row, and space at the end for "Prepared by" and "Headmaster / Principal". Print it for the notice board.
- **Re-assign automatically** – see above.

Click **"▸ Message preview"** to read the whole message before sending. It looks like this:

```
*Substitution – Tuesday 24 November, 2026*
Govt. Model School

Absent: Sreeja K (Full day), Rajesh M (Afternoon)

*Period 1 (09:30–10:15)*
• 9A – Malayalam I → Vinod K (for Sreeja K)
   Work: Revise chapter 2
...
*Duty list*
Vinod K: P1 9A, P5 8B
```

In WhatsApp, lines between `*` are shown in bold. The **"Duty list"** at the end gives each teacher, in one line, every place they need to go that day.

---

## 11. Now

Click **🕒 Now** in the menu. It answers "Who is in 8B right now?", "Where is this teacher now?", "Who is free now?".

In the top card, from left to right:

1. **Show** list: **Whole school**, **One class**, **One teacher**.
2. **Class / Teacher** box – only with One class / One teacher. Type and pick the name.
3. **Day** and **Period** lists – normally "Today (live)" and "Current (live)", meaning now. Choose another day and period to ask things like "What is in 7A on Thursday, period 3?".
4. **Read aloud summary** – shows the main answer in the message box at the bottom right (a screen reader reads it aloud).

**The result below:**

- **Whole school:** the current period in large letters. On the left, a table of all classes with the current subject and teacher. On the right, **"Free teachers now"** – for when you need someone urgently.
- **One class:** the class, subject and teacher in large letters. If there is a substitution today: "Anil Kumar P (substitute for Sreeja K)". Below, the next period.
- **One teacher:** where they are now (in a class / on substitution / free / on leave). Below, the whole day's list, with the current period in bold.

During a break it shows "Break now. Next: Period 3"; before school "Before school"; after school "School is over for today.". In live mode the result refreshes itself every 30 seconds, so you can leave this page open on the staff-room computer.

**If some sections have their own timings:**

- **Whole school:** at the top, one line for each set of timings, for example "UP: Current period: Period 4" and "HS: Current period: Period 5". The table shows the period of each class. "Free teachers now" lists those who are free in every section where a period is going on.
- **One class:** the periods and times of that class's section.
- **One teacher:** for a teacher of both sections, the class now, the next class, and the day's classes in time order.

---

## 12. Today dashboard

Click **🏠 Today** in the menu. This is the first page when the app opens.

- **At the top:** today's date and the school name. A blue message if today is a special day.
- **Four big number cards** (in one row):
  - **Now** – the current period (or Break / Holiday / School over)
  - **Absent today** – how many teachers are on leave today
  - **Substitutions covered today** – for example "8/9" (8 of 9 periods have someone)
  - **Classes · Teachers** – the number of classes and teachers
- **Three buttons:** blue **"🔁 Mark leave & create substitutions"**, **"🕒 What is happening now"**, **"📅 Timetable"**.
- **Absent today** card (only when someone is on leave): names and leave type. Below: red "… periods are not covered yet.", green "All periods are covered.", or orange "Substitutions not created yet.".
- **Setup checklist:** ✅ done, ⬜ not done, with a **Go** button for each unfinished item.

**Also, when needed:**

- **Exam today:** on an exam day, the name of the exam appears at the top, with a warning if a room has no teacher. The **"Duty list"** button opens that day's duty.
- **Unfinished entries:** if a form was left half filled, a button takes you back to it.
- **Now:** if some sections have their own timings, the current period of each is shown.

---

## 13. Reports

Click **📊 Reports** in the menu.

1. The **From** and **To** dates at the top (normally the 1st of this month to today). Change them and the tables below update at once.
2. Four cards:
   - **Substitutions taken** – how many each teacher took, most first. Each row has a blue **bar**; a longer bar means more substitutions. If the bars are about the same length, the work is being shared fairly.
   - **Leave taken** – full days, half days, single periods.
   - **Periods lost per class** – periods without the teacher, how many were covered, how many were lost (red badge).
   - **Teacher workload** – assigned periods, periods in the timetable, limit, and Status (green OK / red Over limit).
3. Save the report with the **Excel** and **PDF** buttons at the top. For a staff meeting or for the HM.

---

## 14. Import / Export / Backup

Click **💾 Import / Export** in the menu.

### Excel

The first card has two rows of buttons:

- **Export timetable to Excel** – the full timetable as an Excel file.
- **Download teachers template** – the template for teachers ([section 7.1](#71-importing-from-excel-or-google-sheets)).
- **Download timetable template** – an empty sheet for each class.
- Blue **Import teachers from Excel** – import the list of teachers.
- Blue **Import timetable from Excel** – import a timetable your school already uses.

**To import an existing timetable, the Excel file must look like this:**

- One sheet per class, named after the class (`5A`, `+1 S1`).
- First row: `Day`, `P1`, `P2`, …; then one row per day: `Monday`, `Tuesday`, …
- Each cell: "Subject / teacher short name", for example `Mathematics / SK`. Two teachers: `Arabic / AK + SN`.

Missing subjects and teachers are created automatically. Periods at the same time with the same teachers in several classes are recognised as combined periods. It asks to confirm before importing. Click **"▸ Excel format help"** to read this inside the app too.

### Backup

- Blue **Save backup:** everything (school, teachers, timetable, leave and substitution history) in one file: `Samayam-backup-date.json`. Keep it on a pen drive or Google Drive. **Take a backup at least once a week.**
- **Restore from backup:** choose a backup file and all current data is replaced with it. It asks to confirm first. This is also how you move to another computer.

### Demo and reset

- **🎓 Load demo school** – the demo school. Current data is replaced.
- Red **Delete all data** – deletes everything. **This cannot be undone.** Take a backup first.

---

## 15. Settings

Click **⚙️ Settings** in the menu.

**Three lists in the first card:**

- **Language:** English / മലയാളം.
- **Theme:**
  - **System** – follows Windows light or dark.
  - **Light** – white background (default).
  - **Dark** – dark background, easier on the eyes at night. The timetable colours become darker.
  - **High contrast** – black background, white text, yellow buttons. For low vision and for projectors.
- **Text size:** 90%, 100%, 115%, 130%, 150%. If the text feels small, try 115% or 130%.

**Keyboard shortcuts** – a table of all keyboard shortcuts.

### Updates

In the "⬆️ Updates" card:

- **"Check for updates automatically when Samayam starts"** – checkbox (ticked by default). A few seconds after the app opens, it quietly checks for a new version. If there is one, an orange **"⬆️ New version 1.x.x"** button appears below the language button on the left. Click it to come to this card. Without internet nothing is shown.
- **"🔄 Check for updates now"** – click any time. The result appears in the card's message box.
- **"▸ What is new in …"** – click to read what changed in the new version.

**If you installed with Setup:**

1. Click the blue **"Download and install"**. The message box shows the download percentage.
2. When it is done, a blue **"Restart and install now"** button appears. Click it.
3. It asks to confirm. Then the app closes, installs the new version and opens again. You do not need to click anything in the installer. Your data is kept.

**If you use the Portable version:**

1. Click **"Download the new portable version"**. The new file is saved in the same folder as the current one.
2. Click **"Show the new file"** to open that folder with the new file selected.
3. Close the current app (✕ at the top right) and double-click the new file. You can delete the old file afterwards.

**Privacy:** checking for updates only asks GitHub for the latest version number. Nothing about your school is sent.

### About

The app version and where the data file is. Three buttons: blue **📖 User guide (F1)**, **📰 What's new**, and **Open data folder** (opens the folder with the data file).

**What's new:** what changed in each version, in the app's language. No internet needed. After an update, this page opens once by itself the first time the app starts, with a green "Samayam was updated to version …" message at the top. When you have read it, click the blue **"Continue"** at the bottom to go to Today.

The data is kept in `%APPDATA%\Samayam\samayam-data.json`. Each save keeps the previous copy as a `.bak` file.

---

## 16. Daily use – an example

**About 3 minutes in the morning:**

1. Open the app. The Today page appears.
2. Click the blue **"🔁 Mark leave & create substitutions"**. The date is already today.
3. In "Type or choose a teacher", type each absent teacher's name and click **Add**. For half-day leave, change the Leave type.
4. Write the "Work for the class" if needed.
5. Click the blue **"Create substitutions"**.
6. Look at the table. Any "⚠ No substitute" rows? Change a substitute if you want.
7. Click **"Share on WhatsApp"** and send it to the staff group. Or click **"Save PDF"**, print it and put it on the notice board.

**During the day:** "Who is free now?" – menu **🕒 Now** → "Free teachers now".

**Once a week:** **💾 Import / Export** → **"Save backup"**.

**Once a month:** **📊 Reports** → check that the "Substitutions taken" bars are about equal.

**On an exam day:**

1. Click **📝 Exam Duty**. Today is already chosen under "Duty of each day".
2. If a teacher has not come: choose the teacher and the leave type under "Sudden leave" and press **"Mark leave and find a replacement"**.
3. Send the day's list on WhatsApp, or print it for signatures. See [section 19](#19-exam-duty).

---

## 17. A few keyboard shortcuts that save time

Everything can be done with the mouse alone, but these make you faster. In the menu on the left, each button shows its shortcut in faint letters on the right.

| Key | What it does |
|---|---|
| Alt+1 … Alt+9, Alt+0 | Go straight to a menu page (Alt+1 = Today, Alt+3 = Leave & Substitution, Alt+4 = Timetable …) |
| Alt+E | Exam Duty |
| F1 | This guide |
| Ctrl+F1 | Help for just the part you clicked |
| Alt+L | Switch language |
| Esc | Close a dialog |
| Enter | In a name box: pick the name / add to the leave list |
| Ctrl+Z | On the Timetable page: undo the last change |

**In the timetable grid, after clicking a cell once:**

| Key | What it does |
|---|---|
| Arrow keys | Move to the next cell |
| Enter | Same as double-click – the dialog to change the period |
| L | Lock / unlock (without opening the dialog) |
| Delete | Empty the period (without opening the dialog) |
| Space, then Space on another cell | Swap two periods (instead of dragging) |

---

## 18. Common questions and problems

**Today, Timetable and other pages are missing from the menu.**
The school profile has not been saved yet. Enter the school name in School Profile and click "Save school profile".

**A button is faded and does not respond.**
Something it needs is missing. For example "Create substitutions": add someone to the leave list, or that day is a holiday. "Undo": there is nothing to undo.

**I cannot drag a period in the grid.**
Check whether the cell shows 🔒 (locked) or 🔗 (combined) ([section 9.5](#95-swapping-two-periods--drag-and-drop)). The teacher view cannot be changed; choose View by → Class.

**"… periods could not be placed".**
Check these one by one:

1. On Classes & Subjects, are all badges in the "All classes" table green?
2. On Teachers, does anyone have a red "Over limit"?
3. Does a teacher have too many "Not available" times ticked?
4. Is a subject's "Max/day" too low?

Then generate again.

**Cells in the grid have a red border and ⚠️.**
That teacher has another class at the same time. The red box at the top of the page lists every clash. Drag one of them somewhere else, or generate again.

**One teacher gets too many substitutions.**
Lower "Max substitutions per teacher per day" in School Profile. Look at the "Substitutions taken" bars in Reports.

**A teacher has classes all day with no free period.**
Set "Minimum free periods per teacher per day" in School Profile to at least 1 and generate again.

**I changed School Profile but nothing changed.**
Open School Profile again; your changes are still there. They are used once you click the blue "Save school profile" at the bottom.

**WhatsApp opened but the message is not there.**
The message is on the clipboard. Open the group, right-click where you type → Paste, or Ctrl+V.

**The text is too small / does not fit on the screen.**
Change Settings → Text size. If the grid is cramped, maximise the app window, or use "List view" on the Timetable page.

**Moving the data to another computer.**

1. On the old computer: Import / Export → "Save backup".
2. Install the app on the new computer.
3. Import / Export → "Restore from backup" → choose that file.

**I made a change to the timetable by mistake.**
**↶ Undo** on the Timetable page, up to the last 40 changes, while the app stays open. Keep important timetables with "Save as version".

**UP and HS have different timings. How do I enter that?**
School Profile → "Periods and timings" → tick **"Some sections have different timings"**. Step by step in [section 6.2](#62-periods-and-timings).

**The checkbox for different section timings is not there.**
It appears only when more than one section is ticked under "Sections in this school". If all your classes are in one section, you do not need it.

**I entered the section timings, and now there are many clashes.**
The old timetable was made for the old timings. Generate it again.

**How do I arrange exam duty?**
See [section 19](#19-exam-duty). Questions about it are at its end.

**I found a problem or have an idea.**
Write it as an "Issue" at <https://github.com/hamsajaisal/samayam/issues>, in Malayalam or English. To add a screenshot: press **Windows+Shift+S**, select part of the screen, then press Ctrl+V in the issue.

---

## 19. Exam Duty

Click **📝 Exam Duty** in the menu on the left (or press Alt+E). Enter the exam dates and the number of rooms, and the app decides who is in which room, who is in reserve and who is off. It uses the teachers you have already entered, so there is nothing to type again.

**Words used here:**

- **Room duty** – being in an exam room as the invigilator.
- **Reserve** – teachers who are in school without a room, ready if someone does not come.
- **Off day** – a day on which the teacher has no duty.
- **Exam wing** – the team that counts and sorts the question papers and quickly brings anything that is missing. It has a leader.

**How the page is laid out:** from top to bottom, under these headings:

1. Exam days and rooms
2. Teachers and exam wing
3. Duty list
4. Duty of each day – appears after the list is made
5. Teacher chart – appears after the list is made
6. New exam – at the very end; when there is no exam yet, only this part is there

Parts 2, 5 and 6 have a **▸** arrow: click the heading to open or close them. Everything except the "New exam" form is saved as soon as you click outside a box; what you typed in that form is kept too, if you stop half way.

**Quick start:** create the exam → check the rooms of each day → choose the exam wing and any special cases → **"Make duty list"** → print.

> On exam days the app does not use the timetable. It takes it that there are no classes then.

### 19.1 Creating an exam

1. Go to the **"New exam"** part. If this is your first exam it is already open. Otherwise it is at the bottom of the page; click it to open.
2. **"Exam name"** – for example "Onam exam – UP". It is printed on every list.
3. **"First exam date"** and **"Last exam date"**. If the exam is on one day only, leave the last date empty. Click the 📅 icon at the right end of the box and pick the date.
4. **"Rooms in the forenoon"** and **"Rooms in the afternoon"** – how many rooms have an exam. Enter **0** if there is no exam in that half of the day.
5. **"Sections (their teachers are added)"** – click to tick the section. The teachers who teach in that section are added to the exam.
6. Click the blue **"Create exam"**. The message at the bottom right says, for example, "Onam exam – UP: 6 exam days, 23 teachers."

- **Holidays** between the two dates are left out: weekly holidays, and special days you marked as holidays.
- **If something is missing**, the app says what it is and puts the cursor in that box.
- **If LP, UP, HS and HSS teachers do not take duty for each other**, create a separate exam for each section.
- **If they do share duty**, tick all those sections in one exam.

### 19.2 Exam days and rooms

There is one row for each exam day:

- **"Rooms in the forenoon"**, **"Rooms in the afternoon"** – change the number for any day. **0** means there is no exam then.
- **"Exam or note"** – for example "Maths". It is printed with that day.
- **Remove** – take that day out.

Type the new number and click outside the box.

**To add another day:** choose the date in **"Add a date"** below the table and click **Add**.
The new day starts with the number of rooms of the last day.

#### Reserve, off days, times and room names

These boxes are below the table:

- **"Reserve teachers each forenoon / afternoon"** – how many reserve teachers you would like each time. Usually 3.
- **"Reserve must not go below"** – the smallest reserve you can accept. To give someone an off day, the app may make the reserve smaller, but never below this number if there are enough teachers. Usually 1.
- **"Off days for each teacher"** – how many days each teacher should be free. Enter **0** if nobody needs an off day.
- **"Forenoon time (optional)"**, **"Afternoon time (optional)"** – for example "10:00–12:15". Only for the printed list and the message.
- **"Room names, separated by commas (optional)"** – for example `5A, 5B, 6A, Hall`. The first name is used for room 1, the second for room 2, and so on. Without names, the rooms are called Room 1, Room 2 …
- **"Exam name"** – to change the name later.

### 19.3 Teachers and exam wing

There is one row for each teacher, with three lists.

Click a list and choose. It is saved at once.

**1. Work:**

- **"Room duty"** – for most teachers. Nothing to change.
- **"Exam wing"** – counts and sorts the question papers, and brings any missing paper, map or sheet. No room duty, no reserve turn.
- **"Exam wing leader"** – there is one leader. If you choose another, the earlier leader becomes an ordinary member.

The number of exam wing members, their names and the leader are written above the table. How many members you need is for the school to decide.

**2. Duty time:** **"Forenoon and afternoon"**, **"Forenoon only"** or **"Afternoon only"**. Use this for a teacher who can come for only half the day.

**3. Off day:**

- **"Automatic"** – the app chooses the day.
- **A date** – if the teacher wants that day off. The app gives no duty on that day.
- **"No off needed (e.g. daily wages)"** – the teacher can have duty every day.

For the exam wing, "Duty time" and "Off day" are switched off, because they have no room duty.

**Adding or removing a teacher:** choose the name in **"Add teacher"** below the table and press **Add**. **Remove** in a row takes that teacher out of this exam only; nothing changes on the Teachers page.

> When you create the next exam, these choices come by themselves. You only change what is different.

### 19.4 Making the duty list

1. First read the line under the heading, for example "48 room duties, 9 teachers for room duty – about 5.3 each".
2. If there are not enough teachers at some time, a message says when, for example "… 5 rooms, but only 4 teachers can come". You can still make the list, but some rooms may be empty.
3. Click the blue **"Make duty list"**. The result appears below the button.

**What the app puts first:**

1. Every room has a teacher.
2. Every teacher gets an off day.
3. The reserve is as large as you asked, but never below your lower limit if there are enough teachers.

**How it stays fair:**

- Everyone gets the same number of room duties, or a difference of one. Teachers who can come only for half the day, or who have fixed off days, may differ a little more.
- Forenoon and afternoon turns are balanced.
- The reserve is not always the same people.
- A teacher gets a different room each time, where possible.
- Duty both in the forenoon and in the afternoon of one day is kept as rare as possible.

#### Messages after the list is made

- **"Every room has a teacher, and the reserves and off days are complete."** – all is well.
- **"No teacher for duty"** – the rooms without a teacher, with date and time. Reduce the rooms or add teachers, and make the list again.
- **"Exam wing members are in rooms, because the reserves are finished"** – with the names.
- **"No off day was possible for"** – with the names. Reduce "Reserve must not go below", reduce rooms, or add teachers. For those who do not need an off day, choose "No off needed".
- **"Fewer reserves than wanted"** – on which days, and how many there are. Often this is only because off days were given.
- **"Days, rooms or teachers were changed after this list was made"** – you changed something above. The list is still the old one; make it again.

**Making it again:** the same button is now called **"Make the duty list again"**. The app asks first, because changes made by hand and marked leaves will be lost.

### 19.5 The duty of each day

1. Choose the day in the **Date** list. Today, or the next exam day, is already chosen.
2. The table has a row for each room, and a column each for the forenoon and the afternoon.
3. Below the table are the reserve teachers, the exam wing, those who are off, and those who are absent.

**To change the teacher of a room:**

1. Click that room's list.
2. Choose a name. The names are in groups:
   - **"Reserve"** and **"No duty at this time"** – the best choices.
   - **"Exam wing"**, **"Exam wing leader"** – only when really needed.
   - **"Usually not at this time"** – for example a teacher you marked "Forenoon only".
   - **"Off day"** – someone who is off that day. If you choose them, they lose that off day.
   - **"Change places with"** – teachers who are in another room now. The two teachers change rooms.
3. It is saved at once.

The teacher who was in the room goes to the reserve. A teacher who has duty in another exam at that time is not in the list at all.

### 19.6 Sudden leave

Use this when a teacher does not come on an exam day. It is in the "Duty of each day" part, above the table.

1. Choose the day in the **Date** list.
2. Choose the teacher in the **Teacher** list.
3. **Leave type** – Full day, Forenoon or Afternoon.
4. Click **"Mark leave and find a replacement"**. The new name appears in the table, with "In place of" and the absent teacher's name below it.

**Who is taken, in this order:**

1. A reserve teacher – the one with the fewest duties first.
2. A teacher with no duty at that time.
3. A member of the exam wing.
4. The exam wing leader.
5. If nobody is left: **"No teacher for duty"**. Then change that room by hand, or put two rooms together.

Teachers who are off are never called by the app. If you want to call one, choose the name by hand ([section 19.5](#195-the-duty-of-each-day)).

- If the teacher had no room at that time, the app says that no replacement is needed.
- **If the teacher comes after all:** press **"Cancel leave"** next to the name. The teacher gets the room back, and the replacement goes back to the reserve.
- This leave is only for the exam. It is not counted on the Leave & Substitution page or in Reports.

### 19.7 Printing and sharing

The buttons are at the end of the "Duty of each day" part:

- **"PDF: this day"** – the list of the chosen day: room, teacher and a **signature** column, then reserve, exam wing and off days. Put it in the staff room.
- **"PDF: all days"** – the same, one page for each day.
- **"PDF: teacher chart"** – one page (or more) with every teacher's duties for the whole exam.
- **Excel** – all of this in one file, if you want to change it yourself.
- **"Share on WhatsApp"** – opens WhatsApp with the list of the chosen day as a message. Choose the staff group and send. The message is also copied, so if it does not appear, paste it with **Ctrl+V**.
- **"Copy text"** – only copies the message.

For a PDF or Excel file, the Windows "Save" window opens with a name filled in. Click **Save**.

### 19.8 Teacher chart

Click **"▸ Teacher chart"** to open it.
There is a row for each teacher and a column for each day: the room, "Reserve", "Off", "Exam wing" or "Absent". The last two columns are the total room duties and reserve turns. Use it to see whether duties are shared fairly, and to tell a teacher all their duties at once.

### 19.9 Several exams, and deleting an exam

- When there is more than one exam, an **Exam** list appears at the top of the page. Choose the exam you want to see.
- If a teacher is in two exams, for example UP and HS on the same days, the app never gives that teacher duty in both at the same time. Make the list of one exam first, then the other.
- **"Delete this exam"** removes the exam and its duty list. The app asks first. It cannot be undone, so save a PDF if you need a record.
- Old exams do no harm. Keep the last one, so that the next exam starts with the same teachers' choices.

### 19.10 Questions about exam duty

**"No off day was possible for …" appears.**
There are too few teachers for that many rooms. For example: with 9 teachers, 5 rooms, and a reserve that must not go below 3, only one teacher can be off each day. In 6 days that is only 6 of the 9. Reduce "Reserve must not go below", or choose "No off needed" for those who do not need it.

**One teacher has more duties than the others.**
Look at the "Duty time" and "Off day" of the others. If some come only in the forenoon, the afternoon duties go to the rest.

**A teacher is missing from the exam.**
Only teachers who teach in the ticked section are added. Choose the name in "Add teacher" ([section 19.3](#193-teachers-and-exam-wing)).

**A holiday was declared during the exam.**
Remove that day in "Exam days and rooms", add the new date, and make the list again.

**I need to seat the pupils in the rooms too.**
The app does not do that yet. It only arranges the teachers' duty.

---

*Samayam – may every class have a teacher.* 🙏
