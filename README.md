# ⚡ DevPortal — Software Engineering Learning Portal

> **By Krishna** · Complete interview prep & engineering knowledge base

🔗 **Live:** [kk1528.github.io/LLD](https://kk1528.github.io/LLD/)

---

## 📚 What's inside?

| Module | Topics | Coverage |
|--------|--------|----------|
| 🏗️ **LLD** | SOLID, DRY, KISS, YAGNI, Coupling, Composition, DI, Clean Code | 13 topics |
| 🎨 **Design Patterns** | All GoF patterns — Singleton, Factory, Builder, Observer, Strategy, Command… | 13 patterns |
| 🌐 **HLD** | Scalability, Load Balancing, Caching, Kafka, Microservices, CAP, Sharding + Case Studies | 11 topics |
| 🧬 **OOPs** | Encapsulation, Abstraction, Inheritance, Polymorphism, JVM, Access Modifiers | 8 topics |
| ⚛️ **React** | Hooks, Context API, Performance, Router v6, Redux, Interview Q&A | 8 topics |
| 🟩 **Node.js** | Event Loop, Async, Streams, Express, JWT Auth, Scaling, Interview Q&A | 8 topics |

**61 total topics** with progress tracking saved to localStorage.

---

## 🚀 Features

- **📊 Progress Tracking** — Mark topics done, see % completion per section and overall
- **🔍 Search** — Cmd+K search across all 50+ topics instantly
- **🌙 Dark mode** — Developer-friendly dark design system
- **📱 Mobile responsive** — Sidebar drawer, touch-friendly
- **📋 Code blocks** — Copy button, syntax highlighting
- **🎯 Interview cards** — Key interview points per topic
- **📄 Resume download** — PDF linked from navbar
- **🍞 Breadcrumb navigation** — Never lost in the portal

---

## 🗂 Structure

```
LLD/
├── index.html          # Portfolio landing page
├── lld.html            # Low Level Design
├── hld.html            # High Level Design + Case Studies
├── patterns.html       # Design Patterns (GoF)
├── oops.html           # OOPs Mastery
├── react.html          # ReactJS Quick Revision
├── nodejs.html         # Node.js Quick Revision
├── assets/
│   ├── css/
│   │   └── portal.css  # Shared design system
│   ├── js/
│   │   └── portal.js   # Progress tracking, search, navigation
│   └── resume.pdf      # Your resume (add your own)
└── README.md
```

---

## 🏃 Run Locally

No build step needed — pure HTML/CSS/JS.

```bash
# Clone
git clone https://github.com/KK1528/LLD.git
cd LLD

# Open in browser (any of these)
open index.html                          # macOS
python3 -m http.server 8080              # Python server
npx serve .                              # Node server
```

Or use the **Live Server** extension in VS Code.

---

## 🚢 Deploy to GitHub Pages

```bash
git add .
git commit -m "feat: update portal content"
git push origin main
```

GitHub Pages automatically deploys from the `main` branch root. Your site updates at `https://kk1528.github.io/LLD/` within ~1 minute.

---

## 📄 Add Your Resume

Replace `assets/resume.pdf` with your actual resume PDF:

```bash
cp /path/to/your-resume.pdf assets/resume.pdf
git add assets/resume.pdf
git commit -m "chore: update resume"
git push
```

---

## 🛠 Tech Stack

- **Vanilla HTML5/CSS3/JavaScript** — No framework, no build step
- **Google Fonts** — Sora (sans) + Space Mono (mono)
- **localStorage** — Progress persistence (no backend needed)
- **GitHub Pages** — Free static hosting

---

## ✍️ Contributing / Personal Use

This is a personal learning portal. Feel free to fork it and adapt it for your own learning journey.

---

*Built with ⚡ by Krishna · Last updated May 2025*
