# Non-Profit IT Infrastructure & Security Demo

An interactive, multi-page static site that simulates a Systems Administrator's day-to-day tasks
for a small non-profit organization (like YES). It demonstrates user management, Microsoft 365/Azure
administration, backups & disaster recovery, firewall/network security, CMS/MySQL, and documentation.

## 🔧 Tech Stack
- Pure **HTML/CSS/JavaScript** (no backend required)
- Works on **GitHub Pages**
- Lightweight, bluff-safe mock UIs

## 📂 Pages
- `/index.html` — Overview
- `/user-management.html` — Mock AD user & group management
- `/cloud-collab.html` — Microsoft 365/Teams/SharePoint mock admin
- `/backup-recovery.html` — Backup scheduler & DR workflow simulator
- `/network-security.html` — Mock firewall (Cisco ASA-style) rule editor
- `/cms-db.html` — Mock WordPress editor & MySQL console
- `/docs.html` — Downloadable SOPs and documentation hub

## 🚀 Local Setup
Just open `index.html` in your browser. No build step needed.

## 🌐 Deploy to GitHub Pages
1. Create a new repository named `nonprofit-it-infra-guide`.
2. Push these files.
3. In repo settings → Pages → Deploy from `main` → `/ (root)` → Save.
4. Your site will be live at `https://<your-username>.github.io/nonprofit-it-infra-guide/`.

## 🧪 Demo Data
Data is stored in `assets/js/data.js` as in-memory arrays (users, groups, firewall rules, posts).
No persistence (page refresh resets).

## 📑 Licensing
MIT License.
