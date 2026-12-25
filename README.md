# مراجعة إنجليزي — إعدادي (El-Moasser)

موقع واحد فيه صفحة لكل كتاب، وكل الملفات في نفس الفولدر (مفيش فولدرات).

- `index.html` — صفحة البداية: بتختار منها الصف والكتاب.
- صفحات الكتب: `m1-final.html` · `m1-units.html` · `m1-exercises.html` · `m2-units.html` · `m2-exercises.html` · `m3-final.html` · `m3-exercises.html`
- `data-m1-final.js` … `data-m3-exercises.js` — أسئلة كل كتاب (كل صفحة بتحمّل ملفها).
- `app.js` · `styles.css` · `kids.css` · `theme.css` — الكود والتصميم المشترك.

## النشر على GitHub Pages

1. اعمل ريبو جديد على GitHub (Public).
2. افتح الفولدر، اضغط **Ctrl+A** لتحديد كل الملفات، واسحبهم على **Add file → Upload files**، وبعدين **Commit changes**.
3. **Settings → Pages**: Branch = `main`، Folder = `/ (root)`، **Save**.
4. اللينك: `https://<اسم-الحساب>.github.io/<اسم-الريبو>/`

## إضافة فيديو لامتحان

افتح `data-m1-final.js` (أو ملف الكتاب اللي عايزه) وفي أول الملف `"videos":{}`، حط رقم الامتحان واللينك:

```
"videos":{"3":"https://youtu.be/XXXXXXXXXXX"}
```

كده زرار «شوف الفيديو» هيظهر في الامتحان رقم 3 بس، في الكارت وجوه الامتحان وفي صفحة النتيجة.
