# Design versions: AI Generation (formerly Agentic AI: Cleared for Takeoff)

Every version below is a complete, working copy of the app: code, styles, assets, data, server, configuration and lockfiles. Each one is a commit on the branch `claude/gdrfa-future-radar-prototype-l65veo` of `mysmo87/investigator_snd`. The tags exist in the clone that made them; this session can't push tags, so publish them once from your own clone with the commands at the end.

| Version | Commit | Tag | App code identical to | Screenshot (1920 × 1080) |
|---|---|---|---|---|
| `GOLDEN_BASELINE_V1`: original design | `da63427` | `golden-baseline-v1` | `2acec53` | `baseline/GOLDEN_BASELINE_V1.png` |
| `HERO_REFINEMENT_V2`: first hero refinement | `1c1f45d` | `hero-refinement-v2` | `26ee83b` | `versions/HERO_REFINEMENT_V2.png` |
| `HERO_FINAL_V3`: final hero polish | `0f542af` | `hero-final-v3` | `0f542af` | `versions/HERO_FINAL_V3.png` |
| `PRE_V4_FULL_APP`: full app before the V4 homepage redesign (V3 plus the responsive fix) | `ccda35f` | `pre-v4-full-app` | `900a662` | `versions/PRE_V4_FULL_APP.png` |
| `HOMEPAGE_V4_CANDIDATE`: minimal premium homepage; **candidate for review, not approved** | `8a05c44` | `homepage-v4-candidate` | `8a05c44` | `versions/HOMEPAGE_V4_CANDIDATE.png` |
| **`MASTER_V4`: the master version.** V4 homepage with the new copy, night sky, liquid-glass card, glass header, clock and aligned logo | `ec48b96` | `master-v4` | `ec48b96` | `versions/MASTER_V4.png` |
| `NEWS_TICKER_V1`: MASTER_V4 plus a TV-style news ticker across the top (experiment) | `4be3630` | | `4be3630` | `versions/NEWS_TICKER_V1.png` |
| `FEKRA_OPTION_B`: NEWS_TICKER_V1 plus the Fekra \| Submit a Proposal button under the two main actions | `a754b9e` | | `a754b9e` | `versions/FEKRA_OPTION_B.png` |
| `FEKRA_V1`: FEKRA_OPTION_B plus the Fekra innovation assistant page (conversation, innovation check, proposal) | `9417e19` | | `9417e19` | `versions/FEKRA_V1.png`, `versions/FEKRA_V1_check.png` (live check) |
| `PASSPORT_V2`: FEKRA_V1 plus the Agentic AI Passport redesigned as a light-blue passport identity page (the previous dark card is in FEKRA_V1, `69d24b4`) | `e9e3231` | | `e9e3231` | `versions/PASSPORT_V2.png` |
| `LIVE_NEWS_V1`: PASSPORT_V2 plus live, filtered headlines from publishers' RSS feeds in the news ticker | `616b146` | | `616b146` | `versions/LIVE_NEWS_V1.png` (ticker strip) |
| `FEKRA_V2_AUTONOMOUS`: LIVE_NEWS_V1 plus SAS courses in the learning tracks and Fekra rebuilt as the autonomous proposal builder (live proposal, auto research, review and approval, saved proposals, PDF) | `6c04931` | | `6c04931` | `versions/FEKRA_V2_AUTONOMOUS.png` (review, live AI) |
| `PASSPORT_SAVE_V1`: FEKRA_V2_AUTONOMOUS plus saved passports (visitor consent, QR code reopens the saved passport on the phone, staff list and CSV) | `b15f671` | | `b15f671` | `versions/PASSPORT_SAVE_V1.png` |
| `AI_AVATAR_V1`: PASSPORT_SAVE_V1 plus the AI 3D Traveler avatar tab (fal.ai, visitor consent) and the "Proudly Signed for My Agentic Trip with GDRFA" line on the big screen | `ae25932` | | `ae25932` | `versions/AI_AVATAR_V1.png` (AI tab; screenshot taken with fal mocked, so the "avatar" is the test photo) |
| `ARABIC_V1`: English/Arabic switch for the whole kiosk (right-to-left Arabic, Arabic booth content, assistant, journeys, Fekra and phone page) | `3ff7930` | | `3ff7930` | `versions/ARABIC_V1.png` (home in Arabic) |
| `BOARDING_PASS_V1`: ARABIC_V1 and later fixes plus the boarding pass as the visitor's keepsake (route DXB to the learning track, flight details, itinerary, tear-off stub with the QR code), with "boarding pass" wording in English and Arabic. `PASS_STYLE=passport` brings back the passport (commit `08bca08`) | `498b012` | | `498b012` | `versions/BOARDING_PASS_V1.png` (the boarding pass step) |
| `AI_JOURNEY_V2`: BOARDING_PASS_V1 plus the redesigned About You and Interests screens: nine personas, three experience levels, 17 interests in two groups, all connected to the journey rules and the AI recommender, in English and Arabic | `01f5565` | | `01f5565` | `versions/AI_JOURNEY_V2.png` (the Interests screen) |
| `ACCESS_CARD_V1`: AI_JOURNEY_V2 plus the AI Generation Access Card as the visitor's keepsake (dark navy card with photo or avatar, name, AI Generation Member, track and QR code), with "AI Access Card" wording in English and Arabic and no travel elements. `PASS_STYLE=boarding` or `passport` brings back the earlier designs | `af4a683` | | `af4a683` | `versions/ACCESS_CARD_V1.png` (the downloaded card) |
| `SAS_FIRST_V1`: ACCESS_CARD_V1 plus 22 more SAS Learning courses (59 in all, 29 SAS) and SAS-first, not SAS-only, recommendations in the rules engine and the AI recommender | `9e091ed` | | `9e091ed` | `versions/SAS_FIRST_V1.png` (a journey led by a SAS course) |
| `EXPLORE_V2`: SAS_FIRST_V1 (without the Microsoft and IBM courses) plus the redesigned Explore AI Destinations page: journey hero with the animated pathway, AI Learning Paths, AI Across Industries (content to follow) and the Live Stage Sessions | `98d46b3` | | `98d46b3` | `versions/EXPLORE_V2.png` (the page) |
| `INDUSTRIES_V1`: EXPLORE_V2 plus the AI Across Industries experience: four industry cards and pages with sourced statistics, AI Today, Emerging Trends, an animated agentic diagram per industry, Global Success Stories and Future Outlook, in English and Arabic | `34d3559` | | `34d3559` | `versions/INDUSTRIES_V1.png` (the four industries) |
| `ACCESS_CARD_FALCON_V2`: INDUSTRIES_V1 (with the Dubai figures for Border Security) plus the Falcon Blend access card: a tone-on-tone falcon watermark, depth and a thin gold accent along the bottom edge; content and layout unchanged | `3e97c86` | | `3e97c86` | `versions/ACCESS_CARD_FALCON_V2.png` (the card) |
| `ACCESS_CARD_BG_V3`: ACCESS_CARD_FALCON_V2 with the drawn falcon and background layers replaced by the approved Falcon Blend background artwork (`assets/access-card-bg.jpg`) | `9dbb39a` | | `9dbb39a` | `versions/ACCESS_CARD_BG_V3.png` (the card) |
| `LEARNING_PATHS_ROLES_V1`: ACCESS_CARD_BG_V3 plus AI Learning Paths by role, modelled on SAS's role page: six roles with description, US figures (Lightcast 2023, via SAS) and recommended SAS learning paths with QR codes, in English and Arabic | `2de38e1` | | `2de38e1` | `versions/LEARNING_PATHS_ROLES_V1.png` (the page) |
| `LEARNING_PATHS_ROLES_V2`: LEARNING_PATHS_ROLES_V1 without the salary and job figures or their note, and with provider-neutral course names and descriptions (no SAS or product names on screen; links unchanged) | `b810054` | | `b810054` | `versions/LEARNING_PATHS_ROLES_V2.png` (the page) |
| `LEARNING_PATHS_ROLES_V3`: LEARNING_PATHS_ROLES_V2 without the Programmer / Clinical Trials Programmer role (five roles, 10 learning paths) | `d9570bc` | | `d9570bc` | `versions/LEARNING_PATHS_ROLES_V3.png` (the page) |
| `JOURNEY_CARDS_V3`: LEARNING_PATHS_ROLES_V3 (with the Dubai border photo) plus simpler Start Your AI Journey cards: 6 roles, 3 levels and 6 + 6 interests (21 instead of 29) over the same categories, with up to three Recommended interests | `6bf51f3` | | `6bf51f3` | `versions/JOURNEY_CARDS_V3.png` (step 2) |
| `AI_GENERATION_NAME_V1`: JOURNEY_CARDS_V3 plus the offline booth backup (self-hosted fonts and launchers) and the new name: "Agentic AI: Cleared for Takeoff" becomes "AI Generation" («جيل الذكاء الاصطناعي») everywhere visitors see it, card IDs start with AIG-, and the route-map prototype loses its flight wording | `5853811` | | `5853811` | `versions/AI_GENERATION_NAME_V1.png` (home) |
| `HOME_FOUR_ACTIONS_V1`: AI_GENERATION_NAME_V1 plus four main actions on the home hero in a 2×2 grid of identical buttons: Start Your Own Journey (opens the existing wizard over Home) and Fekra in gold on top, Meet Your AI Copilot and Explore AI Destinations in outlined glass below; stacked on a phone, mirrored in Arabic | `eef1d99` | | `eef1d99` | `versions/HOME_FOUR_ACTIONS_V1.png` (home) |

Never move or delete these commits or tags. New work goes on new commits.

**`MASTER_V4` is the reference version.** Every later experiment starts from it. To return to the master at any time, restore commit `ec48b96` with the restore commands below.

To go back from the V4 candidate, restore `PRE_V4_FULL_APP` with the restore commands below. The V4 review, with screenshots, differences from the reference and checks, is in `design-reviews/homepage-v4/NOTES.md`.

Fixes made after `HERO_FINAL_V3` keep its approved look:
- **Responsive fix, 1024 px overflow:** a one-line CSS fix that applies only at 1200 px and below; above that, the app looks exactly like V3. Details: `design-reviews/responsive-pass/NOTES.md`. If you restore V3 itself, the 1024 px overflow comes back.

## Look at a version without changing your branch
```bash
git fetch origin
git checkout <commit-or-tag>   # e.g. da63427, 1c1f45d, 0f542af, ccda35f or 8a05c44
npm ci && npm start            # from the repository root, then open http://localhost:3000
git switch -                   # back to your branch
```

## Restore a version on your branch (keeps history)
```bash
git fetch origin
git checkout <commit-or-tag> -- cleared-for-takeoff/public cleared-for-takeoff/server package.json package-lock.json railway.json
git commit -m "Restore <VERSION>"
git push                        # Railway redeploys it
```
This restores the app files only; the screenshots and these notes stay as they are.

## Publish the tags (once, from your own clone)
```bash
git fetch origin
git tag -a golden-baseline-v1 da63427 -m "GOLDEN_BASELINE_V1"
git tag -a hero-refinement-v2 1c1f45d -m "HERO_REFINEMENT_V2"
git tag -a hero-final-v3 0f542af -m "HERO_FINAL_V3"
git tag -a pre-v4-full-app ccda35f -m "PRE_V4_FULL_APP"
git tag -a homepage-v4-candidate 8a05c44 -m "HOMEPAGE_V4_CANDIDATE"
git tag -a master-v4 ec48b96 -m "MASTER_V4"
git push origin golden-baseline-v1 hero-refinement-v2 hero-final-v3 pre-v4-full-app homepage-v4-candidate master-v4
```
