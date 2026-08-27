# Facebook Group Auto-Scraper & Comment Extractor

A robust Node.js automation script built with **Playwright** that monitors a specific Facebook group (via mobile view), filters posts by custom timeframes and keywords, navigates into matching posts, and extracts user comments cleanly.

## 🚀 Features

- **Mobile View Simulation:** Emulates an iPhone environment using Playwright persistent contexts to ensure stable DOM structures.
- **Smart Time Filtering:** Automatically parses relative timestamps (`m` for minutes, `h` for hours) to target fresh content (e.g., posts within the last hour).
- **Keyword Matching:** Easily filter posts by specific terms or phrases.
- **Deep-Dive Comment Extraction:** Automatically clicks into matched posts, scrapes raw div elements, applies heuristic filters to eliminate UI noise (buttons, metadata, system text), and outputs unique comments.
- **Persistent Session:** Keeps your login session intact across runs using a local browser profile directory (`./pw_profile_mobile`).

---

## 🛠️ Prerequisites

Make sure you have the following installed on your system:
- **Node.js** (v16+ recommended)
- **npm** (Node Package Manager)

---

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/SaraOsdi/Facebook-Scraping-POC.git](https://github.com/SaraOsdi/Facebook-Scraping-POC.git)
   cd Facebook-Scraping-POC