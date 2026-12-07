<img width="560" height="315" alt="wallet-demo" src="https://github.com/user-attachments/assets/95fac88c-9159-4ec0-8089-af6bcc3783f7" />
# Trace

**A calm, tactile way to feel your spending again.**
Trace is a companion app for a wooden e-ink payment wallet, built by team **CRUX: Radical Simplicity** for **Envision 2026**.

[Live prototype](https://pickle-poppy-70666641.figma.site/) · [Pitch deck](./docs/CRUX-pitch-deck.pdf)

![Trace overview](./docs/screenshots/hero.png)

## The problem

Spending is instant. Awareness is delayed. UPI and cashless payments make spending effortless, but understanding where your money went takes conscious effort, and most tools meant to help are complex, screen-heavy, and demanding of attention.

## The concept

Trace has two parts that work together:

- **The wallet (physical object: reminder and presence).** A wooden wallet with a large e-ink display that shows only what matters, such as your balance or spending progress, with what's shown controlled from the app. QR codes are scanned with the wallet and payments are confirmed on a physical keypad, which adds a little friction so spending becomes more intentional without losing convenience. Each case is carved from scrapped wood.
- **The app (control and understanding).** The companion app is the subject of this repo.

### From sketch to render

![Early sketch of the wallet](wallet-sketch.png)
<img width="560" height="315" alt="wallet-demo" src="https://github.com/user-attachments/assets/c9c7c098-011c-4203-8816-ff8baab904a7" />

## App features
- Week and month spending views you can switch between instantly
- Category breakdown of where your money goes
- QR-based send and request from the home screen
- AI insights that pick up location-based patterns, such as your top merchants and busiest areas
- "Day in Review": a daily summary with wins, patterns to watch, and habit suggestions
- Wallet settings: choose what the e-ink display shows, set spending limits, and manage the device

## Hardware concept

e-ink display · low-res camera for QR scanning · e-SIM connectivity · RFID protection · wireless charging and MagSafe compatibility · full app sync

*(The wallet is a design concept. This repo contains the app prototype only.)*

## Built with

React · TypeScript · Vite · React Router, generated and iterated in Figma Make.

## Run it locally

```bash
git clone https://github.com/farha215/Trace.git
cd trace
npm install
npm run dev
```

## Team

Bhakti Agrawal · Nitya Kaslay · Farha P.K · Nathan Chandy

**My role:** Designed and built the Trace web app end to end (screens, interactions, and the working prototype), and contributed to the ideation of the overall concept with the team.

## What we learned

[1 to 3 lines: the hardest design decision, what the judges said, or what you'd build next.]
