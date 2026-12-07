# Spur design assignment: Comment Auto-Reply

Handoff summary of a Claude chat (7 Dec 2026). It is a summary, not the full transcript.

## Assignment
"Part 2. Fix one thing in Spur, and build it (about 3 hours)". Use a spur.new free trial as a new brand would,
find the most confusing screen or flow, redesign it, and build it as working frontend with Claude Code or Cursor,
as close to Spur's existing look as possible. Send:
1. The design (Figma or any link they can open)
2. The code (GitHub repo or live link)
3. A screen recording, 5 minutes at most: what changed and why, one thing deliberately not changed yet, time taken

## What the user asked for
- Fix one flow: "Comment to DM" (test account: Manñmoh Candles, Instagram connected)
- Keep Spur's primary color and branding; lighter background; no childish visuals
- Main buttons at the top right inside the page, visible without scrolling
- Design the whole flow, and rename it. "Reply & Sell" was rejected. The name must convey that comments on
  posts/reels are replied to automatically. Current name: Comment Auto-Reply

## Problems seen in the live product (one walkthrough, not user testing)
- "Browse your posts" sits far below a tall phone preview
- The Shopify requirement appears only after clicking "Link products"; without a store there is no way forward

## Current prototype (index.html + assets/)
Plain HTML, CSS and JS in one file. Open index.html directly.
- Setup: intro, add products, pick post or reel, choose products, turn on
- Tabs: Active posts & reels, Add posts & reels (Instagram, Ads, Recent comments), Reply settings
  (When to reply, Comment reply, DM message, Channel health)
- Primary: oklch(48.8% .243 264.376). Font: Geist. Radius: .45rem

## Limits to state honestly
- Shopify connection is simulated; prices, replies and numbers are sample content
- "Preview with sample products" is a proposal, not an existing Spur feature
- Not built: date filter, ad search, ad account picker, DM image upload, staged phone animation
- Post images are cropped from screenshots and look soft; replace assets/p0-p3.jpg with originals

## Recording notes
- Not changing yet: the sidebar structure (only this feature's label changed)
- Say which tools were really used (this prototype was built in a Claude chat), and give the real time taken

## Remaining
- Create the design link (Figma)
- Put the code on GitHub and enable Pages. The page shows the account holder's name and workspace number,
  so decide whether to replace them before making it public
- Record the video
