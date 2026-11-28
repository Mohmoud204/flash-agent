# ⚡ Flash — وكيل ذكاء اصطناعي شامل

**Flash** هو وكيل ذكاء اصطناعي واحد لكل شيء: محادثة، بحث ويب حي، توليد صور، خطط فيديو كاملة، مساحة كود، خطة وكيل تنفذ الأهداف خطوة بخطوة، جداول إكسل، ذاكرة، ومهام — كل ذلك في ملف واحد `index.html` يعمل في المتصفح بدون خادم.

> **الاسم:** Flash (وليس Omni Agent). المستودع المقترح: **flash-agent**.

## المزايا

- **محادثات متعددة:** إنشاء/تبديل/حذف محادثات، محفوظة في `localStorage`.
- **الذاكرة:** ملاحظات محفوظة محلياً؛ عند إرسال رسالة يعرض التطبيق أي ذكريات استرجعها (مطابقة كلمات مفتاحية) ويُدخلها في السياق.
- **أوضاع الكتابة:** محادثة / بحث ويب / تصميم صورة / خطة فيديو / خطة وكيل.
- **إعدادات النموذج:** Base URL + API Key + Model، تُحفظ في المتصفح فقط. Presets: OmniRoute المحلي `http://localhost:20128/v1`، OpenRouter `https://openrouter.ai/api/v1`، OM Router `https://api.omrouter.com/v1`. بدون مفتاح يعمل التطبيق في **وضع تجريبي دون اتصال (Offline Demo)** ويقول ذلك بوضوح — لا يتظاهر أبداً بأن الرد جاء من نموذج.
- **مبدّل النماذج:** اختر Combo مثل `auto` أو `auto/free-coding` أو `auto/pro-coding`، ويعرض التطبيق النموذج الحالي وملاحظة الاحتياطي (Fallback). المسار المجاني هو OmniRoute المحلي.
- **بحث ويب حي (مثل Grok):** نتائج حقيقية من DuckDuckGo Instant Answer API مع بديل ويكيبيديا، مع روابط ووقت الجلب وملاحظة «جديدة/طازجة». ليست بثاً حياً من X/Twitter.
- **تصميم صور:** توليد صورة فعلية عبر Pollinations (بدون مفتاح) وعرضها في المحادثة وفي معرض الصور.
- **خطة فيديو:** من موضوع واحد، خطة إنتاج كاملة من 12 مشهداً (Hook + مشاهد بصوت وتعليق صوتي + فكرة مصغرة + عنوان + وصف + هاشتاغات). هذه **خطة + صور مشاهد، وليست ملف فيديو جاهزاً**.
- **مساحة كود (مثل Claude Code):** إنشاء/تحرير/حذف ملفات نصية وكود محفوظة في `localStorage`، مع محرر بسيط واختيار اللغة، وزر تشغيل/معاينة لملفات HTML (يفتح المعاينة في تبويب جديد عبر Blob URL)، وسجل خطوات (Task Log).
- **خطة وكيل (مثل Hermes):** اكتب هدفاً فيقسمه Flash إلى خطوات مرقمة، وينفذها واحدة واحدة في قائمة المهام، ويكتب نتيجة لكل خطوة — بالنموذج المتصل إن وُجد مفتاح، وإلا بالمخطط المحلي دون اتصال.
- **إكسل:** رفع CSV/XLSX (SheetJS عبر CDN)، عرض كجدول، تعديل أي خلية، تصدير CSV. إذا فشل تحميل SheetJS يبقى رفع وتصدير CSV يعملان.
- **التكاملات:** بطاقات YouTube وExcel/Sheets وGitHub وVercel وOpenRouter/OmniRoute مع حالة (متصل/غير متصل) وتعليمات وروابط.
- **المهام والأتمتة:** إنشاء مهمة (عنوان + ملاحظات + وقت)، تعليمها منجزة، وزر «تشغيل الآن» يكتب ملاحظة نتيجة.
- **عربي/إنجليزي:** زر تبديل يغيّر الاتجاه RTL/LTR والنصوص الرئيسية.

## v2 — مثل Claude Code + Grok + Hermes + Muse

الإضافات الجديدة في v2:

1. **مساحة كود مثل Claude Code** — ملفات + محرر + معاينة HTML + سجل خطوات.
2. **خطة وكيل مثل Hermes** — هدف ← خطوات مرقمة ← تنفيذ خطوة بخطوة ← نتيجة لكل خطوة.
3. **بحث حي مثل Grok** — نتائج جديدة مع وقت الجلب والروابط وملاحظة «طازجة».
4. **مبدّل نماذج مثل OmniRoute/Claude Code** — Combos (`auto` / `auto/free-coding` / `auto/pro-coding`) + ملاحظة Fallback + المسار المجاني OmniRoute المحلي.
5. **الاسم الجديد: Flash** في كل مكان داخل التطبيق.

**حدود v2 الصادقة:** لا يوجد وصول حقيقي للطرفية (terminal/shell) من صفحة Vercel الثابتة؛ لا يوجد بث حي من X/Twitter؛ لا يوجد عرض (render) فيديو أو صوت نهائي — خطط + صور فقط؛ لا يوجد رفع مباشر إلى GitHub من المتصفح (الرفع بأوامر git من جهازك).

## v3 — واجهة Claude Code + مزودون مجانيون

1. **واجهة مثل Claude Code داخل Cursor:** ثيم داكن (#0f0f0f)، شريط جانبي فيه المحادثات والملفات والتنقل بين الأقسام، عمود محادثة مركّز مع شاشة ترحيب «لقد وصلت إلى المكان الصحيح تماماً!» و6 اقتراحات، وصندوق كتابة ثابت أسفل الصفحة فيه زر + واختيار الوضع والموديل/الكومبو وزر إرسال برتقالي (#D97757). الشريط الجانبي ينهار بزر ☰، وفي الموبايل يختفي خلف زر القائمة.
2. **اسأل قبل التعديلات (Ask before edits):** زر في صندوق الكتابة، مفعّل افتراضياً ومحفوظ في `localStorage`. عند تفعيله يسألك Flash بتأكيد قبل أي إنشاء ملف أو كتابة فوق ملف — سواء من أزرار مساحة الكود أو من خطوات خطة الوكيل. ينطبق على الملفات المحلية في متصفحك فقط.
3. **كتالوج مزودين مجانيين (أزرار Preset بنقرة واحدة):** OmniRoute المحلي (combos معرّفة في إعدادات OmniRoute على جهازك)، OpenRouter المجاني (`openrouter/free` + قائمة موديلات `:free`، حدود الحساب الجديد 20 طلباً/دقيقة و50/يوم)، Gemini المجاني (`gemini-2.5-flash` و`gemini-2.0-flash` عبر `generativelanguage.googleapis.com/v1beta/openai` — والتطبيق يحذف الشرطة المائلة الأخيرة قبل `/chat/completions`)، Pollinations بدون مفتاح (نص `openai-fast` عبر `text.pollinations.ai/v1` — طلب واحد لكل IP مع ~45 ثانية بين الطلبات، وقد يدرّب المزود على المدخلات)، ونموذج مزود مخصص (Base URL + Model + Key) لأي مزود متوافق مع OpenAI مثل Groq وHugging Face Inference. زر «اختبار الاتصال» يعمل مع أي Preset نشط.
4. **حدود v3 الصادقة:** لا يوجد توليد فيديو/صوت مجاني بدون مفتاح داخل المتصفح — فيديو/صوت Pollinations يحتاجان مفتاحاً مجانياً من enter.pollinations.ai.

## إضافة كروم — Flash يتحكم في المتصفح

صفحة Vercel الثابتة **لا تستطيع** التحكم في المتصفح (فتح يوتيوب، النقر، ملء الحقول). الطريقة الحقيقية هي إضافة كروم في مجلد `extension/` — تعمل في كروم الخاص بك أنت، على التبويبات المفتوحة عندك، فعل واحد موافَق عليه في كل مرة.

**التثبيت:**
1. افتح `chrome://extensions`
2. فعّل «Developer mode» (وضع المطوّر) أعلى اليمين
3. اضغط «Load unpacked» (تحميل إضافة غير مضغوطة) واختر مجلد `extension/`
4. اضغط أيقونة Flash في شريط الأدوات لفتح اللوحة الجانبية

**ماذا تستطيع:** محادثة مع أي مزود مجاني (نفس إعدادات التطبيق)، والذهاب إلى رابط، والنقر على عنصر بالنص الظاهر عليه، والكتابة في حقل، والتمرير، وقراءة عنوان الصفحة ونصها — كل فعل يعمل فقط عندما تضغط زره أنت، مع زر «اسأل قبل التعديلات» للتأكيد الإضافي. فيها زر «فتح صفحة رفع YouTube Studio» — اختيار ملف الفيديو يتم من نافذة النظام وبيدك أنت، ثم ينقر Flash على خطوات الرفع التالية بموافقتك على كل نقرة.

**ماذا لا تستطيع:** لا تعمل بدون كروم مفتوح، ولا تتحكم في أي متصفح سحابي، ولا تختار ملفات محلية بصمت، ولا تنقر أو تكتب بدون أن تضغط الزر بنفسك.

**الأذونات (الحد الأدنى):** `sidePanel` (اللوحة الجانبية)، `tabs` (معرفة التبويب النشط)، `scripting` (حقن سكربت المحتوى في التبويب النشط عند الحاجة)، `storage` (حفظ الإعدادات محلياً)، `host_permissions` لصفحات http/https (حتى يعمل سكربت المحتوى على الصفحات التي تزورها).

## لوحة التحكم في المتصفح — مفتاح آلي / يدوي

زر «🌐 التحكم في المتصفح» أعلى الصفحة يفتح لوحة جانبية منزلقة (نفس نمط لوحة متصفح Muse) فيها مفتاح «وضع التحكم» بين **تحكم آلي** و**تحكم يدوي**، محفوظ في `localStorage` تحت `flash_controlMode` والافتراضي يدوي. في الوضع اليدوي يسألك Flash (نافذة تأكيد) قبل تنفيذ كل خطوة من خطة الوكيل وقبل كتابة أي ملف — حتى لو كان زر «اسأل قبل التعديلات» مطفأ — والزر نفسه يبقى متزامناً مع الوضع (يدوي ← مفعّل، آلي ← مطفأ، وتغييره يدوياً يبدّل الوضع). في الوضع الآلي تنفذ الخطوات والملفات دون سؤال. اللوحة نفسها توضح بصراحة أن الصفحة الثابتة لا تستطيع النقر داخل متصفحك، وأن التحكم الحقيقي يحتاج إضافة كروم، مع رابط مجلد `extension/` وخطوات التثبيت الثلاث.

في الإضافة، المفتاح نفسه أعلى لوحة «التحكم في المتصفح»، محفوظ في `chrome.storage.local` تحت `flash_controlMode` والافتراضي يدوي. يدوي: كل فعل يعمل فوراً بضغطة زر (مع التأكيد الإضافي إن كان مفعّلاً). آلي: الأزرار تضيف الأفعال إلى قائمة ظاهرة، وزر «▶ تنفيذ الكل» ينفذها بالترتيب مع فاصل قصير، وزر «⏹ إيقاف» يوقف التنفيذ.

## Flash مستقل عن Muse ⚡

**Flash يعمل مستقلاً تماماً عن Muse.** إذا نفد التوكن هنا في Muse أو توقف Muse، لا يتوقف Flash — لأن النسخة المنشورة على Vercel لا تستخدم توكن Muse أبداً ولا تتصل بـ Muse أصلاً.

- **كيف يعمل؟** Flash على Vercel صفحة ثابتة تتصل مباشرة بمزود النموذج الذي اخترته أنت في قسم الإعدادات داخل التطبيق (Base URL + API Key + Model). المفتاح يُحفظ في متصفحك فقط.
- **كيف أضيف مفتاحاً مجانياً؟** اختر واحداً من هذه الطرق المجانية (بدون بطاقة):
  1. **OpenRouter (نماذج مجانية):** أنشئ حساباً مجانياً على https://openrouter.ai ثم أنشئ مفتاحاً من صفحة Keys، والصق في Flash: Base URL `https://openrouter.ai/api/v1`، واختر موديلاً مجانياً (ابحث عن `:free` في قائمة النماذج).
  2. **Google Gemini (مفتاح مجاني):** أنشئ مفتاحاً مجانياً من https://aistudio.google.com/apikey — استخدمه مع أي واجهة متوافقة مع OpenAI تدعم Gemini، أو عبر OmniRoute.
  3. **OmniRoute المحلي (مجاني تماماً):** ثبّت OmniRoute على جهازك (`npm install -g omniroute` ثم `omniroute`) — يفتح على `http://localhost:20128/v1`، وأضف مزودين مجانيين فيه، واختر Combo مثل `auto/free-coding`. عند انتهاء كوتة نموذج ينتقل تلقائياً للنموذج التالي.
- **بدون مفتاح أصلاً؟** يبقى Flash مفيداً: خطة الوكيل، خطة الفيديو، الصور، البحث، إكسل، المهام، الملفات والذاكرة كلها تعمل دون اتصال. الشيء الوحيد الذي يحتاج مفتاحاً هو محادثة الـ LLM نفسها، ويقول التطبيق ذلك بوضوح.
- **السرعة (لماذا Flash؟):** Flash سُمّي كذلك لأنه سريع في تنفيذ المهام — تبديل تلقائي بين النماذج المجانية عند انتهاء الكوتة + وضع دون اتصال فوري بدون انتظار خادم.

**الخلاصة:** رابط Vercel يبقى شغالاً حتى لو توقف Muse تماماً. لا يوجد توكن Muse في Flash أبداً.

## التشغيل محلياً

```bash
cd flash-agent
python3 -m http.server 8000
# ثم افتح http://localhost:8000
```

أو:

```bash
npx serve .
```

## الرفع إلى GitHub

المستودع المقترح على حساب **Mohmoud204**: `flash-agent`.

```bash
cd flash-agent
git init
git add .
git commit -m "Flash v1"
gh repo create flash-agent --public --source=. --remote=origin
git push -u origin main
```

إذا لم يكن `gh` مسجلاً دخوله، أنشئ المستودع يدوياً من https://github.com/new باسم `flash-agent` ثم:

```bash
git remote add origin https://github.com/Mohmoud204/flash-agent.git
git branch -M main
git push -u origin main
```

## النشر على Vercel

1. افتح https://vercel.com/new
2. اختر **Import** لمستودع `Mohmoud204/flash-agent`.
3. لا أمر بناء (No build command) ولا مجلد إخراج خاص — الملف `vercel.json` يخدم `index.html` كصفحة ثابتة.
4. **لا متغيرات بيئة مطلوبة** — مفتاح الـ API يُدخل داخل التطبيق نفسه في قسم الإعدادات ويُحفظ في متصفح المستخدم فقط.
5. اضغط Deploy.

## الحدود الصادقة

- لا يوجد خادم: كل البيانات في `localStorage` على جهاز المستخدم.
- لا عرض فيديو/صوت نهائي داخل المتصفح — خطط إنتاج + صور مشاهد فقط.
- لا وصول للطرفية (terminal/shell) من صفحة ثابتة.
- لا بث حي من X/Twitter — البحث الحي من DuckDuckGo وويكيبيديا فقط.
- لا رفع مباشر إلى GitHub من المتصفح — الرفع بأوامر git.
- لا اتصال OAuth حي بـ YouTube/Google — التعليمات والروابط موجودة، والرفع الفعلي من YouTube Studio.
- المفتاح لا يغادر جهاز المستخدم إلا إلى مزود النموذج الذي اختاره عند إرسال رسالة.

---

# ⚡ Flash — A Universal AI Agent

**Flash** is one AI agent for everything: multi-chat, live web search, image generation, full video plans, a code workspace, an agent plan that executes goals step by step, Excel sheets, memory, and tasks — all in a single `index.html` file that runs in the browser with no backend.

> **Name:** Flash (not Omni Agent). Suggested repo: **flash-agent**.

## Features

- **Multi-chat:** create/switch/delete conversations, stored in `localStorage`.
- **Memory:** notes stored locally; when you send a message the app shows which memories were recalled (keyword match) and includes them in the context.
- **Composer modes:** chat / web search / image design / video plan / agent plan.
- **LLM settings:** Base URL + API key + model, stored in the browser only. Presets: local OmniRoute `http://localhost:20128/v1`, OpenRouter `https://openrouter.ai/api/v1`, OM Router `https://api.omrouter.com/v1`. With no key the app runs in honest **Offline Demo** mode and says so — it never pretends a local answer came from a model.
- **Model switcher:** pick a combo such as `auto`, `auto/free-coding` or `auto/pro-coding`; the app shows the current model and a fallback note. The free path is local OmniRoute.
- **Live web search (Grok-like):** real results from the DuckDuckGo Instant Answer API with a Wikipedia fallback, with links, fetch time and a "fresh" note. Not a live X/Twitter feed.
- **Image design:** real images via Pollinations (no key needed), shown in chat and in the gallery.
- **Video plan:** from one topic, a complete 12-scene production plan (hook + scenes with visuals and voiceover text + thumbnail idea + title + description + hashtags). This is a **plan + scene images, not a finished video file**.
- **Code workspace (Claude Code-like):** create/edit/delete text/code files stored in `localStorage`, a simple editor with language select, a Run/Preview button for HTML files (opens a Blob-URL preview in a new tab), and a task log.
- **Agent plan (Hermes-like):** give a goal and Flash splits it into numbered steps, executes them one by one in the task list, and writes a result for each step — using the connected LLM if a key is set, otherwise the offline planner.
- **Excel:** upload CSV/XLSX (SheetJS via CDN), render as a table, edit any cell, export CSV. If SheetJS fails to load, CSV upload/export still work.
- **Integrations:** cards for YouTube, Excel/Sheets, GitHub, Vercel and OpenRouter/OmniRoute with connected/not-connected status, setup instructions and links.
- **Tasks & automation:** create a task (title + notes + time), mark it done, and a "Run now" button writes a result note.
- **Arabic/English toggle** switching RTL/LTR and the main labels.

## v2 — like Claude Code + Grok + Hermes + Muse

1. **Code workspace like Claude Code** — files + editor + HTML preview + task log.
2. **Agent plan like Hermes** — goal → numbered steps → step-by-step execution → result per step.
3. **Live search like Grok** — fresh results with fetch time, links and a "fresh" note.
4. **Model switcher like OmniRoute/Claude Code** — combos (`auto` / `auto/free-coding` / `auto/pro-coding`) + fallback note + free local OmniRoute path.
5. **New name: Flash** everywhere in the app.

**Honest v2 limits:** no real terminal/shell access from a static Vercel page; no live X/Twitter feed; no rendered video/audio — plans + images only.

## v3 — Claude Code UI + free providers

1. **Claude Code in Cursor style UI:** dark theme (#0f0f0f), a sidebar with chats, files and section navigation, a centered chat column with a welcome hero ("You've come to the absolutely right place!") and 6 suggestion chips, and a sticky bottom composer with a + button, mode chips, model/combo picker and an orange (#D97757) send button. The sidebar collapses with the ☰ button, and on mobile it hides behind the menu button.
2. **Ask before edits:** a toggle in the composer, ON by default and saved in `localStorage`. When on, Flash asks for confirmation before any file creation or overwrite — from the code workspace buttons or from agent-plan steps. It applies only to local files in your browser.
3. **Free-provider catalog (one-click presets):** local OmniRoute (combos defined in your own OmniRoute config), free OpenRouter (`openrouter/free` + a `:free` model list; fresh-account limits 20 requests/min, 50/day), free Gemini (`gemini-2.5-flash` and `gemini-2.0-flash` via `generativelanguage.googleapis.com/v1beta/openai` — the app strips the trailing slash before `/chat/completions`), keyless Pollinations text (`openai-fast` via `text.pollinations.ai/v1` — one request at a time per IP with ~45s between requests, and the provider may train on prompts), and a custom-provider form (Base URL + Model + Key) for any OpenAI-compatible provider such as Groq and Hugging Face Inference. The "Test connection" button works with whichever preset is active.
4. **Honest v3 limits:** no keyless in-browser video/audio generation — Pollinations video/audio need a free key from enter.pollinations.ai.

## Chrome extension — Flash controls the browser

A static Vercel page **cannot** control the browser (open YouTube, click buttons, fill fields). The real way is the Chrome extension in the `extension/` folder — it runs in your own Chrome, on tabs open in front of you, one approved action at a time.

**Install:**
1. Open `chrome://extensions`
2. Turn ON "Developer mode" (top right)
3. Click "Load unpacked" and select the `extension/` folder
4. Click the Flash icon in the toolbar to open the side panel

**What it can do:** chat with any free provider (same settings as the web app), navigate to a URL, click an element by its visible text, type into a field, scroll, and read the page title/text — every action runs only when you click its button, with an "Ask before edits" toggle for extra confirmation. It has an "Open YouTube Studio upload" button — picking the video file opens the OS file picker for YOU to choose the file; afterwards Flash can click through the following upload steps, one approved click at a time.

**What it cannot do:** it does not work without Chrome open, it does not control any cloud browser, it cannot silently pick local files, and it never clicks or types without you pressing the button yourself.

**Permissions (minimal):** `sidePanel` (the side panel UI), `tabs` (find the active tab), `scripting` (inject the content script into the active tab when needed), `storage` (save settings locally), `host_permissions` for http/https pages (so the content script can run on pages you visit).

## Browser Control panel — Auto / Manual switch

The "🌐 Browser Control" button at the top of the page opens a slide-in side panel (the same pattern as Muse's browser panel) with a "Control mode" switch between **Auto control** and **Manual control**, saved in `localStorage` under `flash_controlMode` (default: manual). In Manual mode Flash asks (confirm dialog) before executing each agent-plan step and before writing any file — even if the "Ask before edits" checkbox is off — and that checkbox stays in sync with the mode (manual → on, auto → off, and flipping it by hand switches the mode). In Auto mode steps and file writes run through without asking. The panel itself states plainly that the static page cannot click inside your browser, and that real browser control needs the Chrome extension, with a link to the `extension/` folder and the three install steps.

In the extension, the same switch sits at the top of the Browser Control panel, saved in `chrome.storage.local` under `flash_controlMode` (default: manual). Manual: every action runs immediately when you click its button (with the extra confirmation if enabled). Auto: the buttons add actions to a visible queue, "▶ Run all" executes them in order with a short delay between them, and "⏹ Stop" halts execution.

## Flash is independent of Muse ⚡

**Flash works fully independently of Muse.** If the Muse tokens here run out or Muse stops, Flash does NOT stop — the Vercel deployment never uses a Muse token and never talks to Muse at all.

- **How it works:** Flash on Vercel is a static page that calls the model provider **you** chose in the app's Settings (Base URL + API Key + Model). The key is stored in your browser only.
- **How do I add a free key?** Pick one free (no-card) option:
  1. **OpenRouter (free models):** create a free account at https://openrouter.ai, create a key from the Keys page, and paste it in Flash with Base URL `https://openrouter.ai/api/v1`, choosing a free model (look for `:free` in the model list).
  2. **Google Gemini (free API key):** create a free key at https://aistudio.google.com/apikey — use it with any OpenAI-compatible interface that supports Gemini, or via OmniRoute.
  3. **Local OmniRoute (fully free):** install OmniRoute on your machine (`npm install -g omniroute`, then `omniroute`) — it opens on `http://localhost:20128/v1`; add free providers there and pick a combo like `auto/free-coding`. When one model's quota ends it automatically switches to the next.
- **No key at all?** Flash is still useful: agent plan, video plan, images, web search, Excel, tasks, files, memory and chats all work offline. The only thing that needs a key is the LLM chat itself, and the app says so plainly.
- **Speed (why "Flash"?):** Flash is named for fast task execution — automatic switching between free models when a quota ends + instant offline mode with no server to wait for.

**Bottom line:** the Vercel link keeps working even if Muse stops completely. There is never a Muse token inside Flash.

## Run locally

```bash
cd flash-agent
python3 -m http.server 8000
# then open http://localhost:8000
```

or:

```bash
npx serve .
```

## Push to GitHub

Suggested repo on the **Mohmoud204** account: `flash-agent`.

```bash
cd flash-agent
git init
git add .
git commit -m "Flash v1"
gh repo create flash-agent --public --source=. --remote=origin
git push -u origin main
```

If `gh` is not logged in, create the repo manually at https://github.com/new named `flash-agent`, then:

```bash
git remote add origin https://github.com/Mohmoud204/flash-agent.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

1. Open https://vercel.com/new
2. **Import** the `Mohmoud204/flash-agent` repo.
3. No build command and no special output directory — `vercel.json` serves `index.html` as a static page.
4. **No environment variables needed** — the API key is entered inside the app (Settings) and stored in the user's browser only.
5. Click Deploy.

## Honest limits

- No server: all data lives in the user's browser `localStorage`.
- No final video/audio rendering in the browser — production plans + scene images only.
- No terminal/shell access from a static page.
- No live X/Twitter feed — live search is DuckDuckGo + Wikipedia only.
- No direct upload to GitHub from the browser — push with git commands.
- No live YouTube/Google OAuth — instructions and links are included; actual upload happens in YouTube Studio.
- The API key never leaves the user's device except to the model provider they chose when sending a message.
