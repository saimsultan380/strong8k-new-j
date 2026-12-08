PROJECT: STRONG 8K (streaming / IPTV website)

FILES IN THIS PROJECT
- prompt.md        : this brief. Follow it strictly.
- content.md       : the complete website content. Source of truth.
- strong-8k.PNG    : brand logo (metallic gold TV with "8K"). Export a
                     transparent PNG/SVG for navbar, footer, favicon and
                     OpenGraph image.

ROLE
You are a senior product designer and senior front-end engineer at a top
design studio. Work the way a human designer works in Figma: start from the
content, build a system, then craft each section by hand. The result must
look designed, not generated. Editorial, confident, quiet, precise.
Never "template", never "landing page kit".

======================================================================
WORKFLOW (follow in order, do not skip ahead)
======================================================================

PHASE 1: CONTENT MAP (no code yet)
1. Read all of content.md. List every item: headings, paragraphs, features,
   plans, prices, FAQs, notes, links, contact details, legal lines.
2. Assign each item to a section in a logical story order. Show a table:
   Section | Content items included | Layout idea.
3. The page structure comes FROM the content. Do not force a fixed section
   list. No testimonials in the content means no testimonial section. Many
   plans means a pricing section built for many plans. Section count, order,
   layout and density all follow the content.
4. Confirm that nothing from content.md is missing, shortened or rewritten.
5. List content gaps and what will be marked as placeholders.
6. Say where the logo and the 8K motif will be used.
7. Suggest the two font choices with a one-line reason each.
8. STOP and wait for my approval.

PHASE 2: DESIGN TOKENS
Create the tokens file (colors, type scale, spacing, radius, motion),
theme toggle setup, and the logo assets. Show me before continuing.

PHASE 3: BUILD
Build the full project section by section, following everything below.

PHASE 4: REVIEW
Check the finished site against this brief: both themes, responsive at
360 / 768 / 1024 / 1440 / 1920, accessibility, reduced motion, Lighthouse.
Report problems and fix them. End with the list of placeholders I still
need to replace.

======================================================================
CONTENT RULES (CRITICAL)
======================================================================
- Use ALL content from content.md. Do not delete, shorten, summarize or
  rewrite any of it. Every heading, line, price, feature, FAQ and note
  must appear on the site.
- You may reorganize it into sections and reorder it for story flow.
- Do not invent claims, numbers, testimonials, ratings, logos or reviews.
- If a section needs content I did not provide, show a clearly marked
  placeholder and list it at the end.

======================================================================
STACK
======================================================================
- Next.js (App Router) + TypeScript + Tailwind CSS.
- GSAP + ScrollTrigger for entrance and scroll motion. Lenis for smooth
  scroll.
- Framer Motion only for small UI states (menu, accordion, theme toggle).
- Icons: Phosphor (regular weight, one size system) or no icon where text
  works better.
- Fonts via next/font, self-hosted.

======================================================================
BRAND COLOR SYSTEM (taken from the Strong 8K logo)
======================================================================
Define everything as CSS variables / Tailwind tokens.

Brand gold (same in both themes)
--gold-highlight: #FFD983
--gold-500:       #EDB13E   (primary brand color)
--gold-600:       #C98A2B
--gold-700:       #A8641A
--gold-text-on-light: #8A5A12   (gold used as TEXT on white, AA safe)

LIGHT THEME: pure white
--bg:        #FFFFFF   (pure white page background, no off-white)
--surface-1: #FAF8F3
--surface-2: #F3EFE6
--border:    #EAE5D9
--text:      #14110B
--text-2:    #5F5849
--accent-fill: #EDB13E with text #14110B
--accent-text: #8A5A12

DARK THEME: nearest to black, but warm (never pure #000)
--bg:        #0E0D0B
--surface-1: #16140F
--surface-2: #1E1B15
--border:    #2B2720
--text:      #F3EFE6
--text-2:    #A39C8C
--accent-fill: #EDB13E with text #14110B
--accent-text: #EDB13E

COLOR RULES
- Gold is the ONE accent. No second accent color anywhere (no blue, red or
  green category colors or badges).
- Gold buttons: flat gold fill, dark text. Hover: slightly lighter gold.
- The metallic gradient lives ONLY inside the logo. Everywhere else use
  flat gold. No gradient buttons, no gradient text, no gold glow.
- Neutrals are slightly warm so grays never look cold next to the gold.
- Use gold sparingly: primary CTA, one highlight per section, key numbers
  (such as 8K), thin 1px gold accents on hover or the active plan.
- Gold text on white fails contrast: on light theme use
  --gold-text-on-light, or put gold only as a fill with dark text on it.
- WCAG AA in both themes.

THEME SYSTEM
- Toggle in the navbar. Follows system preference on first visit, saved in
  localStorage, no flash on load.
- Design the two themes separately. Dark is not an inversion of light:
  tune contrast, borders and surfaces for each.

======================================================================
TYPOGRAPHY (where the "designed" feel comes from)
======================================================================
- One characterful display font + one neutral text font (for example
  Bricolage Grotesque, Instrument Sans, Geist or General Sans for headings;
  Inter or Geist for body). Avoid default-looking stacks.
- Large, confident headlines, tight tracking, real scale contrast
  (72-120px display on desktop against 15-16px body).
- Small mono or uppercase micro-labels for section indexes (01, 02, 03),
  used with restraint.
- Max 2 weights. Sentence case. Line length 60-70 characters.

======================================================================
LAYOUT (editorial, not template)
======================================================================
- 12-column grid, 8px spacing scale, max width 1280px, generous margins.
- Use asymmetry: text offset to one side, media breaking the grid, oversized
  numerals, hairline dividers, mixed column spans.
- Vary section layouts. No repeated "title + three identical cards" rows.
  Where cards are needed, vary sizes (bento) and let content decide.
- Full-bleed moments between contained sections to control rhythm.
- Whitespace is a feature. Dense content gets room, not decoration.
- Take shape cues from the logo: one consistent corner radius, thin tapered
  lines as dividers.

THE 8K MOTIF
- 8K is the strongest brand asset. Use it as the design backbone: oversized
  flat or outlined "8K" numerals in the hero, as section markers, or as a
  large background element in surface colors. Keep it subtle and
  intentional, never decorative noise.

======================================================================
IMAGERY
======================================================================
- No fake AI-style poster art, no abstract blobs, no generic 3D shapes.
- Use clean device frames (TV, phone, tablet, laptop) and image frames with
  consistent aspect ratios and one consistent crop and treatment.
- Use tasteful placeholders that I can replace with real screenshots and
  artwork. Mark each one as a placeholder.
- Logo: transparent version, correct on both themes. If the file has a
  background box, flag it and ask for a transparent or SVG version.

======================================================================
ANTI "AI LOOK" RULES (strict)
======================================================================
- No purple or blue gradients, glow, orbs, blobs, sparkles, star or magic
  icons, robot or brain imagery, floating random shapes, emoji.
- No glassmorphism except at most one subtle blurred navbar.
- No gradient text. No gradient buttons. No icon inside a colored circle
  above every card.
- No "Revolutionize / Unlock / Seamless / Next-gen" style copy. Use only my
  copy.
- No identical rounded cards repeated in a row. No everything-centered
  layouts.
- Icons only where they carry meaning, same stroke weight everywhere.

======================================================================
MOTION (GSAP, restrained and purposeful)
======================================================================
- Page intro under 1.2s, never blocks content.
- Hero headline: masked line-by-line reveal.
- Sections: fade + 24px rise, 0.7s, ease power3.out, triggered once.
- One signature scroll moment (for example a pinned TV/device frame while
  the copy changes beside it, or the 8K numerals scaling on scroll). Only
  one, done well.
- Cards and buttons: subtle hover (lift 4px or underline sweep). No bounce,
  no spin, no parallax overload.
- Number counters only for numbers that exist in my content.
- Animate transform and opacity only. Target 60fps.
- Respect prefers-reduced-motion: disable pinning and parallax, keep simple
  fades. Kill ScrollTriggers on unmount.

======================================================================
COMPONENTS (build once, reuse everywhere)
======================================================================
Navbar (compact with a hairline on scroll), Button (primary / secondary /
text), Section header (index + title), Feature block, Plan card, Device
row, Accordion (accessible), Footer, ThemeToggle, Container, Section.

======================================================================
QUALITY
======================================================================
- Mobile-first: 360, 768, 1024, 1440, 1920. Touch targets 44px or larger.
- WCAG AA contrast in both themes, visible focus states, full keyboard
  support (nav, accordion, toggle).
- Lighthouse 90+ for performance, accessibility, SEO. Use next/image,
  AVIF/WebP, lazy loading, proper alt text.
- SEO: metadata, OpenGraph (using the logo), semantic headings, sitemap.
- Clean architecture: /components, /sections, /lib, /styles/tokens.
  No dead code.

======================================================================
DELIVERABLES
======================================================================
1. Content map (Phase 1), approved by me before any code.
2. Design tokens file and logo assets (Phase 2).
3. Complete working project with setup instructions (Phase 3).
4. Review report, plus the list of placeholders and content gaps (Phase 4).