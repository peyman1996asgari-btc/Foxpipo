# FILE_CHANGES v0.17.3.3 (نسبت به 0.17.3.2)
**جدید**
- `js/ui/footer.js` — ساخت فوتر، خواندن زندهٔ `content/footer.txt`، پاک‌سازی آدرس‌ها
- `css/footer.css` — استایل فوتر
- `config/footer.config.js` — پیش‌فرض لینک‌های فوتر + روشن/خاموش
- `content/footer.txt` — لینک‌های شبکه‌های اجتماعی (ویرایش بدون کد)
- `docs/FOOTER.md`، `docs/FOXPIPO_v0_17_3_3_Documentation.pdf`

**بازنویسی**
- `js/ui/articles.js` — انتخاب شاخص با تاریخ، فیلتر پیش‌نویس، آرشیو متحرک، رفتار لمس
- `css/articles.css` (بخش آرشیو + آراستن کارت شاخص)
- مستندات: `README.md`، `CHANGELOG.md`، `docs/CONTENT.md`، `docs/DEPLOYMENT_GUIDE.md`، `docs/DESIGN_SPEC.md`، `docs/PROJECT_ANALYSIS.md`، `docs/FINAL_PROMPT.md`، `docs/TEST_REPORT.md`، `docs/FILE_CHANGES.md`؛ `docs/ARCHITECTURE.md` (بخش 0.17.3.3 افزوده)

**ویرایش کوچک**
- `js/ui/content-loader.js` — `?v=` برای عکس، کلید `status`
- `tools/build-content.py` — کلید `status` در `content.js`
- `index.html` — لینک `footer.css`، اسکریپت‌های `footer.config.js` و `footer.js`، `<title>` و `description`
- `js/core/boot.js` — فراخوانی فوتر (رندر اولیه + `FP.footer.load()` بعد از اسپلش)
- `js/ui/look.js` — رندر دوبارهٔ فوتر هنگام تغییر زبان
- `js/i18n/lang.fa/en/ar.js` — کلیدهای `ft_tag ft_pages ft_follow ft_risk ft_rights` و `about_text`
- `manifest.webmanifest` — توضیح برنامه
- `tools/e2e.py` — ۳۰ تست تازه + ۲ تست هماهنگ‌شده
- نسخه: `config/app.config.js`، `sw.js` (نام کش)، `android/package.json`
- بازتولید: `dist/FOXPIPO.single.html`، `MANIFEST.json`، `tools/e2e-report.json`

دست‌نخورده: لوگو و روباه، هدر، منوی اصلی، Trading Lab و فرمول‌ها، ژورنال، موتور سشن، نوار قیمت XAU/BTC، ذرات، اسپلش، workflowها، آیکن‌ها.
