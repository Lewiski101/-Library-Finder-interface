# StudySpot — University Library Study-Space Finder

> **CSE 2312: Human–Computer Interaction (HCI) Group Project**  
> **Multimedia University of Kenya — Faculty of Computing and Information Technology**  
> Interactive High-Fidelity Prototype (`React + TypeScript + Vite + Tailwind CSS`)

**StudySpot** is a mobile-first, cross-platform digital interface that helps university students check real-time occupancy and noise levels across library floors, filter by power outlets or accessibility features, navigate an interactive 2D architectural floor plan, and book group study pods with dynamic conflict detection and 1-tap error recovery.

---

## Group Members

| # | Student Full Name | Admission Number |
| :-: | :--- | :--- |
| 1 | **Lewis Okoth** | `CIT-227-043/2024` |
| 2 | **Cheruiyot Emmanuel** | `CIT-227-048/2024` |
| 3 | **Emilio Cheruiyot** | `CIT-227-049/2024` |
| 4 | **Brian Sakwa** | `CIT-227-074/2024` |
| 5 | **Michael Ochieng'** | `CIT-227-033/2024` |
| 6 | **Moses Leleito** | `CIT-227-073/2024` |

---

## Table of Contents
1. [Group Members](#group-members)
2. [How StudySpot Works (Screen & Flow Walkthrough)](#how-studyspot-works-screen--flow-walkthrough)
3. [CSE 2312 HCI Marking Points & Principles Matrix](#cse-2312-hci-marking-points--principles-matrix)
   - [Gestalt Principles (Lectures 1 & 5)](#1-gestalt-principles-lectures-1--5)
   - [Nielsen's Usability Heuristics (Lecture 2)](#2-nielsens-usability-heuristics-lecture-2)
   - [Shneiderman's Eight Golden Rules (Lecture 2)](#3-shneidermans-eight-golden-rules-lecture-2)
   - [Wickens' Display Design & Cognitive Psychology (Lectures 1 & 6)](#4-wickens-display-design--cognitive-psychology-lectures-1--6)
   - [WCAG 2.2 POUR, Accessibility, Inclusive Design & Assistive Tech (Lectures 2 & 7)](#5-wcag-22-pour-accessibility-inclusive-design--assistive-tech-lectures-2--7)
   - [Information Architecture, Navigation & Cross-Platform Design (Lectures 2 & 5)](#6-information-architecture-navigation--cross-platform-design-lectures-2--5)
4. [5-Minute Presentation Demo & Usability Test Scenarios](#5-minute-presentation-demo--usability-test-scenarios)
5. [Tech Stack & Project Structure](#tech-stack--project-structure)
6. [Running Locally](#running-locally)

---

## How StudySpot Works (Screen & Flow Walkthrough)

### 1. Home & AJAX Live Campus Occupancy (`HomeView.tsx`, `LiveOccupancyCard.tsx`)
- **Direct Open Access (Zero Login Friction):** Opens straight to the Home screen so students can browse floors and availability immediately without an upfront sign-in wall. Student **Full Name** and **Admission Number** are requested *only* when finalizing a pod reservation.
- **AJAX-Style Isolated Live Occupancy Card:** `LiveOccupancyCard` asynchronously fetches updated occupancy metrics (`% Occupied`, `% Free` animated SVG donut ring, seats free, open pods, outlets free, relative timestamp) every 7 seconds—or immediately via the **Sync** button—without refreshing or jumping the rest of the page. Includes a **Live / Paused** toggle for user control.
- **Search & Quick Filter Chips:** Supports live keyword filtering (`Search floors, pods, or quiet zones...`), quick toggle chips (`All Spaces`, `Silent <35 dB`, `Power Outlets`, `Group Pods`, `Accessible`), and **Enter / Search** submission that smoothly slides the **Matching Study Spots** panel into view. Clicking **`Reset all`** clears both the search query and active filters.
- **Rich Home Content & Proper Footer:** Displays **Ready Right Now** quick-book spots, **Library Floors (`F1–F4`)**, **StudySpot Smart Tip**, **Library Facilities** strip (Hours, Wi-Fi, Power Desks, Silent Zones), and a structured **Footer** (`HomeFooter.tsx`) with quick links and Main Library Help Desk details.

### 2. Progressive Disclosure Filter Sheet (`FilterSheet.tsx`)
- Opens from the search bar sliders button without cluttering the Home screen.
- Groups filters cleanly into **Noise Level** (`Silent <35 dB`, `Moderate 35–55 dB`, `Collab 55+ dB`), **Power & Amenities** (`Power Outlet at Desk`, `USB-C Fast Charge`, `Whiteboard`, `Wheelchair Accessible Desk`), **Space Type** (`Any`, `Solo Desk`, `Group Pod`), and **Max Occupancy** range slider (`25%–100%`).
- Live button counter (`Show X Matching Spaces`) updates before applying, with a working **`Reset all`** button.

### 3. Interactive Visual Floor Plan (`FloorMapView.tsx`)
- **Breadcrumb & Floor Switcher:** `Main Library › Floor 3` breadcrumb paired with an `F1 | F2 | F3 | F4` segmented tab bar.
- **2D Architectural Floor Map:** Interactive top-down map for every floor (`Window Carrels W1–W4`, `North Quiet Desks D1–D8`, `Accessible Study Bay`, `Lift & Stairs`, and clickable `Group Pods 3A–3D`) with working `+`, `-`, and `Recenter` zoom controls.
- **Selected Space Preview Card:** Tapping any zone highlights it with a bold ring and updates the preview card with capacity, decibel level, outlets, whiteboard availability, and a direct **`Book`** CTA (or **`Reserve Next Slot`** if occupied).

### 4. Two-Step Group Pod Booking & Real Dynamic Conflict Recovery (`PodBookingView.tsx`)
- **Step 1 (`1. Time & Details`) → Step 2 (`2. Confirm`):** Persistent pod summary card keeps room specs visible so students never rely on short-term memory.
- **Real Dynamic Conflict Detection:** Time slots (`12:30 PM`, `2:00 PM`, `3:30 PM`, `5:00 PM`) check the user's actual confirmed reservation (`activeBooking`) rather than hardcoding false warnings:
  - When holding an active `3:30 PM` booking (`Group Pod 3B`), `2:00 PM` is **Available** and `3:30 PM` is dynamically flagged as a **Conflict** with a plain-language inline recovery card and 1-tap **`Switch to 2:00 PM`** button.
  - Clicking **`Modify Time`** on an active booking marks its own slot as **`Current Slot`** instead of a conflict.
  - When no active booking exists, all open slots are **Available** with zero conflicts.
- **Student Verification at Booking Time:** Validates **Full Name** and **Admission Number** (e.g., `CIT-223-045/2024`) with accessible inline error messages (`aria-invalid` + `aria-describedby`) while preserving chosen slot and **Group Size** (`2–6` capacity guardrails).

### 5. My Bookings, QR Check-In Pass & 1-Tap Undo (`BookingsView.tsx`)
- **Confirmed Reservation Card:** Displays a solid emerald confirmation strip (`Booking Confirmed • Check in within 15 mins`), scannable SVG QR code, Booking ID (`SS-304B`), Student Name & Admission Number, and single-row actions (`Map` / `View on Map`, `Modify Time`, `Cancel`).
- **1-Tap Reversal (`Undo` Snackbar):** Cancelling or updating a booking displays a dark floating **`Undo`** toast so accidental taps are effortlessly reversed.
- **Past Bookings Accordion:** Collapsible history (`Pod 2A • Dec 10`, `Solo Carrel 3F • Dec 8`) with a **`Book Again`** shortcut.

### 6. Predictive Occupancy Insights (`InsightsView.tsx`)
- **Best Quiet Window Recommendation:** Proactive suggestion (`4:00 PM – 6:30 PM on Floor 3 — Est. 28% occupied, ~31 dB`) with a direct **`Reserve Pod →`** action.
- **Interactive Hourly Forecast Chart (`8A–10P`):** Click any hour bar to inspect projected occupancy % and decibel level.
- **Floor Comparison & Synced Accessibility Preferences:** Click any floor row to jump straight to its floor plan, and adjust live accessibility controls right on the page or via the global **`Aa`** drawer.

---

## CSE 2312 HCI Marking Points & Principles Matrix

### 1. Gestalt Principles (Lectures 1 & 5)
| Principle | How It Is Implemented in StudySpot |
|---|---|
| **Law of Common Region** | Frosted white cards (`.glass-card`) with crisp hairline borders enclose related metrics (e.g., `Live Campus Occupancy`, floor cards, pod booking form groups). |
| **Law of Proximity** | Each floor's title, dB rating, outlet count, free pods, and progress bar sit tightly grouped inside one card, visually separated from neighboring floors. |
| **Law of Similarity** | Consistent monochrome jet-black (`#111114`) styling is reserved strictly for interactive primary actions, buttons, and active navigation/filter pills, while solid emerald/amber/crimson badges always denote live status. |
| **Law of Figure–Ground** | Luminous ambient backdrop (`.ambient-purple-bg`) softly recedes behind elevated pure-white foreground cards (`#FFFFFF` / `rgba(255,255,255,0.9)`), and High Contrast mode switches to pure `#FFFFFF`/`#000000` separation. |
| **Law of Prägnanz (Simplicity)** | Clean 2D architectural floor-plan blocks replace cluttered CAD drawings; concise spec chips (`30 dB`, `6 outlets`, `Whiteboard`) present scannable data cleanly. |

### 2. Nielsen's Usability Heuristics (Lecture 2)
| Heuristic | Implementation in StudySpot |
|---|---|
| **1. Visibility of System Status** | Isolated AJAX `Live Campus Occupancy` card (`Updated just now`), live `Syncing…` spinner, `Step 1 → Step 2` indicator, and `active` nav pills. |
| **2. Match Between System & Real World** | Plain-language labels (`Silent <35 dB`, `Filling Fast`, `Booked`, `Current Slot`, `Switch to 2:00 PM`) and real-world 2D library wing layout (`Window Carrels`, `Lift`, `Stairs`). |
| **3. User Control & Freedom** | 1-tap **`Undo`** snackbar after `Cancel` or booking updates; **`Live / Paused`** toggle on auto-polling; **`Reset all`** on search/filters; **`Back to Edit`** in Step 2. |
| **4. Consistency & Standards** | Consistent 4-item navigation (`Home`, `Map`, `Insights`, `Bookings`), consistent `Aa` button placement on every screen, and uniform solid status pill semantics. |
| **5. Error Prevention** | `12:30 PM` booked slots are disabled with hatched styling; group size stepper enforces `min`/`max` pod capacity; dynamic conflict check prevents double-booking overlapping time slots. |
| **6. Recognition Rather Than Recall** | Persistent Pod Summary Card stays pinned in `PodBookingView`; filter chips show exact dB thresholds; map legend sits visibly above the floor plan. |
| **7. Aesthetic & Minimalist Design** | Monochrome black-and-white interactive surfaces over a soft ambient glow; secondary filters live in a clean progressive-disclosure `FilterSheet`. |
| **8. Help Users Recognize, Diagnose & Recover from Errors** | Inline red alert explains *why* a slot conflicts (`"3:30 PM overlaps with your confirmed Group Pod 3B booking (F3)."`) and provides a 1-tap **`Switch to 2:00 PM`** recovery button while preserving form inputs. |

### 3. Shneiderman's Eight Golden Rules (Lecture 2)
| Golden Rule | Implementation in StudySpot |
|---|---|
| **1. Strive for Consistency** | Uniform typography (`Plus Jakarta Sans` + `Inter`), monochrome black primary controls, consistent spacing, and identical card/pill patterns across Mobile, Tablet, and Web. |
| **2. Enable Frequent Users to Use Shortcuts** | Keyboard shortcuts: **`Alt + 1–4`** switch tabs, **`/`** focuses Home search, **`Esc`** closes modals/drawers; plus **`Quick Book`** & **`Book Again`** shortcuts. |
| **3. Offer Informative Feedback** | Immediate feedback on every action: live filter counts (`Show X Matching Spaces`), AJAX sync state, inline form validation, and confirmation toasts. |
| **4. Design Dialogs to Yield Closure** | `1. Time & Details` → `2. Confirm` culminates in an explicit **`Booking Confirmed`** green banner, scannable QR code, Booking ID, and Student/Admission receipt. |
| **5. Offer Simple Error Handling** | Plain-language form validation (`aria-describedby` linked hints) and 1-tap conflict recovery without losing entered name, admission number, or group size. |
| **6. Permit Easy Reversal of Actions** | Floating dark **`Undo`** bar restores cancelled or modified bookings instantly; `Reset all` resets all filters cleanly. |
| **7. Support Internal Locus of Control** | No forced login gate, pauseable live polling, manual `Sync`, choice of `Mobile` / `Tablet` / `Web Responsive` views, and user-controlled accessibility settings. |
| **8. Reduce Short-Term Memory Load** | Information chunking across cards, visible `Step 1 → Step 2` breadcrumbs, and persistent reservation summaries during booking. |

### 4. Wickens' Display Design & Cognitive Psychology (Lectures 1 & 6)
- **Redundancy Gain (Never Rely on Color Alone):** Every status pairs **color + icon + text label** (Checkmark = Quiet, Speaker = Moderate, Exclamation = Busy, Lock/Hatch = Occupied). Enabling **Color-Blind Safe Patterns** adds distinct **Dots** (Quiet), **45° Stripes** (Moderate), and **Cross-Hatch** (Busy/Occupied) textures across progress bars, forecast bars, and 2D floor zones.
- **Pictorial Realism:** Floor map zones visually mirror room positions (Window Carrels along the top window edge, Group Pods lined on the right wing, Lift & Stairs at bottom).
- **Predictive Aiding:** `Best Quiet Window Today` card and `Hourly Occupancy Forecast` (`8A–10P`) help students act proactively before afternoon peaks.
- **Progress Preservation:** Switching conflicting slots or navigating `Back to Edit` never wipes `Full Name`, `Admission Number`, or `Group Size`.

### 5. WCAG 2.2 POUR, Accessibility, Inclusive Design & Assistive Tech (Lectures 2 & 7)
- **Perceivable:**
  - Global **`Aa` Display & Accessibility Drawer** (`AccessibilityDrawer.tsx`) + synced settings in `InsightsView.tsx`:
    - **Text Size Scale:** `Normal (100%)`, `Large (114%)`, `XL (126%)` without clipping or horizontal overflow.
    - **High Contrast Mode (WCAG AAA):** Strips ambient gradients to pure `#FFFFFF`/`#000000`, `2px solid #111114` borders, and `3px` focus outlines.
    - **Color-Blind Safe Patterns:** Distinct geometric textures (dots, stripes, cross-hatch) + thicker `10px` occupancy bars (`.pattern-bar`).
    - Solid white-text status badges (`#047857`, `#B45309`, `#B91C1C`, `#3F3F46`) with strong contrast ratios.
- **Operable:**
  - **`Skip to main content`** link (`<a href="#main-content">`) for keyboard-only navigation.
  - Full keyboard operability (`Tab`, `Enter`, `Space`, `Esc`, `Alt+1–4`, `/`) and focus management on modal open.
  - **Reduced Motion & Pause Auto-Updates:** Disables CSS animations/transitions (`.reduced-motion`) and automatically pauses live AJAX polling (WCAG rule on time-sensitive updates).
- **Understandable:**
  - Clear breadcrumbs (`Main Library › Floor 3`), plain-language inline validation (`aria-invalid` + `aria-describedby`), and explicit transparent privacy notice (`"Anonymous occupancy sensors — zero personal tracking"`).
- **Robust & Assistive Technologies:**
  - **Voice Read-Aloud (Assistive TTS):** Integrated Web Speech API (`window.speechSynthesis`) toggle + **`Read Current Screen Aloud`** button for low-vision/screen-reader users.
  - **Screen-Reader Landmarks & Live Regions:** Semantic `<header>`, `<nav>`, `<main>`, `<footer>`, `role="dialog"`, `aria-modal="true"`, `aria-pressed`, `aria-current="page"`, and a polite `aria-live="polite"` status announcer.

### 6. Information Architecture, Navigation & Cross-Platform Design (Lectures 2 & 5)
- **Kyrnin's Navigation Rule (≤ 5 Top-Level Links):** Exactly **4 primary destinations** (`Home`, `Map`, `Insights`, `Bookings`).
- **Progressive Disclosure:** Search/filter details, notifications, and accessibility controls open cleanly on demand in drawers/sheets; past bookings use collapsible **accordions**.
- **True Multi-Platform Layout (`PresentationWrapper.tsx`):** Explicit `layoutMode`-driven responsive architecture:
  - **Mobile (`<700px` / Mobile Preview):** Strict 1-column stack + floating rounded-corner bottom dock (`BottomNav.tsx`).
  - **Tablet (`700px–1023px` / Tablet Preview):** Compact header + balanced 2-column grids + centered floating rounded-corner bottom dock.
  - **Desktop Web (`≥1024px`):** Multi-column grid + sticky frosted `TopNav.tsx` + optional collapsible **`HCI Demo Guide`** rubric panel.

---

## 5-Minute Presentation Demo & Usability Test Scenarios

Use the **HCI Demo Guide** button in the desktop preview toolbar during your presentation, or walk evaluators through these 4 scenarios:
1. **Scenario 1 — Search, Filter & Reset (`Home` + `FilterSheet`):** Type `"Pod"`, press `Enter` to slide results into view, open Filters to combine `Silent (<35 dB)` + `Power Outlet at Desk`, then test `Reset all`.
2. **Scenario 2 — Floor Plan & Dynamic Conflict Recovery (`Map` → `PodBookingView`):** Switch `F1–F4`, zoom in on Floor 3, select `Group Pod 3A`, test the real conflict on `3:30 PM` (caused by `Group Pod 3B`) with 1-tap **`Switch to 2:00 PM`**, enter Full Name + Admission Number, and complete Step 2 to generate the QR pass.
3. **Scenario 3 — Error Reversal & Closure (`Bookings`):** Inspect the confirmed QR pass (`Map` / `Modify Time` / `Cancel`), click **`Cancel`**, then click **`Undo`** in the dark snackbar to restore the reservation.
4. **Scenario 4 — Accessibility & Assistive Technologies (`Aa` & `Insights`):** Toggle `XL` Text Size, **High Contrast Mode (WCAG AAA)**, **Color-Blind Safe Patterns** (showing dots/stripes/hatch across Home, Map, and Insights), **Reduced Motion** (pausing AJAX updates), and **Read Current Screen Aloud**.

---

## Tech Stack & Project Structure

- **Framework:** React 19 + TypeScript 5.7
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom accessibility & pattern CSS tokens (`src/index.css`)
- **Icons:** `lucide-react`

```text
studyspot-hci/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx                       # Root state, keyboard shortcuts, ARIA live announcer, TTS
    ├── index.css                     # Monochrome + luminous purple tokens, WCAG & pattern modes
    ├── types/index.ts                # TypeScript domain models
    ├── data/libraryData.ts           # Floors F1–F4, 18 spaces, AJAX snapshots, dynamic slot conflicts
    └── components/
        ├── PresentationWrapper.tsx   # Web Responsive / Tablet / Mobile switcher & HCI Demo Guide
        ├── TopNav.tsx                # Desktop primary navigation bar
        ├── BottomNav.tsx             # Floating rounded-corner dock (Mobile & Tablet)
        ├── HomeView.tsx              # Home search, chips, floors, Smart Tip, facilities
        ├── LiveOccupancyCard.tsx     # Isolated AJAX-updating occupancy widget
        ├── HomeFooter.tsx            # Campus help desk & quick-links footer
        ├── FilterSheet.tsx           # Progressive-disclosure filter modal
        ├── FloorMapView.tsx          # Interactive 2D floor plans (F1–F4) with zoom & legend
        ├── PodBookingView.tsx        # 2-step pod booking, dynamic conflict recovery, student details
        ├── BookingsView.tsx          # Confirmed QR pass, Undo cancel, past bookings accordion
        ├── InsightsView.tsx          # Predictive quiet window, interactive chart, synced a11y controls
        ├── AccessibilityDrawer.tsx   # Global Aa drawer (Text Scale, AAA Contrast, Patterns, Motion, TTS)
        ├── NotificationsDrawer.tsx   # Campus alerts drawer
        └── StatusBadge.tsx           # Solid semantic badges & pattern-ready occupancy bars
```

---

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (TypeScript check + Vite bundle)
npm run build
```
