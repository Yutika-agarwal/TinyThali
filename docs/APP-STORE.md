# Taking Tiny Thali to the App Store and Google Play

You do the accounts, fees, 2FA and the final Submit tap. Everything else is prepared here.

## 0. Before you start
- [ ] Web app deployed and the privacy page public (see `docs/DEPLOY.md`). Apple needs that URL.
- [ ] Contact email filled in on the privacy and terms pages.
- [ ] Dietitian + lawyer reviews done (both stores look hard at kids' food content).
- [ ] Apple Developer Program ($99/yr) and Google Play Console ($25 once) accounts approved.

## 1. Build the native app
The `ios/` and `android/` projects and all app icons are already generated and committed.
GitHub builds both on every push to `mvp` (Actions tab): **Build Android app** produces an installable test APK
and an unsigned store bundle; **Check iOS project builds** compiles the iPhone app without signing.

To upload to the stores you still sign with your own accounts:
```
npm install
npm run cap:ios        # builds, syncs, opens Xcode
```
In Xcode: select your team, set the bundle id (`app.tinythali.mobile`, change if taken), Product → Archive → Distribute → App Store Connect → TestFlight first, test on a real phone, then submit for review.
Android: `npm run cap:android`, Build → Generate Signed Bundle (.aab), upload to Play Console → Internal testing first.

Known limit: the mic button uses the browser's speech recognition, which iOS's in-app web view does not provide, so the mic hides itself there. Typing and photo-free flow work fully. A native speech plugin can be added later.

## 2. App Store listing (copy ready)
- **Name:** Tiny Thali
- **Subtitle (30):** Sneak nutrition into meals
- **Promotional text:** Tell us what's in your kitchen. Get kid-safe recipes and one-tap boosts hidden right in the dish.
- **Description:**
  Tiny Thali helps parents add nutrition to the meals they already cook.
  Add your child's age and any allergies once. Then type, say, or pick what's in your kitchen and get recipes that are checked against your allergy list, diet and age.
  Tap a Tiny Boost to blend extra iron, calcium, protein or fiber into the dish in a way kids barely notice. Cook step by step, then tell us if your child loved it or not this time, so next time is better.
  - Allergy, diet and age checks on every recipe and boost
  - One-tap boosts matched to the dish you're making
  - Step-by-step cooking mode with big text
  - Saves favorites on your device
  - No account needed. Your child's details never leave your phone.
  Tiny Thali offers cooking ideas, not medical advice. Talk to your pediatrician about allergies and feeding.
- **Keywords (100):** kids recipes,toddler meals,picky eater,allergy friendly,vegetarian,baby food,family dinner,nutrition
- **Category:** Food & Drink (secondary: Health & Fitness is optional; skip it, it invites extra scrutiny)
- **Audience:** Parents. Do NOT choose the Kids category (it bans third-party analytics and has extra rules).
- **Age rating questionnaire:** all "None" → 4+.
- **Support URL / Marketing URL:** your deployed site. **Privacy Policy URL:** `<site>/privacy`.

## 3. Privacy "nutrition label" (MVP build, no backend)
Answer **"Data Not Collected"**. Child profiles, saved recipes and history stay on the device; the MVP has no accounts, analytics, ads or servers. Re-answer these questions before turning on accounts, AI/photo, support payments or sponsors (they collect email, purchases, photos or usage).
Google Play Data safety: "No data collected", "No data shared".

## 4. Notes for App Review (paste in)
"Tiny Thali is a native app for parents: a child safety profile (age and allergies) drives hard filters on a bundled recipe library, tap-to-add nutrition boosts, a step-by-step cooking mode and on-device saved favorites. It works fully offline and needs no account. It gives cooking ideas, not medical advice (see Terms). It is not directed to children."
Why it is more than a website: bundled offline content, on-device profiles and saves, cooking mode. (Apple guideline 4.2.)

## 5. Screenshots
Needed: iPhone 6.9" (1320×2868) and 6.5" (1284×2778); Android phone. Take them from the running app on a simulator: Fridge, Results, Boost, Cook, Saved. Use sample child names only, never a real child.

## 6. After submitting
Review usually takes 1–3 days. Common first-time rejections: broken privacy URL, missing demo access (not needed, no login), health claims in the text (we avoid them), web-wrapper feel. I can help answer reviewer messages.
