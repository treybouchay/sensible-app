# Sensible App

A MyFitnessPal-style calorie tracker where you log food by **voice** or text. Say what you ate and Sensible App estimates calories and keeps a running daily total.

## Features

- **Voice input** — tap the mic and say things like *"two eggs and a banana for breakfast"*
- **Text fallback** — type food if voice isn't available
- **Calorie ring** — see consumed vs. your daily goal at a glance
- **Food log** — review everything you've eaten today with per-item breakdowns
- **Local storage** — your data stays in the browser (no account needed)

## Getting started

Requires Node.js 18.17+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in Chrome or Safari for best voice support.

## How it works

1. You speak (or type) what you ate.
2. The app parses your words into food items and quantities.
3. Calories are looked up from a built-in database of ~55 common foods.
4. Entries are saved to local storage and summed for the day.

## Example phrases

- "Two eggs and toast for breakfast"
- "Chicken and rice for lunch"
- "A protein shake and an apple"
- "Pizza slice and a beer for dinner"

## Tech stack

- Next.js 13 + React 18
- Web Speech API for voice recognition
- Tailwind CSS
