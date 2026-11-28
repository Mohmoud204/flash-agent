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
