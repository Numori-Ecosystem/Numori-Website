# Changelog

Notable changes to the Numori website. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This is a continuously
deployed site, so changes land under **Unreleased** rather than versioned tags.

## [Unreleased]

### Fixed

- **Accessibility: every page passes axe-core (WCAG 2.2 AA)** in light and
  dark, 34 pages each.
  - The logo links home are named by what they show ("Numori", plus a
    hidden "— Home"), so voice control users can say what they see.
  - Amber text (Clips' accent, the "in development" labels) uses
    warning-800: warning-700 was 3.6:1 on white.
  - The placeholder and translation notices no longer fade their text
    below 4.5:1.
  - Dark mode: footer text, the storage planner's scale and the manual's
    prop defaults use gray-400; blog links are primary-300 (they stayed
    primary-600, 2.8:1, because the dark prose colours lost to the light
    ones); code uses `github-dark-default`, whose comments are readable.
  - The blog's tag filter: the selected tag is primary-600 (white on 500
    was 3.8:1), and counts no longer fade.

### Changed

- **Numori UI 0.7.3.** Its selects work from the keyboard and announce
  themselves as comboboxes, toggle rows are one switch, and secondary text
  meets 4.5:1, now also in select placeholders, empty description list
  values, the pagination ellipsis and sidebar group labels. The manual
  describes the select's keys, what `readonly` on a toggle now means, and
  how toggle and select rows behave, in both languages, and its select and
  toggle examples are labelled, as the components need to be.

- **Numori Mail says what it does now.** It speaks IMAP, POP3, JMAP and
  Exchange (EWS), not only IMAP and SMTP; Outlook.com, Microsoft 365 and
  Gmail sign in on their own page; Exchange ActiveSync is planned, once
  Microsoft's licence is in place. Two perks are new (one inbox or each on
  its own; notifications without a push server), and the encryption perk
  says how keys are kept: OpenPGP keys made on the device, S/MIME
  certificates imported to it, neither synced. Mail stays "In
  development", because no installable builds are published yet, but its
  notice now says it is built and tested and can be built from the source,
  rather than calling the page our intent. Products can override the
  notice's title and text (`products.<slug>.placeholderTitle` /
  `placeholderBody`).
- **Pricing admits its one paid feature.** Google sign-in in Numori Mail
  needs a paid plan, because Google charges for the yearly security
  assessment (CASA) it requires. The pricing subtitle, the three levels,
  the "included" list, the no-tiers note, the home page's pricing principle
  and the "every app" answer now say so, and a new question explains why
  (Gmail still works on every plan with an app password; Microsoft sign-in
  is free; we aim to make Google sign-in free too).

- **The products come first.** The home page now opens with a button straight
  into Numori Notes, then shows the apps you can use today (Notes and Clips)
  as large blocks with a screenshot and a direct way in, then lists everything
  coming next as compact tiles. The six principles follow the products, and
  the comparison table moved to the About page.
- **The products page is grouped by what you can do** with each product: "Try
  it today", "On the way", and "For developers and self-hosters". This
  replaces the status filter, whose options were release stages, and the
  notice above it, which repeated the site banner.
- **"Products" in the header opens a panel** listing every product, so any of
  them is one click from any page. On mobile, the usable apps are listed
  under "Products" in the menu.
- **Screenshot placeholders.** Notes and Clips show a dashed box describing the
  screenshot that will go there. Setting `screenshot` in the catalogue to an
  image path swaps in the real image, with the description as its alt text.
- Product pages no longer repeat the status a third time in the sidebar; the
  badge under the title and the notice in the main column remain.
- The banner's "See what's ready" link now jumps to the "Try it today"
  section.

### Fixed

- **The open-source page no longer counts empty repositories as open
  source.** It said "19 repositories under the AGPL-3.0", but 13 of them were
  empty and had no licence. A new `planned` status marks those 13 (Drive,
  Calendar, Tasks, Chat, Marks, Sheets, Forms, Finance, PDF, Auth, Pulse,
  Template and Updater). The page now counts the 6 repositories with code,
  lists the planned ones in their own section without source links, and adds
  this website to the table. On their product pages, the placeholder notice
  and the "Read the source" box say there is no code yet.
- **Numori UI and Numori CRDT are now alpha**, not "In development: not ready
  to install yet". Numori UI is on npm and used by this site and Numori Notes;
  Notes' real-time collaboration runs on CRDT. Each has its own status hint
  (`products.<slug>.statusHint`), since the generic alpha hint is about an
  app's exports.
- **Copy elsewhere no longer describes unbuilt products as running.** Numori
  Pulse "will" run the status page and monitor every service, rather than
  already doing so. The About page names the servers that exist (the sync
  servers in Notes and Clips, and Numori CRDT) instead of claiming every
  server is public. The pricing FAQ no longer says "everything is
  self-hostable", and the home page invites visitors to see "what already
  works" rather than "what is finished". English and Spanish.
- **Dated clarification on "Open source has to include the servers".** It
  said `Numori-Auth` was "readable today"; its repository is empty. A note
  says so and lists the servers that do exist, instead of the sentence being
  quietly edited.
- **The products-index note takes its status counts from the data.** It said
  "one in alpha, one in pre-alpha, and the rest are still being built", which
  stopped being true as soon as a status changed.
- **Icons no longer go blank after a client-side navigation.** @nuxt/icon's
  scanner does not read `.js` files or `node_modules`, so the icons named in
  `app/data/` (products, donations) and several drawn inside numori-ui
  (`UiInput`'s stepper and clear buttons, `UiNumpad`'s backspace, …) were
  missing from the client bundle. Navigating to a page that used them asked
  the icon server endpoint, which the static deploy does not have, and then
  quietly asked the public Iconify API. `nuxt.config.ts` now collects every
  `mdi:*` name from `app/data/` and numori-ui's source, replacing the
  hand-kept list, and `fallbackToApi` is off so no icon request ever leaves
  the site.
- **UI manual: the sidebar keeps its scroll position.** Following a link in
  the sidebar used to reset it to the top. It now stays where it was, and
  when you arrive by the prev/next links or a deep link, it scrolls only
  itself to bring the current page's link into view.
- **UI manual: the overview's code blocks are syntax-highlighted**, like the
  component examples. The highlighting moved into a shared
  `useHighlightedCode` composable, used by `CodePreview` and the new
  `CodeSnippet`.
- **UI manual in Spanish.** Category names, component summaries,
  descriptions, prop, event and slot descriptions and example titles were
  English on `/es-ES`. They are now translated in
  `i18n/ui-catalogue/es-ES.json`, and `npm run check:locales` reports any
  component, prop, event, slot or example missing from it.

- **UI manual overlays no longer sit under the site header.** The sticky
  banner and header shared Numori UI's overlay z-index (`z-50`) and come later
  in the page than teleported overlays, so they covered the backdrop of every
  modal and the top of a side drawer, including its close button. They now sit
  at `z-40`.
- **Numori CRDT is no longer described as a zero-knowledge relay.** The product
  page said it "relays encrypted changes … without ever holding a key" and that
  it has "no view of your content". Collaborative documents in fact reach it
  unencrypted today. The page now says so, says what the public instance does
  about it (the admin interface cannot display content, published at
  `/transparency`), and labels end-to-end encryption of collaborative documents
  as planned rather than shipped. English and Spanish.
- **Encryption claims elsewhere brought in line.** The pricing lists said
  "End-to-end encryption throughout" and "on everything"; they now name
  real-time collaboration as the current exception. Numori Sheets no longer
  claims "encrypted documents" or an "encrypted sync layer" it does not have.
- **Dated clarification on "Why there will never be AI in Numori".** Its line
  about "a relay that holds no keys" is true of Notes' ordinary sync but not of
  collaborative notes. A note explains this instead of the sentence being
  quietly edited.

### Added

- **UI manual: the Numori UI 0.7.0 components** — `UiChipsInput` (under Forms)
  and `UiDrawer` (under Overlays), each with live examples: tags and email
  recipients with suggestions and invalid chips, a bottom sheet and a side panel.
  `UiToast`'s page gains the `action` and `dismissible` entry fields, the
  `dismiss-label` prop, the `action` and `dismiss` events, and an undo example.
- **UI manual: the Numori UI 0.6.0 components** — `UiSplitPane`,
  `UiVirtualList`, `UiTree` and `UiSkeleton` — in a new "Layout & lists"
  category, each with live, keyboard-operable examples. `UiAvatar`'s page gains
  the `initials` prop and an example; `UiModal`'s gains `label`, `labelledby` and
  `close-on-escape`, and its description now covers focus handling and Escape.
- **UI manual: the eleven Numori UI 0.5.0 components** — `UiAppShell`,
  `UiSidebar`, `UiSidebarGroup`, `UiSidebarItem`, `UiPageHeader`, `UiTabs`,
  `UiStatCard`, `UiEmptyState`, `UiDescriptionList`, `UiPagination` and
  `UiCopyField` — in a new "Application & dashboard" category, plus `UiTable`'s
  sorting, loading and empty states and `UiFormField`'s `for` prop.
- The comparison-table example no longer lists "Sync: End-to-end encrypted" as a
  blanket claim; it compares server licences instead.

### Changed

- **Upgraded to Numori UI 0.7.0** (dependency now `"numori-ui": "^0.7.0"`). No
  breaking changes. The new components draw only `mdi:close` internally, which
  was already in the client icon bundle; the toast example's
  `mdi:archive-outline` is picked up from the catalogue.
- **Upgraded to Numori UI 0.6.0** (dependency now `"numori-ui": "^0.6.0"`). No
  breaking changes. `UiModal` now traps focus and closes on Escape, so the
  README's "known gap" note is replaced. `UiTree`'s disclosure chevron was
  already in the client icon bundle; the other new components draw no icons.
- **Upgraded to Numori UI 0.5.0** (dependency now `"numori-ui": "^0.5.0"`). A
  drop-in upgrade with no breaking changes. The icons the new components draw
  internally (the shell's menu button, table sort arrows, pagination chevrons,
  stat-card trends, the copy field's reveal toggle) are added to the client icon
  bundle so the live previews render them on the static deploy. Stale version
  references in the README and Dockerfile updated.

### Fixed

- **UI manual code samples are now syntax-highlighted.** `CodePreview` rendered
  its source as plain text; it now highlights with Shiki (a dual light/dark theme
  switched under the `.dark` class). Highlighting runs once at prerender time and
  is serialised into the page payload, so the highlighter and its wasm engine are
  dead-code-eliminated from the client build and never ship to the browser.
- **Overlays in the UI manual previews are no longer clipped.** The preview card
  used `overflow-hidden`, which cut off `UiTooltip` and `UiDropdown` (both
  position absolutely rather than teleporting). The clip is now scoped to the
  source pane, so overlays escape the demo area in full.
- **Missing icons in the UI manual previews.** The live previews mount on the
  client, so their icons must be in the client bundle, but they live as strings
  in `app/data/ui-components.js`, which @nuxt/icon's scanner does not read — so
  only a handful were bundled and the rest 404'd on the static deploy. The build
  now extracts every icon the catalogue references and adds them to the client
  bundle, keeping the list in step with the examples.

### Changed

- **Upgraded to Numori UI 0.4.0 and migrated its breaking changes** (dependency
  now `"numori-ui": "^0.4.0"`). 0.4.0 is a consolidation release that folds two
  components into more capable ones:
  - `UiComparisonTable` was removed in favour of the general `UiTable`. The home
    page's comparison now configures `UiTable` — a row-header label column, one
    `highlight` column, and per-column tick/dash `icon`s — reproducing the old
    look, with the caption kept for assistive technology via `hide-caption`.
  - `UiButtonsGroup` was removed; its role is covered by `UiSegmented`, whose new
    `variant` (`solid` / `outline` / `ghost`), `square` shape, `block` mode and
    per-option `title` / `disabled` cover the former toolbar and tab layouts.
  - `UiButton` shapes were trimmed to `round` / `pill` / `square`. The pricing
    planner's stepper buttons moved from the removed `shape="circle"` to
    `shape="pill"` with `icon-only`, which is now the circular icon-button recipe.
- The UI manual catalogue (`app/data/ui-components.js`) tracks the 0.4.0 API:
  the `UiButtonsGroup` and `UiComparisonTable` entries were removed, a `UiTable`
  entry was added (data-table and comparison examples, `#cell` slot), and the
  `UiSegmented` and `UiButton` entries were updated for the new props and shapes.
  The component count updates automatically.
- **Upgraded to Numori UI 0.3.0 and adopted its new components.** Three local
  components graduated into the design system and were removed here in favour of
  the shared versions (behaviour and appearance preserved):
  - `ThemeSwitcher` → `UiThemeToggle`. The shared component is stateless, so the
    header now owns the `@nuxtjs/color-mode` wiring and keeps the `<ClientOnly>`
    guard against a hydration mismatch.
  - `CodeBlock` → `UiCodeBlock` (copy-button labels passed through from the
    `ui.copy` / `ui.copied` locale keys) across the UI manual.
  - `ComparisonTable` → `UiComparisonTable` on the home page; the comparison rows
    now map to the component's `primary` / `secondary` shape.
- The UI manual catalogue (`app/data/ui-components.js`) documents the six new
  Numori UI components: `UiToast`, `UiBanner`, `UiSpinner`, `UiThemeToggle`,
  `UiCodeBlock` and `UiComparisonTable`. The component count updates automatically.
- **Consume Numori UI from the npm registry.** The dependency moved from a local
  `file:../numori-ui` link to `"numori-ui": "^0.3.0"`, so a plain `npm install`
  pulls the published package — no sibling checkout required. A local checkout can
  still be linked for design-system work (see the README).
- **Tailwind `@source` now points at `node_modules/numori-ui/src`** instead of a
  sibling directory, so the library's component utilities are generated from the
  installed package.
- **Adopted Numori UI's new primitives across the site's components**, replacing
  hand-rolled markup with shared components (behaviour and appearance preserved):
  - `ProductCard`, `BlogCard`, `PrincipleCard`, `PricingCard`, `DonateOptions` and
    `UiComponentGallery` now build on `UiCard`.
  - `SectionHeading` and `CtaBand` build on `UiSectionHeading`.
  - `BreadcrumbTrail` wraps `UiBreadcrumb` (links routed through `NuxtLink`).
  - `BillingToggle` wraps `UiSegmented`.
  - `ProductMark` wraps `UiIconTile`, keeping the per-product accent.
- The UI manual catalogue (`app/data/ui-components.js`) documents the five new
  Numori UI components: `UiCard`, `UiSectionHeading`, `UiBreadcrumb`,
  `UiSegmented` and `UiIconTile`.

### Notes

- `LocaleSwitcher` (real anchor links for SEO and no-JS) and `PageHeader` (a
  page-level composition) remain bespoke by design.
