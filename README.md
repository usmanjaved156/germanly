# Germanly — Hyper-Realistic Visual Memory Palace (`der · die · das`)

**Live Demo:** [https://usmanjaved156.github.io/germanly/](https://usmanjaved156.github.io/germanly/)

A zero-dependency, full-screen interactive web application for mastering German nouns and grammatical genders (**der / die / das**) using the **Visual Memory Palace (Loci Method)**, **Interactive Story Mode**, and **Spatial Grammar Lab**.

## Features
- **22 Hyper-Realistic Real-World Rooms (502 Pixel-Verified Objects):**
  - **DER Palace (Blue — 9 Rooms, 217 Objects):** Living & Balcony, Kitchen & Study, Gourmet Deli, Alpine Park, Wildlife Park, Boutique & Spa, Train Station, Tech Office, Family Lounge.
  - **DIE Palace (Rose — 7 Rooms, 153 Objects):** Sunlit Café, Lounge & Boutique, City Boulevard, Bath & Laundry, Nature Reserve, Bakery & Market, Academy Hall.
  - **DAS Palace (Emerald — 6 Rooms, 132 Objects):** Studio & Bedroom, Kitchen & Countryside, Waterfront Plaza, Study & Workshop, Wildlife Valley, Bistro Buffet.
- **Photorealistic Spotlight Click-to-Focus:** Clicking any real object keeps only that object in vivid color & sharp focus while the rest of the room smoothly blurs and desaturates.
- **Phase 2 — Interactive Story Mode:** Every room has an engaging German mini-story with full-story read-aloud, single-word click translation popovers (English + Roman Urdu + Spotlight jump), and full-sentence translation + inline temporary voice recording.
- **Phase 3 — Spatial Grammar & Cases Lab:** Interactive 3-tab grammar studio built directly on every room's real objects:
  1. **Prepositions & Cases (`Wo?` Dativ):** `auf / unter / neben / an / in / über / vor` + position verbs (`steht / liegt / hängt / sitzt`) with color-coded case shifts (`der → dem`, `die → der`, `das → dem`), audio, inline temporary recording, and Spotlight jump.
  2. **Adjectives & Opposites:** High-frequency A1/A2 opposite pairs (`groß ↔ klein`, `warm ↔ kalt`, `weich ↔ hart`, etc.) with natural German declensions.
  3. **Interactive Fill-in-the-Blank Grammar Drill:** Live Dativ case shifts, position verbs, and adjective endings with instant rule explanations and saved XP tracking.
- **Weighted Spaced Repetition (SRS) Quiz:** Supports both **This Room** and **All Rooms (Daily Review)** across all 22 rooms, prioritizing unmastered/missed words (~85%) and auto-mastering words answered correctly twice.
- **Temporary Pronunciation Recording:** Inline red Record/Stop & Play icons on every word and example sentence (100% browser RAM only — auto-deleted on navigation).
- **Print / Save A3 & A4 PDF Poster + High-Res PNG Export:** Export any room with or without German labels and an optional vocabulary legend.
- **Zero Dependencies:** Pure HTML, CSS, and modular Vanilla JavaScript — runs instantly via `index.html` or any static host (including GitHub Pages).

## Quick Start
Open `index.html` directly in your browser, or serve locally:
```bash
npx serve .
```
