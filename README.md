# 🦚 संस्कृत धमाका · Sanskrit Dhamaka

शब्दरूप-धातुरूप अभ्यास का रंगीन मोबाइल गेम (कक्षा 6–10) · A colourful mobile game for practising Sanskrit noun and verb tables (classes 6–10).
सारा डेटा शिक्षक की PDF तालिकाओं से लिया गया है · All data comes from the teacher's PDF tables.

## ✨ Features / विशेषताएँ
| | |
|---|---|
| 🎮 8 games | सुर-टाइल्स (piano tiles) · बबल-पॉप · फटाफट · जोड़ी-मिलाओ · लिङ्ग-छाँटो · विभक्ति-ब्लास्ट · 📅 आज की चुनौती · 📒 गलतियों की कॉपी |
| 🎓 Class mode | कक्षा 6 / 7 / 8 / 9-10 / सभी: शब्द और धातु कक्षा के पाठ्यक्रम (पोस्टर) के अनुसार फ़िल्टर होते हैं |
| ✏️ Pen name + avatar | असली नाम की जगह उपनाम और अवतार (फ़ोन नंबर/लिंक अपने-आप हटते हैं) |
| 🏆 Real-time leaderboard | कक्षा-वार, खेल-वार, कुल और रोज़ाना (Firebase) |
| 💬 In-game chat | हर स्क्रीन पर 💬 बटन; डिफ़ॉल्ट में केवल तैयार संदेश, शिक्षक चाहे तो खुला टाइपिंग चालू कर सकता है |
| 📅 Daily challenge | पूरी कक्षा को एक ही 10 सवाल (तारीख + कक्षा से तय), दिन में एक बार स्कोर दर्ज |
| 📒 Mistake notebook | गलत जवाब अपने-आप सेव, फिर उन्हीं का अभ्यास |
| 🔥 Streak & badges | रोज़ खेलने पर स्ट्रीक, अंक पर बैज |
| 📖 Review after every game | खेल के बाद "गलतियाँ देखो" → हर गलती के लिए पूरी तालिका (सही खाना पीले रंग में) → "अब खुद बताओ" से दोबारा प्रयास |
| 📖 Master textbook | खोज, कक्षा/स्रोत/लिङ्ग फ़िल्टर, ⬅️➡️ और ड्रॉप-डाउन से तालिका चुनना, लकार-टैब, अक्षर छोटे/बड़े, हाई-कंट्रास्ट, कीबोर्ड/स्क्रीन-रीडर समर्थन, किसी रूप पर टैप करें तो उच्चारण |
| 🌐 हिन्दी + English | ऊपर 🌐 बटन से हि+EN / हिन्दी / English |

## 🚀 Run locally
Open `index.html` through any static server, e.g. `python3 -m http.server` and visit http://localhost:8000.
Without Firebase it runs in **offline mode** (scores/chat only on that device).

## 🌍 Deploy on GitHub Pages
1. New repo → upload all these files → branch `main`.
2. Settings → Pages → Source: **GitHub Actions** (the workflow in `.github/workflows/pages.yml` deploys it).
3. Link: `https://<username>.github.io/<repo>/`

## ⚡ Real-time leaderboard + chat (Firebase, free Spark plan)
1. https://console.firebase.google.com → Add project.
2. Build → **Realtime Database** → Create database.
3. Build → **Authentication** → Sign-in method → enable **Anonymous**; Settings → Authorized domains → add `<username>.github.io`.
4. Realtime Database → **Rules** → paste `firebase/database.rules.json` → Publish.
5. Project settings → Your apps → Web app → copy the config into `js/firebase-config.js`.
6. Commit. The leaderboard shows **● LIVE** when connected.

**Teacher controls (Firebase console → Realtime Database → Data):**
- `settings/freeChat = true` → students may type messages (max 100 chars, links/phone numbers are stripped). Absent or `false` → only the 8 preset phrases.
- Delete any message under `chat/<class>/…` or any score under `lb/<class>/<game>/<uid>` to moderate.
- Safety notes: students are anonymous (pen names only); the quick-chat default is deliberate for minors. Scores are sent by the browser, so a determined student can forge them. Treat it as a classroom game, not an exam.

## 📚 Data coverage
129 noun-form tables and 26 verb sets (7 tenses/moods each) from your PDFs: प्रारम्भिक (राम, सीता, वन, कवि, नदी, पितृ, भानु, भवत्, तत्, एतत्, किम्, अस्मद्, युष्मद्, संख्यावाचक 1–10, 20, 30, 100, 1000), स्वरान्त (all), व्यञ्जनान्त (all incl. अप्), सर्वनाम (सर्व, पूर्व, द्वितय, द्वितीय, कतर, अन्यतम, यत्, इदम्, अदस्, भवत्, तादृश्, उभ, कति), plus the कारक-चिह्न chart.
Files: `data/shabda.json`, `data/dhatu.json`, `data/errata.json`, `data/karaka.json`. After editing run `python3 scripts/make-data-js.py`.

### Class mapping (from the class poster)
- कक्षा 6: all प्रारम्भिक tables + beginner verbs (पठ्, अस्, कृ, दा, ज्ञा, शक्, पूज्, क्रुध्, स्वप्, याच्, रुच्).
- कक्षा 7: + मरुत्, राजन्, मति, धेनु, वधू, मातृ, स्वसृ, वारि, जगत्, मधु, यत्, इदम् · कक्षा 8: + आत्मन्, शशिन्, धातृ, पयस्.
- कक्षा 9-10 / सभी: everything, including the second verb set.
Edit `C7` / `C8` in `js/app.js` to change this.

### ⚠️ Poster words not present in the supplied PDFs (not in the game yet)
Nouns: देव, कृष्ण, रमा, नेत्र, अक्षि, सत्, प्रेयस्, सरित्, सती, प्रेयसी, योषित्, चक्षुस्, मनस्, अन्यत्, कियत्, कीदृश्.
Verbs: वद्, भू, क्रीड्, दृश्, श्रु, पा, प्राप्, इण्, या, सेव्, लभ्, वृथ्, नी, ग्रह्, कभ्.
The शतधातु-संग्रह PDF text is garbled when extracted, so it is not imported. Send it as CSV and add it to `data/dhatu.json`.

### ✅ Corrections made to the PDF data
See `data/errata.json` (also shown inside the app → 📖 पाठ → bottom). Not changed: हन्सि (sources differ: हन्सि / हंसि).

## 🗂 Structure
`index.html` · `css/style.css` · `js/app.js` (games) · `js/net.js` (Firebase) · `js/data.js` (generated) · `data/*.json` · `firebase/database.rules.json` · `.github/workflows/pages.yml`
