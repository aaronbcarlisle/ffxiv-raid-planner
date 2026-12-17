/**
 * Release Notes Data
 *
 * Central source of truth for version tracking and release history.
 * Update CURRENT_VERSION and add new release entries when deploying.
 *
 * WARNING: This file's structure is parsed by scripts/discord-changelog.js
 * to generate Discord release announcements. If you modify the format of
 * CURRENT_VERSION or RELEASES, ensure the changelog script still works.
 */

export const CURRENT_VERSION = '2.1.80';

export type ReleaseCategory = 'feature' | 'fix' | 'improvement' | 'breaking';

export interface CommitInfo {
  hash: string; // Short commit hash (7 chars)
  message: string;
  date?: string;
}

export interface ReleaseItem {
  category: ReleaseCategory;
  title: string;
  description?: string;
  details?: string; // Extended description shown when expanded
  /**
   * Preferred way to reference the change: the GitHub PR number. Unlike a
   * commit SHA, the PR number is known the moment the PR is opened, is stable,
   * and survives squash-merge — so it never needs the post-merge backfill that
   * left `commits` entries stuck on a placeholder 'pending' hash. The page
   * links it to `/pull/{pr}`. Prefer this over `commits` for new entries.
   */
  pr?: number;
  /** PR title, shown next to the `#pr` link (like a commit's message). */
  prTitle?: string;
  commits?: CommitInfo[]; // Related commits (real short SHAs only; complements `pr`)
  image?: string; // Path to image/gif shown when expanded
  link?: { href: string; label: string }; // Link to related page
  internal?: boolean; // Hidden from users/banner; use for backend plumbing, CI fixes, refactors
}

export interface Release {
  version: string;
  date: string; // Full ISO 8601 format: 'YYYY-MM-DDTHH:MM:SSZ'
  title?: string;
  highlights?: string[]; // 1-2 key items for banner display
  items: ReleaseItem[];
  /**
   * Dev-only release note. When true, this entry is posted to the Discord
   * changelog (for posterity) but hidden from the release-notes page and the
   * "what's new" banner. Place `internal: true` as the LAST field of the object
   * (the changelog script detects it after the `items` array). Do NOT bump
   * CURRENT_VERSION for an internal-only entry — CURRENT_VERSION should always
   * track the latest *public* release so the banner stays correct.
   */
  internal?: boolean;
}

// Releases ordered newest-first
export const RELEASES: Release[] = [
  {
    version: '2.1.96',
    date: '2026-12-17T00:00:00Z',
    title: 'Invite expiry test fixed',
    items: [
      {
        category: 'fix',
        title: 'Invite expiry test fixed',
        description:
          'Maintenance: a test for the invite list used an expiry date that has now passed, which failed the frontend checks on every pull request. Nothing a user can reach changes.',
        internal: true,
        pr: 454,
        prTitle: 'test: InvitesTab expiry row no longer depends on today\'s date',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.95',
    date: '2026-11-18T00:00:00Z',
    title: 'Unmounted mount-farm components removed',
    items: [
      {
        category: 'improvement',
        title: 'Unmounted mount-farm components removed',
        description:
          'Maintenance: removed the unmounted legacy mount-farm components. In V2, mount farm tracking lives on the Progress page; V1 keeps Goals & Farms. Nothing a user can reach changes.',
        internal: true,
        pr: 444,
        prTitle: 'chore(v2): S2a-5b D3 — delete the mount-farm component tree',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.94',
    date: '2026-11-18T00:00:00Z',
    title: 'Dead objectives code removed',
    items: [
      {
        category: 'improvement',
        title: 'Dead objectives code removed',
        description:
          'Maintenance: removed the unmounted objective command center, its store and an unused URL hook. Nothing a user can reach changes.',
        internal: true,
        pr: 443,
        prTitle: 'chore(v2): S2a-5b D2 — delete ObjectiveCommandCenter, its store and useTrackParam',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.93',
    date: '2026-11-18T00:00:00Z',
    title: 'Dead collections code removed',
    items: [
      {
        category: 'improvement',
        title: 'Dead collections code removed',
        description:
          'Maintenance: removed the unmounted profile Collections tab and two unused farm cards. Nothing a user can reach changes.',
        internal: true,
        pr: 442,
        prTitle: 'chore(v2): S2a-5b D1 — delete CollectionsTab and two unused farm cards',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.92',
    date: '2026-11-04T00:00:00Z',
    title: 'The Settings dock reads Suggestions in V2',
    items: [
      {
        category: 'improvement',
        title: 'The Settings dock reads Suggestions in V2',
        description:
          'In V2 the Settings dock\'s Goals & Farms tab is now Suggestions and holds only the suggestions list, with no sub-tabs. Objectives are edited on Recruit, Listing and read on Home, and farms live on Progress. A stale ?gsub= in the URL is ignored and left as it is. V1 keeps Goals & Farms and its four sections.',
        internal: true,
        pr: 439,
        prTitle: 'feat(v2): S2a-5a C3 — the Suggestions tab',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.91',
    date: '2026-11-04T00:00:00Z',
    title: 'The ?goal=objectives link lands on V2',
    items: [
      {
        category: 'improvement',
        title: 'The ?goal=objectives link lands on V2',
        description:
          'A ?goal=objectives link to a static now redirects once on arrival in V2, by replace. Those who can manage the static land on Recruit, Listing, and everyone else, guests included, on Home. An admin viewing as someone holds until that read lands, so they arrive where the viewed member would, or on their own role\'s target if the read fails, and ?viewAs= survives either way. ?goal=farms and ?farm= still land on Progress, and the Recruit route ignores the link.',
        internal: true,
        pr: 438,
        prTitle: 'feat(v2): S2a-5a C2b — the ?goal=objectives deep link and the objectives proof',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.90',
    date: '2026-11-04T00:00:00Z',
    title: 'Home: the Objectives card, and the editor on Listing',
    items: [
      {
        category: 'improvement',
        title: 'Home: the Objectives card, and the editor on Listing',
        description:
          'V2\'s Home lists the static\'s objectives under the Farm card: every active one in full, with its category, priority, title and description, ordered Required, Preferred, then Optional. Not Doing objectives are hidden, and the card is hidden when nothing else is left or the list fails to load. Members, viewers and anyone viewing as one of them see it; guests do not. Those who can manage the static get an Edit link that opens Recruit, Listing, where the objectives editor now sits above the listing builder.',
        internal: true,
        pr: 436,
        prTitle: 'feat(v2): S2a-5a C2a — the Objectives card on Home and the editor on Listing',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.89',
    date: '2026-11-04T00:00:00Z',
    title: 'Find\'s patch line and the singular on Home',
    items: [
      {
        category: 'improvement',
        title: 'Find\'s patch line and the singular on Home',
        description:
          'V2\'s Find rows end their detail line with the patch the farm came in, for example "Patch 7.2", and show nothing when the catalog has no patch. The patch is display only: it isn\'t searchable and isn\'t a filter. Home\'s Split clears row now reads "1 needs attention" for one member and "2 need attention" for more.',
        internal: true,
        pr: 435,
        prTitle: 'feat(v2): S2a-5a C1 — Find\'s patch line and "1 needs attention"',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.88',
    date: '2026-11-03T00:00:00Z',
    title: 'Home: the split clears row',
    items: [
      {
        category: 'improvement',
        title: 'Home: the split clears row',
        description:
          'V2\'s Home lists a Split clears row under Needs your attention when the static has split clears on and the active tier is showing. It reads how many members have an alt assigned and how many still need attention, and Open split plan opens the tier row in Progress. Viewers see it too; past tiers and guests do not.',
        internal: true,
        pr: 431,
        prTitle: 'feat(v2): S2a-4b B2 — Home\'s split clears row and the pointer proof',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.87',
    date: '2026-11-03T00:00:00Z',
    title: 'Home: the farm card',
    items: [
      {
        category: 'improvement',
        title: 'Home: the farm card',
        description:
          'V2\'s Home swaps the old mount-farm card for a Farm card on the static\'s top active farm, the one Progress lists first. Its title opens that farm\'s row. Below it: how many have it, a pip for each member counted, with a role colour and a state mark, and who is next. Viewers see the tally and pips but no next line or counts, and guests see no card.',
        internal: true,
        pr: 430,
        prTitle: 'feat(v2): S2a-4b B1 — the farm card on Home',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.86',
    date: '2026-11-03T00:00:00Z',
    title: 'Progress: Find end-to-end checks',
    items: [
      {
        category: 'improvement',
        title: 'Progress: Find end-to-end checks',
        description:
          'Browser checks for V2\'s Find view: the wanted section comes first and hides private wants, Track seeds the statuses, I want this asks before sharing, the footer finds the wanted farm, each role sees only its own controls, a guest loads no catalog or wants, and both themes pass the accessibility scan with a row open and with the share prompt open. Find now says when the static\'s farms failed to load, and a lead gets Track and the custom row only once they are in.',
        internal: true,
        pr: 427,
        prTitle: 'test(v2): S2a-4a A4 — Find end-to-end checks',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.85',
    date: '2026-11-03T00:00:00Z',
    title: 'Progress: Track, I want this and custom farms in Find',
    items: [
      {
        category: 'improvement',
        title: 'Progress: Track, I want this and custom farms in Find',
        description:
          'V2\'s Find view acts: a lead tracks a wanted farm from its row (Track seeds the statuses and opens the new row), tracks the search text as a custom farm (Edit opens with the title focused), or starts from Track a farm in the toolbar. A member marks a farm with I want this; a private Hub want asks before it is shared with the static, and a shared one reads Wanted. Under the matrix, "{names} want {farm} · Find" points at the first wanted farm nobody tracks yet.',
        internal: true,
        pr: 426,
        prTitle: 'feat(v2): S2a-4a A3 — Track, I want this and custom farms in Find',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.84',
    date: '2026-11-03T00:00:00Z',
    title: 'Progress: the Find list',
    items: [
      {
        category: 'improvement',
        title: 'Progress: the Find list',
        description:
          'V2\'s Find view lists the farms your static wants, then every farm source, with search and Category, Source and Expansion filters. A row shows its exchange, the plugin-ready tag and how many members want it, and opens to each member\'s state. A farm you already track shows Tracking and opens it. Viewers can browse, and see no token counts. Find is read-only for now.',
        internal: true,
        pr: 425,
        prTitle: 'feat(v2): S2a-4a A2b — the Find list',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.83',
    date: '2026-11-03T00:00:00Z',
    title: 'Progress: the Tracks and Find switch',
    items: [
      {
        category: 'improvement',
        title: 'Progress: the Tracks and Find switch',
        description:
          'V2\'s Progress screen has a Tracks and Find switch for every role, kept in the address as pview. A lead also gets Track a farm beside it. Opening a farm row, or an old farm link, lands on the right view. Find is an empty page for now.',
        internal: true,
        pr: 424,
        prTitle: 'feat(v2): S2a-4a A2 — the Tracks and Find switch',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.82',
    date: '2026-11-03T00:00:00Z',
    title: 'Progress: the Find model',
    items: [
      {
        category: 'improvement',
        title: 'Progress: the Find model',
        description:
          'The list behind V2\'s Find: what your static wants, untracked first and then tracked, and every farm in the catalog, with search, three filters and their counts. A failed suggestions fetch now records its error for the screen to show. Nothing changes on screen yet.',
        internal: true,
        pr: 423,
        prTitle: 'feat(v2): S2a-4a A1 — the Find model',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.81',
    date: '2026-10-25T00:00:00Z',
    title: 'Progress: Change order end-to-end checks',
    items: [
      {
        category: 'improvement',
        title: 'Progress: Change order end-to-end checks',
        description:
          'Browser checks now cover Change order in the V2 Progress screen: a lead sets and saves an order, goes back to automatic and undoes either, a member sees the order but cannot change it, a viewer and a guest see no order, and the light and dark themes pass the accessibility scan. The Show all toggle on the farm queue now meets light-theme contrast.',
        pr: 412,
        prTitle: 'test(v2): S2a-3c C4 — Change order, proven end to end',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.80',
    date: '2026-10-25T00:00:00Z',
    title: 'A lead\'s farm queue order now shows in the classic farm view as ranks',
    items: [
      {
        category: 'improvement',
        title: 'A lead\'s farm queue order now shows in the classic farm view as ranks',
        description:
          'When a lead of your static sets the order of a farm\'s queue, the classic farm view shows it as ranks: each member a lead placed carries their #1, #2… rank, "Next priority" names the first ranked member who needs it, and the Log Drop list and Copy plan follow the ranks. A ranked member keeps their rank after they get the drop or pass, until a lead saves the order again or goes back to the automatic order.',
        pr: 411,
        prTitle: 'feat(v2): S2a-3c C3 — Change order',
      },
      {
        category: 'feature',
        title: 'Progress: Change order and Back to automatic',
        description:
          'V2 preview: a lead can set a farm\'s queue order in the open farm row\'s Next in line. Change order lists the whole queue with Move up and Move down beside each member, within Need and within Want, then Save order or Cancel; Back to automatic drops the set order. Both toast with Undo. A set order reads "Manual order", with a line saying where anyone added later goes. Members see the order and the tag; viewers see no order.',
        pr: 411,
        prTitle: 'feat(v2): S2a-3c C3 — Change order',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.79',
    date: '2026-10-25T00:00:00Z',
    title: 'Progress: the queue honours a lead\'s order',
    items: [
      {
        category: 'improvement',
        title: 'Progress: the queue honours a lead\'s order',
        description:
          'V2 preview: a farm\'s queue now follows the order a lead has set. Within Need and within Want, the members a lead placed come first in that order and everyone else follows in the automatic order; viewers still see no order. Nothing to change the order on screen yet.',
        pr: 410,
        prTitle: 'feat(v2): S2a-3c C2 — the pinned queue',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.78',
    date: '2026-10-25T00:00:00Z',
    title: 'Farm queue order route',
    items: [
      {
        category: 'improvement',
        title: 'Farm queue order route',
        description:
          'Backend groundwork for V2\'s Change order: a lead can save a farm\'s whole queue order, or clear it, in one request. A reorder moves only the rank, so each cell keeps who set its status and from where. Nothing changes on screen yet.',
        pr: 409,
        prTitle: 'feat(collections): S2a-3c C1 — the queue-order route',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.77',
    date: '2026-10-20T00:00:00Z',
    title: 'Progress: the tier\'s BiS model',
    items: [
      {
        category: 'improvement',
        title: 'Progress: the tier\'s BiS model',
        description:
          'V2 preview: groundwork for the tier row\'s BiS cells. One shared model sorts each player\'s relevant slots into done, needs the tome augment and to go, agrees with the roster card\'s count, and writes the status line. Nothing changes on screen yet.',
        pr: 398,
        prTitle: 'feat(v2): S2a-3b·H2 — the tier\'s BiS model',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Progress: the tier row\'s BiS cells and status',
        description:
          'V2 preview: the tier row moves into the Progress matrix as its first row, so its cells sit under the player columns. Each card shows its BiS count ("6/11") over a three-part bar in its role colour (done, needs the tome augment, to go), or "No BiS set"; an unclaimed card\'s cell is dimmed, and a member with no card has an empty cell. The status column reads the BiS total (substitutes left out), the week and the floors cleared this week, with Open board beside it. The matrix now shows with no farms, while farms load and after a failed load. Guests see the cells and the BiS total, and the page fetches nothing new for them.',
        pr: 399,
        prTitle: 'feat(v2): S2a-3b·H3 — the tier row in the matrix',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Progress: the tier row joins the keyboard grid',
        description:
          'V2 preview: the tier row is now the first row of the Progress keyboard grid. Its name is the grid\'s one Tab stop until a cell is focused, and the arrow keys, Home and End move across it (a lead\'s empty actions cell, Open board, each card\'s BiS cell) and down into the farms. The status column joins the grid on every row, so a farm\'s status can be focused and read.',
        pr: 400,
        prTitle: 'feat(v2): S2a-3b·H3a — the tier row joins the keyboard grid',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Progress: the tier cell\'s slot breakdown and jump',
        description:
          'V2 preview: a card\'s BiS cell on the tier row opens a read-only breakdown with its count and the slots that are done, need the tome augment and are still to go, ending in Open on board. Alt+Click on the cell goes straight to that card on Roster, Board view, where its row is scrolled to and highlighted (with the "reset" tab memory the jump lands on Cards instead). Everyone who can see Progress, guests included, gets both. A Card-not-set-up column\'s empty cell now says so.',
        pr: 401,
        prTitle: 'feat(v2): S2a-3b·H3b — the tier cell\'s breakdown and jump',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Progress: the tier row opens into the split plan',
        description:
          'V2 preview: the tier row\'s name opens the split planner in a panel below it, and a ?track=tier link opens it on load. With split clears on, everyone in the static gets it (members and viewers read-only); with them off, a lead gets Turn on split clears and nobody else can open the row. A draft survives closing the row, opening a farm and a return to the tab, and a failed load offers Retry. Only the active tier opens.',
        pr: 402,
        prTitle: 'feat(v2): S2a-3b·H4 — the tier row opens into the split plan',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Progress: tier row end-to-end checks',
        description:
          'V2 preview: two small fixes and the browser checks for the tier row end to end. Fixed: a jump that lands on the Roster\'s Cards view now scrolls to the card, and after a jump by keyboard (Open on board, or any jump to a card) focus lands on the Board row or the card instead of the top of the page. Checked end to end: the tier row\'s cells and status line, the breakdown and the jump to the Board, the split plan panel and its off-state, role gating, guests, and contrast in both themes.',
        pr: 404,
        prTitle: 'feat(v2): S2a-3b·H4b — the tier row, proven end to end',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.76',
    date: '2026-10-20T00:00:00Z',
    title: 'V2 preview: Last drops names the card',
    items: [
      {
        category: 'fix',
        title: 'V2 preview: Progress\'s Last drops names the recipient by their card',
        description:
          'V2 preview: a drop in a farm\'s Last drops list now names the recipient by the card shown in the matrix and the Next in line list, as the drop toast does, instead of the account name. A recipient with no column in the matrix keeps the account name, and "(character)" follows the card name only when the character differs from it. The delete button and its confirm use the same name.',
        pr: 397,
        prTitle: 'fix(v2): Last drops names the card, not the account (#387)',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.75',
    date: '2026-10-20T00:00:00Z',
    title: 'The Split Planner shows only the current tier\'s assignments',
    items: [
      {
        category: 'improvement',
        title: 'The Split Planner and the plugin\'s split overlay now show only the current tier\'s assignments',
        description:
          'Assignments left over from an earlier tier no longer appear, and turning split clears on or off shows the same list. Nothing is deleted, and resetting the week and marking runs cleared work as before.',
        pr: 396,
        prTitle: 'feat(split-clear): S2a-3b H1 — list only the active tier\'s assignments',
      },
    ],
  },
  {
    version: '2.1.74',
    date: '2026-10-20T00:00:00Z',
    title: 'Healer names are easier to read in the light theme',
    items: [
      {
        category: 'fix',
        title: 'Healer names are easier to read in the light theme',
        description:
          'The healer green is a little darker in the light theme, so healer names meet the contrast guideline on every surface.',
        pr: 395,
        prTitle: 'fix(tokens): light healer role colour meets AA (#388)',
      },
    ],
  },
  {
    version: '2.1.73',
    date: '2026-10-20T00:00:00Z',
    title: 'Log Week no longer logs a floor\'s books twice',
    items: [
      {
        category: 'fix',
        title: 'Log Week no longer logs a floor\'s books twice',
        description:
          'Logging a week again no longer credits a floor\'s books twice. On the Books step, players already credited for that floor this week show as checked and "already logged", and they\'re left out when you submit. Saving the same clear again, from the plugin too, never adds a second book.',
        pr: 386,
        prTitle: 'fix(loot): Log Week can\'t log a floor\'s books twice (#326)',
      },
    ],
  },
  {
    version: '2.1.72',
    date: '2026-10-08T00:00:00Z',
    title: 'Progress links open Goals & Farms in the classic view',
    items: [
      {
        category: 'improvement',
        title: 'Progress links open Goals & Farms in the classic view',
        description:
          'Progress links open Goals & Farms in the classic view. Progress is the new UI\'s name for the tab, so a link to it from there no longer drops you on the tab you last had open.',
        pr: 370,
        prTitle: 'feat(v2): S2a-2·F1 — the Progress tab',
      },
      {
        category: 'feature',
        title: 'V2 preview: Progress is the fifth tab',
        description:
          'V2 preview: the tab bar gains Progress after Schedule. It opens on the tier row, with the raid week and an Open board link. Every Goals & Farms link, key 3, the command palette\'s "Go to Progress" and the phone bar\'s Goals open it, and its address reads ?tab=progress.',
        pr: 370,
        prTitle: 'feat(v2): S2a-2·F1 — the Progress tab',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'V2 preview: the Progress matrix\'s model',
        description:
          'V2 preview: groundwork for the Progress farm matrix. One request now fetches every active farm\'s member statuses, and one shared model decides what the matrix shows: columns in Roster ▸ Board order (unclaimed players dim, members with a status but no card trailing as "Not on the roster"), each cell\'s status and totem count (a hidden count stays hidden, and viewers see none), farms ordered by most Need, then most Want, then title, and each farm\'s "n of m have it". Roster ▸ Board draws its party dividers from the same sections. The shortcut list now names key 3 Progress, and the Progress header\'s icon matches the tab bar\'s. The farm rows arrive in the next update.',
        pr: 371,
        prTitle: 'feat(v2): S2a-2·F2 — the Progress read model',
        internal: true,
      },
      {
        category: 'feature',
        title: 'V2 preview: the Progress matrix is on screen',
        description:
          'V2 preview: Progress now shows every active farm as a row under the tier row, with a column per player in Roster ▸ Board order. Each cell reads Have, Need or Want (with a count on Need and Want), Pass, or stays blank, and each farm says "n of m have it" (leads read "Everyone has it" when all do). Farms are ordered by most Need, then most Want. Finished farms sit under a "Finished (n)" button and load when opened. The matrix scrolls sideways inside its own panel, and it is read-only for now. A member whose card is not set up trails as "Card not set up". The Goals & Farms type labels moved to one shared file.',
        pr: 372,
        prTitle: 'feat(v2): S2a-2·F3 — the Progress matrix on screen',
        internal: true,
      },
      {
        category: 'feature',
        title: 'V2 preview: Progress cells say where they came from, and the matrix has arrow keys',
        description:
          'V2 preview: hover or focus a Progress cell to see who set it: "plugin" with how long ago, "you", "self-reported", "set by" a lead\'s name, "added when tracked", or the older source ("from the Hub", "recorded earlier"). When the count came from a different place than the status, a second line says so, and a hidden count never gets one. The matrix is now one Tab stop with the arrow keys, Home and End moving between cells. If a refresh fails, the matrix stays on screen with the error and a Retry above it, and a failed Finished load no longer shows under the active farms (or the other way round).',
        pr: 373,
        prTitle: 'feat(v2): S2a-2·F4 — provenance and the roving grid',
        internal: true,
      },
      {
        category: 'feature',
        title: 'V2 preview: change your own Progress status in place, with Undo',
        description:
          'V2 preview: your own cells in the Progress matrix are now buttons; a blank one reads "Set status". Open one to pick Need, Want, Have or Pass, and on a farm with a token cost set your count (Enter or clicking away saves it). Every save shows a toast with Undo for eight seconds, which puts the status, the count and who set it back exactly, unless something changed them since. Under View As an edit is written to the viewed member\'s row through the lead route, and the admin\'s own name shows as the writer.',
        pr: 374,
        prTitle: 'feat(v2): S2a-2·F5 — your cell: the picker and Undo',
        internal: true,
      },
      {
        category: 'feature',
        title: 'V2 preview: leads edit everyone\'s Progress statuses, and fill the blanks with Need',
        description:
          'V2 preview: owners and leads get an "Edit statuses" button above the Progress matrix. In that mode every claimed cell on an active farm is a button: pick a member\'s status, and set their count when they have none yet (a member who hides their counts keeps the field hidden). "Mark everyone without a status as Need" fills every blank cell on the active farms at once, says how many it marked, and offers Undo for eight seconds; it is disabled with "No blank cells" when there is nothing to fill. Done leaves the mode, and leaving the page does too. Members and viewers see no such button.',
        pr: 375,
        prTitle: 'feat(v2): S2a-2·F6 — leads\' Edit statuses and the bulk Need',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Progress: the queue, Copy plan and the drop models',
        description:
          'V2 preview: groundwork for the Progress row expansion. One shared queue decides who is next on a farm: Need before Want, the fewest totems first, a hidden count after the known ones, and members who are not on the roster queue like anyone else. Free roll queues nobody and Desired only queues Need alone. Also groundwork: the Copy plan text moves to a shared builder with the classic text unchanged, a drop gets a week label ("Week 3", or a date outside the tier clock), and a logged drop now carries its recipient\'s character name. Nothing changes on screen yet.',
        pr: 377,
        prTitle: 'feat(v2): S2a-3a·G1 — the queue, Copy plan and the drop models',
        internal: true,
      },
      {
        category: 'feature',
        title: 'Progress: open a farm row',
        description:
          'V2 preview: each farm\'s name in the Progress matrix is now a button that opens the row, one at a time, by click, Enter or Space, or from a link (?track=<farm>, written in place so Back leaves the page). The open row shows an empty panel for now; the next updates fill it with who is next in line, the last drops and the farm\'s details. Home and the arrow keys reach the name from any cell, Escape inside the panel closes it and returns focus to the name, and a finished farm\'s link expands Finished first. Tab memory keeps the open row across a tab switch; switching static closes it.',
        pr: 378,
        prTitle: 'feat(v2): S2a-3a·G2 — open a farm row',
        internal: true,
      },
      {
        category: 'feature',
        title: 'Progress: the queue, About and Copy plan',
        description:
          'V2 preview: the open farm row now shows who is next in line (the top four, with "Show all" when more are queued), the farm\'s content, priority mode and notes under About, and a Copy plan button that puts the farm plan on the clipboard in the queue\'s order. Viewers see who needs and wants the farm in one unranked line, with no order and no counts, and their plan has no "Can buy now". A finished farm keeps Copy plan. Logging drops and the last-drops list arrive in the next updates.',
        pr: 379,
        prTitle: 'feat(v2): S2a-3a·G2b — the queue, About and Copy plan',
        internal: true,
      },
      {
        category: 'feature',
        title: 'Progress: log a drop and I got it',
        description:
          'V2 preview: leads log a drop from the open farm row. "Log drop for {name}" logs for whoever is next in line in one click, and the arrow beside it opens a picker with the queue in order, every other member (those not on the roster too), Nobody, and an optional note. Members get "I got it" on their own cell, once per farm, hidden once they have the item or a drop on it. Every log toasts with Undo, which works after the row closes. The row also lists its last three drops with a week label, the recipient and their character, the quantity and the note; if the drops fail to load, Retry tries again while the rest of the row stays.',
        pr: 380,
        prTitle: 'feat(v2): S2a-3a·G3 — log a drop and I got it',
        internal: true,
      },
      {
        category: 'feature',
        title: 'Progress: drop history and the row menu',
        description:
          'V2 preview: the open farm row\'s last drops gain "Show all" for the full history, and a delete button on each drop: leads on every drop, members on the drops they logged, viewers on none. Deleting asks first, and says when the recipient goes back to Need or Want. Leads also get an Actions column with a menu on every farm row: Mark finished (with Undo; the open row offers it too once everyone has the item), Reopen on a finished farm, and Delete, which asks first. Focus follows the farm when it moves.',
        internal: true,
        pr: 381,
        prTitle: 'feat(v2): S2a-3a·G4 — drop history and the row menu',
      },
      {
        category: 'feature',
        title: 'Progress: inline Edit',
        description:
          'V2 preview: leads get Edit first in a farm\'s ⋯ menu. It opens the row with a block on top for the farm\'s title, type, status (Wanted, Farming or Scheduled), content and its duty or key, priority mode (with a line on how it queues) and notes. Save sends only what changed, toasts "Saved" and shows the change under About; Escape and Cancel discard. Opening another row, closing the row or marking it finished with unsaved changes asks "Discard changes?" first.',
        internal: true,
        pr: 382,
        prTitle: 'feat(v2): S2a-3a·G5 — inline Edit',
      },
      {
        category: 'improvement',
        title: 'Progress: row expansion end-to-end checks',
        description:
          'V2 preview: browser checks now walk the open farm row as an owner, a member and a viewer, in both themes: a link to a row, the arrow keys, logging a drop and Undo, Mark finished and Reopen, Edit and Delete, and who sees which controls. They found and fixed the Log a drop and Mark finished buttons reading too faintly in the light theme, the unchecked dots in the Log a drop picker nearly vanishing in dark, and two places where focus fell to the page after answering "Discard changes?".',
        internal: true,
        pr: 383,
        prTitle: 'feat(v2): S2a-3a·G5b — the row expansion, end to end',
      },
    ],
  },
  {
    version: '2.1.71',
    date: '2026-10-08T00:00:00Z',
    title: 'Undo route and bulk Need for farm status',
    items: [
      {
        category: 'improvement',
        title: 'A farm-status undo route puts an edit back exactly',
        description:
          'A new route takes the undo token an edit returned and restores the member\'s status and collection record to what they held before, the writer and channel included, but only while nothing has changed them since; anything changed later is skipped and counted. The caller must be the token\'s owner and still hold the role the edit needed.',
        pr: 369,
        prTitle: 'feat(api): S2a-2·B3 — the undo route and the bulk Need',
        internal: true,
      },
      {
        category: 'feature',
        title: 'A lead can mark blank farm cells Need in one request',
        description:
          'A new lead-only route takes up to 200 blank cells and writes a Need row for each one whose goal isn\'t complete, whose member isn\'t a viewer, and whose collection record doesn\'t already say they have the item. Every other cell is skipped and counted, existing rows are never touched, and one undo token covers all the rows it created.',
        pr: 369,
        prTitle: 'feat(api): S2a-2·B3 — the undo route and the bulk Need',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.70',
    date: '2026-10-08T00:00:00Z',
    title: 'Undo tokens for farm-status edits',
    items: [
      {
        category: 'improvement',
        title: 'Every farm-status edit returns an undo token',
        description:
          'Both farm-status writes now return an encrypted, ten-minute undo token that carries what the member\'s status and collection record held before the edit, who wrote them included, so a coming undo route can put them back exactly. A member\'s hidden totem count stays hidden inside it, and a token failure never fails a saved edit. Nothing changes on screen yet.',
        internal: true,
        pr: 368,
        prTitle: 'feat(api): S2a-2·B2 — undo tokens and the door\'s restores',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.69',
    date: '2026-10-08T00:00:00Z',
    title: 'Every farm\'s statuses in one read',
    items: [
      {
        category: 'improvement',
        title: 'Every farm\'s statuses load in one request',
        description:
          'A new read, GET /api/static-groups/{id}/collection-participants, returns the member statuses of every farm a static is working on in one request. It includes a carded member who has no status on a farm yet but whose collection already has the item or a totem count, and it says when a totem count was hidden rather than not set. Farm status responses now say that too. Nothing changes on screen yet.',
        internal: true,
        pr: 366,
        prTitle: 'feat(api): S2a-2·B1 — the Progress read API with count_hidden',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.68',
    date: '2026-10-08T00:00:00Z',
    title: 'Plugin syncs follow your character',
    items: [
      {
        category: 'improvement',
        title: 'Plugin syncs follow your character',
        description:
          'When the plugin\'s character name matches one of your characters, a sync updates only the statics where you play that character. A sync never changes a mount marked as Pass. Otherwise a sync updates every static as before, and your main character\'s collection takes the result.',
        pr: 361,
        prTitle: 'feat(api): S2a-1b·1 — plugin syncs match your character and write through one service',
      },
      {
        category: 'improvement',
        title: 'Viewers see farm statuses without totem counts or queue order',
        description:
          'Viewers of a static now see who has a mount, who wants it and how many members could buy it, but not each member\'s totem count or the order of the queue. Members still see every count.',
        pr: 363,
        prTitle: 'feat(api): S2a-1b·2b — every count-carrying read hides counts from viewers and flagged members',
      },
      {
        category: 'improvement',
        title: 'Totem activity on Home now respects who may see totem counts',
        description:
          'The totem activity on Home no longer shows a count that its reader may not see.',
        pr: 363,
        prTitle: 'feat(api): S2a-1b·2b — every count-carrying read hides counts from viewers and flagged members',
      },
      {
        category: 'improvement',
        title: 'You can hide your totem counts from other members',
        description:
          'PUT /api/player/profile now accepts hideCollectionCounts, which hides your totem counts from the other members of your statics, leads and owners included. You always see your own. There is no setting for it on screen yet.',
        pr: 362,
        prTitle: 'feat(db): S2a-1b·2a — legacy mount-farm history becomes character records; the count-privacy flag',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.67',
    date: '2026-10-08T00:00:00Z',
    title: 'Your collection is kept per character',
    items: [
      {
        category: 'improvement',
        title: 'Collection records can be kept per character',
        description:
          'Your collection records can now belong to a character instead of only to your profile, and record who last changed them, how, and when their status and token count last changed. Existing records move to your main character. Nothing changes on screen yet.',
        pr: 348,
        prTitle: 'feat(api): S2a-1a·1 — collection records get a character; partial unique indexes, writer and change-time columns, the drop\'s character',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Collection records resolve to the right character',
        description:
          'The server can now work out which of your characters a static\'s collection progress belongs to: the character on your card in that static, else your main, else your profile. It also has one write path for your collection that records who changed what and when. Nothing changes on screen yet.',
        pr: 349,
        prTitle: 'feat(api): S2a-1a·1b — the record chain and the record door (collection_records service)',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Mount-farm edits, plugin syncs and suggestions use your character\'s record',
        description:
          'Your own mount-farm edits and the plugin\'s collection sync now write your character\'s collection record and note who changed it and how. A static\'s suggested farms and newly tracked farms read each member\'s record for the character on their card in that static. A lead\'s mount-farm edit for someone else no longer changes that member\'s collection.',
        pr: 352,
        prTitle: 'feat(api): S2a-1a·2b — the bridge, the plugin sync and the suggestion and seed reads go through the record',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Collection records have a completeness check',
        description:
          'A test now fails if any server code writes a collection record outside its one write path, or without recording who made the change and how. Nothing changes on screen.',
        pr: 353,
        prTitle: 'feat(api): S2a-1a·2c — the completeness guard for the collection record',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Your collection follows your character',
        description:
          'Your collection is now kept per character; Profile ▸ Collections shows your main.',
        pr: 351,
        prTitle: 'feat(api): S2a-1a·2 — the Hub takes a character; adoption and unlink go through the record door',
      },
      {
        category: 'improvement',
        title: 'Marking a plugin mount as missing now sticks',
        description:
          'Marking a plugin-synced mount as missing in Profile ▸ Collections now sticks until your next plugin sync, in your statics too. Once marked missing, the row is yours until your next sync, so its count input unlocks too.',
        pr: 351,
        prTitle: 'feat(api): S2a-1a·2 — the Hub takes a character; adoption and unlink go through the record door',
      },
      {
        category: 'improvement',
        title: 'Removing a character removes its collection',
        description:
          'Removing a character from your profile permanently removes its collection; removing your last character keeps it on your profile. Changing your main changes which collection Profile ▸ Collections shows.',
        pr: 351,
        prTitle: 'feat(api): S2a-1a·2 — the Hub takes a character; adoption and unlink go through the record door',
      },
      {
        category: 'improvement',
        title: 'Your mounts and totems follow your character',
        description:
          'Your mounts and totems now follow your character into every static you play it in.',
        pr: 357,
        prTitle: 'feat(api): S2a-1a·3 — farm rows read through the character record',
      },
      {
        category: 'improvement',
        title: 'Newly tracked farms start blank',
        description:
          'Newly tracked farms no longer mark everyone as Want; members without a signal start blank.',
        pr: 358,
        prTitle: 'feat(api): S2a-1a·3b — farm row writes go through the row door; a member\'s own status and count',
      },
      {
        category: 'improvement',
        title: 'Members can set their own totem counts',
        description: 'Members can set their own totem counts.',
        pr: 358,
        prTitle: 'feat(api): S2a-1a·3b — farm row writes go through the row door; a member\'s own status and count',
      },
      {
        category: 'fix',
        title: 'Removing a farm drop restores your earlier status',
        description:
          'Removing a farm drop now restores the member\'s earlier status even after a plugin sync.',
        pr: 359,
        prTitle: 'feat(api): S2a-1a·4 — drops record the character; Undo restores after a sync',
      },
      {
        category: 'improvement',
        title: 'Farm drops record the recipient\'s character',
        description: 'Farm drops record the recipient\'s character.',
        pr: 359,
        prTitle: 'feat(api): S2a-1a·4 — drops record the character; Undo restores after a sync',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.66',
    date: '2026-10-07T20:00:00Z',
    title: 'Deleting a farm asks first',
    items: [
      {
        category: 'fix',
        title: 'Deleting a farm asks for confirmation',
        description:
          'In Settings → Goals & Farms → Farms, the trash button now opens a "Delete Farm" confirmation that names the farm, instead of deleting it on one click. Keyboard users can see the button when it has focus, and screen readers announce which farm it deletes.',
        pr: 355,
        prTitle: 'fix(ui): W0 DEL-1 — the farm delete asks first; the V2 session modal shows what Discord will do',
      },
      {
        category: 'fix',
        title: 'Easier-to-read label in the Discord Delivery block',
        description:
          'The "Per-event controls" label in the session form\'s Discord Delivery block is no longer smaller than the rest of the form text.',
        pr: 355,
        prTitle: 'fix(ui): W0 DEL-1 — the farm delete asks first; the V2 session modal shows what Discord will do',
      },
      {
        category: 'improvement',
        title: 'V2 preview: the session form shows what Discord will do',
        description:
          'V2 preview: creating or editing a session now shows the same Discord Delivery block as the classic Schedule, so leads can see whether the session will mirror to Discord Events and which reminders will send, or what to connect first.',
        pr: 355,
        prTitle: 'fix(ui): W0 DEL-1 — the farm delete asks first; the V2 session modal shows what Discord will do',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.65',
    date: '2026-10-01T21:10:03Z',
    title: 'Buttons match what your role can do',
    items: [
      {
        category: 'fix',
        title: 'No Track button for members who can\'t create farms',
        description:
          'In Goals & Farms\' catalog, the Track button now shows only to owners and leads, who can create a farm goal. Members and viewers no longer see a button that always failed.',
        pr: 350,
        prTitle: 'fix(ui): W0 ROLE-1 — hide what a role can\'t use on Home, Roster, Loot and Tracking',
      },
      {
        category: 'improvement',
        title: 'V2 preview: lead-only controls are hidden, not greyed out',
        description:
          'V2 preview: members, viewers and visitors no longer see disabled lead controls on Home, Roster, Loot and Tracking. Add player, Reorder and the card menu\'s lead items are hidden, seat and BiS-source chips on other players\' cards are plain labels, a member\'s own books row is read-only until member book logging ships, Home offers "View loot priority" and "View schedule" instead of lead actions, and Take Ownership needs a membership.',
        pr: 350,
        prTitle: 'fix(ui): W0 ROLE-1 — hide what a role can\'t use on Home, Roster, Loot and Tracking',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.64',
    date: '2026-10-01T17:34:00Z',
    title: 'Member accounts stay inside the static',
    items: [
      {
        category: 'improvement',
        title: 'Members\' Discord accounts are hidden from non-members',
        description:
          'Someone who isn\'t a member of a public static (signed out, or signed in to another account) no longer receives members\' Discord usernames, IDs, avatars or display names from the static\'s pages or API. The one exception is the contact a lead publishes in the static\'s Finder listing, shown only while the listing is live. The roster, gear and loot history stay viewable by share code as before, and members, viewers and site admins see what they saw before.',
        link: { href: '/docs/privacy', label: 'Privacy' },
        pr: 347,
        prTitle: 'fix(api,ui): W0 GUEST-2 — member identity off every guest-reachable read; guest Tracking, Plugin and More',
      },
      {
        category: 'improvement',
        title: 'API responses for non-members leave out member accounts',
        description:
          'For a caller who is neither a member of the static nor a site admin, the tier and players endpoints return linkedUser as null, GET /members returns each member\'s user as null, GET /linked-players returns an empty list, the loot, page and material logs return createdByUsername as null, and the static lookups leave the recruiting contact out of settings.discovery unless the static is listed in the Finder. API keys of members get the same responses as before.',
        link: { href: '/docs/api', label: 'API docs' },
        pr: 347,
        prTitle: 'fix(api,ui): W0 GUEST-2 — member identity off every guest-reachable read; guest Tracking, Plugin and More',
      },
      {
        category: 'improvement',
        title: 'Clearer pages for visitors who aren\'t members',
        description:
          'Goals & Farms shows one members-only card instead of empty panels, claimed player cards no longer say who claimed them, the Plugin page asks you to log in before managing API keys, and More no longer offers Settings or Integrations to signed-out visitors.',
        pr: 347,
        prTitle: 'fix(api,ui): W0 GUEST-2 — member identity off every guest-reachable read; guest Tracking, Plugin and More',
      },
      {
        category: 'improvement',
        title: 'V2 preview: one members-only card on Tracking and Schedule',
        description:
          'V2 preview: Tracking shows the members-only card to non-members, and Schedule\'s card uses the same component, with Log in as the card\'s action.',
        pr: 347,
        prTitle: 'fix(api,ui): W0 GUEST-2 — member identity off every guest-reachable read; guest Tracking, Plugin and More',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.63',
    date: '2026-10-01T14:40:00Z',
    title: 'Loot, books and farm drops record how they were logged',
    items: [
      {
        category: 'improvement',
        title: 'Loot, materials and books record how they were logged',
        description:
          'New loot, material and book entries now record whether they came from the website or an API key such as the plugin\'s, and which key, whose card they were logged for, which character, and whether it was picked or filled in as the main. Nothing changes on screen yet, and older entries stay unmarked.',
        pr: 345,
        prTitle: 'feat(api): W0 PROV-1 — loot, material and book writes record how, which key, whose card and which character (HS-36)',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Farm drops record how they were logged',
        description:
          'New farm-drop entries now record whether they came from the website or an API key such as the plugin\'s, and which key. Nothing changes on screen yet, and older entries stay unmarked.',
        pr: 346,
        prTitle: 'feat(api): W0 PROV-1 — farm drops record how and which key; the provenance completeness guard',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.62',
    date: '2026-10-01T14:00:00Z',
    title: 'Static lookup API change for non-members',
    items: [
      {
        category: 'improvement',
        title: 'Static lookups leave out member accounts for non-members',
        description:
          'The API endpoints that look up a static by share code or by ID (GET /api/static-groups/by-code/{shareCode} and GET /api/static-groups/{id}) now return owner and each member\'s user as null when the caller isn\'t a member of the static. Members, viewers and admins, and their API keys, get the same response as before. The API docs describe the change.',
        link: { href: '/docs/api', label: 'API docs' },
        pr: 343,
        prTitle: 'fix(api,v2): W0 — guest top bar and Schedule card, the /api/auth/session bootstrap, member identity off by-code (GUEST-1)',
      },
      {
        category: 'fix',
        title: 'Signed-out visitors no longer log failed sign-in checks',
        description:
          'Signed-out visitors no longer trigger failed sign-in checks on every page load: the app asks a new `/api/auth/session` probe, which always answers, before it tries a refresh.',
        pr: 343,
        prTitle: 'fix(api,v2): W0 — guest top bar and Schedule card, the /api/auth/session bootstrap, member identity off by-code (GUEST-1)',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'V2 preview: guests get Log in and a members-only Schedule',
        description:
          'V2 preview: at a static, guests see Log in instead of the bell and settings gear, Open Settings leaves their command palette, and Schedule shows one members-only card instead of empty sessions and availability.',
        pr: 343,
        prTitle: 'fix(api,v2): W0 — guest top bar and Schedule card, the /api/auth/session bootstrap, member identity off by-code (GUEST-1)',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.61',
    date: '2026-10-01T13:00:00Z',
    title: 'Viewers can no longer duplicate a static',
    items: [
      {
        category: 'fix',
        title: 'Viewers can no longer duplicate a static',
        description:
          'A static\'s viewers no longer see Duplicate Static in My Statics, and the server refuses a duplicate request from a viewer. Statics you\'re only linked to through a card no longer offer it either, since the server never allowed that copy. Members, leads and owners can still duplicate.',
        pr: 344,
        prTitle: 'fix(api,ui): W0 AUTHZ-2 — viewers can\'t duplicate a static; every AUTHZ row probed (#331, #333)',
      },
    ],
  },
  {
    version: '2.1.60',
    date: '2026-10-01T03:00:00Z',
    title: 'Viewer write checks on weapon priorities and character registrations',
    items: [
      {
        category: 'fix',
        title: 'Viewers can\'t edit weapon priorities or character registrations',
        description:
          'The server now refuses a viewer who edits weapon priorities or character registrations on a card linked to them, matching what the app already refused. Found by the new authorization table, which lists every route that changes data with the minimum role it needs.',
        pr: 332,
        prTitle: 'fix(api): P0b — AUTHZ route table, role probes, plugin contract and two viewer gates (AUTHZ)',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.59',
    date: '2026-10-01T00:30:00Z',
    title: 'Farm drop and viewer write rules',
    items: [
      {
        category: 'fix',
        title: 'Only leads and owners can log a farm drop for someone else',
        description:
          'Viewers can no longer log farm drops. Members log drops only for themselves, and leads and owners can log a drop for any member of the static. A viewer can no longer be picked as a drop recipient.',
        pr: 329,
        prTitle: 'fix(api): P0a — farm-drop rules, drop delete and the viewer write gaps (SEC-1)',
      },
      {
        category: 'fix',
        title: 'A wrongly logged farm drop can be deleted',
        description:
          'A lead, an owner or the member who logged a drop can now delete it from the drop history, after a confirmation. If it was the recipient\'s only drop, their previous progress (Need or Want) comes back.',
        pr: 329,
        prTitle: 'fix(api): P0a — farm-drop rules, drop delete and the viewer write gaps (SEC-1)',
      },
      {
        category: 'improvement',
        title: 'Farm and claim controls are hidden from viewers',
        description:
          'Viewers no longer see Log Drop, their own farm status or Take Ownership, since they can\'t use them. When you log a drop, the recipient list offers only yourself unless you are a lead or owner, and never a viewer.',
        pr: 330,
        prTitle: 'fix(ui): P0a — hide farm and claim controls from viewers, delete a farm drop (SEC-1)',
      },
      {
        category: 'fix',
        title: 'Viewers can no longer claim player cards or track farms',
        description:
          'Viewers can no longer claim player cards, write their own farm progress or update mount-farm progress, and marking a split run cleared now requires membership in the static. A viewer can still release a card they already hold.',
        pr: 329,
        prTitle: 'fix(api): P0a — farm-drop rules, drop delete and the viewer write gaps (SEC-1)',
      },
    ],
  },
  {
    version: '2.1.58',
    date: '2026-09-30T23:30:00Z',
    title: 'Schedule: one card per series, and one error for a denied RSVP (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'Schedule shows one card per recurring series and one message for a denied RSVP',
        description:
          'V2 preview: the schedule shows one card per recurring series instead of one per occurrence, past sessions read Played with their date, and a recurring card notes that an RSVP applies to every week. A denied RSVP now shows a single error message instead of two.',
        pr: 328,
        prTitle: 'fix(v2): P0d — one card per recurring series, Played state, one RSVP error (RSVP-0, #324)',
        internal: true,
      },
    ],
    internal: true,
  },
  {
    version: '2.1.57',
    date: '2026-09-30T18:00:00Z',
    title: 'Log Week respects what is already logged',
    items: [
      {
        category: 'fix',
        title: 'Log Week skips slots already logged that week',
        description:
          'Log Week no longer suggests loot for slots already logged that week: they show as logged and aren\'t sent again, and its suggestions now match the loot priority queues.',
        pr: 327,
        prTitle: 'fix(loot): P0c — Log Week locks already-logged slots and ranks like Queues (LOG-1)',
      },
    ],
  },
  {
    version: '2.1.56',
    date: '2026-09-30T12:00:00Z',
    title: 'Safer View As, and a roadmap cleanup',
    items: [
      {
        category: 'fix',
        title: 'Site admins can no longer delete a static while viewing as another user',
        description:
          'While a site admin is viewing a static as another user, they can no longer delete the static or remove the member they are viewing as. The Delete Static button is hidden in that mode, and the server refuses both actions. Everything else in View As works as before.',
        pr: 323,
        prTitle: 'fix(view-as): P1 — refuse static delete under View As, Home schedule link, roadmap cleanup',
      },
      {
        category: 'fix',
        title: 'The roadmap lists mobile as planned for the new interface',
        description:
          'The roadmap now shows the mobile phase as planned for the new interface instead of in progress, and the known issue about large component files, which no longer applies, is gone.',
        link: { href: '/docs/roadmap', label: 'View the roadmap' },
        pr: 323,
        prTitle: 'fix(view-as): P1 — refuse static delete under View As, Home schedule link, roadmap cleanup',
      },
      {
        category: 'improvement',
        title: 'Home links to the schedule and reports a failed RSVP',
        description:
          'The next-session card on the new Home now has a View schedule link, and an RSVP that fails to save shows an error instead of failing silently.',
        pr: 323,
        prTitle: 'fix(view-as): P1 — refuse static delete under View As, Home schedule link, roadmap cleanup',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.55',
    date: '2026-09-30T07:00:00Z',
    title: 'Broken static links show a clear page',
    items: [
      {
        category: 'fix',
        title: 'A broken static link shows "Static Not Found"',
        description:
          'Opening a link to a static that doesn\'t exist showed a bare error, and following one from another static left that static on screen under the wrong link. Both now show "Static Not Found", with a button back to your statics. A private static opened from another static now shows its own page instead of the one you came from.',
        pr: 322,
        prTitle: 'fix(v1): broken static links reach Static Not Found in both shells (V1B item 1)',
      },
    ],
  },
  {
    version: '2.1.54',
    date: '2026-09-30T06:00:00Z',
    title: 'The roadmap page catches up',
    items: [
      {
        category: 'fix',
        title: 'The roadmap page shows what has already shipped',
        description:
          'The roadmap page had fallen behind. The static dashboard is now marked complete. The notification inbox (applications, suggestion votes and webhook failures) and its read state are shown as done; roster, session and announcement notifications stay planned. Discord server linking with event sync and multiple BiS targets per job are marked as shipped, with the rest of those phases still planned. The summary now counts 4 static roles and 3 BiS import sources.',
        link: { href: '/docs/roadmap', label: 'View the roadmap' },
        pr: 320,
        prTitle: 'docs: canonical redesign state + definition of done; stale status and roadmap page fixed',
      },
    ],
  },
  {
    version: '2.1.53',
    date: '2026-09-30T05:15:00Z',
    title: 'Plugin game ID imports now save',
    items: [
      {
        category: 'fix',
        title: 'Plugin collection sync can match more mounts and tokens',
        description:
          'Game IDs that site admins import with the plugin ID resolver were reported as saved but never stored, so collection sync could not match those mounts and tokens. Imports now save, and each import is recorded in the admin action log. Plugin users: after the next import, syncing from the plugin can mark more mounts as owned and count more tokens on collection goals. Nothing changes in the plugin itself.',
        pr: 319,
        prTitle: 'fix(catalog): import-verified-ids commits and records catalog.ids_imported',
      },
    ],
  },
  {
    version: '2.1.52',
    date: '2026-09-30T04:59:00Z',
    title: 'Admin action log disclosure and an ownership transfer fix',
    items: [
      {
        category: 'improvement',
        title: 'The privacy page describes the new admin action log',
        description:
          'The privacy page now lists the admin action log: a record of administrative and destructive actions (who acted, when, and what changed) that only site admins can see. It records actions, not browsing, and never IP addresses, browser details or secrets such as webhook URLs or tokens.',
        link: { href: '/docs/privacy', label: 'Read the privacy page' },
        pr: 318,
        prTitle: 'feat(v2): AD1b-B — admin Logs API and privacy disclosure',
      },
      {
        category: 'fix',
        title: 'Transferring ownership of a static no longer shows an error',
        description:
          'Transferring ownership of a static went through, but the server answered with an error, so the app reported a failure. The transfer now confirms normally.',
        pr: 317,
        prTitle: 'feat(v2): AD1b-A — admin_override seam and wave-1 audit emits',
      },
      {
        category: 'improvement',
        title: 'Admin and destructive actions are written to the audit log',
        description:
          'Admin V2 plumbing: error reviews, catalog sync and seed, admin player assignment, static update/delete/duplicate/ownership transfer, member add/remove/role change, tier and player delete, and week revert each write an audit row, marked admin_override when access came only from admin status. Webhook secrets and tokens never enter a row. Also fixes the admin catalog sync reporting synced_from_api=false after a successful sync.',
        pr: 317,
        prTitle: 'feat(v2): AD1b-A — admin_override seam and wave-1 audit emits',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Admins can read the audit log through the API',
        description:
          'Admin V2 plumbing: GET /api/admin/logs (browser sign-in only; API keys get 403) lists audit rows newest first, filtered by actor, target, static, credential, action prefix and a from-inclusive / to-exclusive time range, 50 rows a page up to 100. The admin UI for it comes in a later update.',
        pr: 318,
        prTitle: 'feat(v2): AD1b-B — admin Logs API and privacy disclosure',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.51',
    date: '2026-09-28T18:00:00Z',
    title: 'Closed and paused listings stop taking requests',
    items: [
      {
        category: 'fix',
        title: 'Closed and paused listings leave the Static Finder and stop new join requests',
        description:
          'Closed and paused listings now leave the Static Finder and stop new join requests, and the join banner says so; the recruitment overview labels Selective and Paused correctly; an applicant under review can no longer send a second request. The Static Finder\'s Closed filter now finds nothing, because closed listings are hidden.',
        pr: 313,
        prTitle: 'feat(v2): RH1a — listing status enforcement, applicant fit, overview item',
      },
      {
        category: 'improvement',
        title: 'Join-request responses carry an applicant fit field',
        description:
          'V2 preview plumbing: join-request responses carry a `fit` field (null unless requested). GET /api/static-groups/{id}/join-requests?fit=true computes each waiting applicant\'s Static Finder fit against the listing, and the Player Hub overview gains a join_requests item for statics you lead.',
        pr: 313,
        prTitle: 'feat(v2): RH1a — listing status enforcement, applicant fit, overview item',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'The Recruiting home gets its own V2 route',
        description:
          'V2 preview plumbing: /group/{code}/recruit renders the Recruiting page frame — a status select in the header, Applicants / Listing / Invites tabs synced to ?rtab=, and a manager-only guard — and every "open Settings → Recruitment" control in V2 lands on that route instead of the dock, while V1 redirects the path back to the static. The Listing and Invites tabs still hand off to Settings → Recruitment until the next update.',
        pr: 314,
        prTitle: 'feat(v2): RH1b — recruit route, page frame and the settings seam',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'The Recruiting home gets an Applicants tab',
        description:
          'V2 preview plumbing: the Recruiting page\'s Applicants tab lists pending and under-review requests with their live Static Finder fit (reasons in the static\'s own clock), the applicant\'s message, availability and Discord, one-click Accept, a double-click Decline, Mark under review, and "Full details" opening the existing review dossier; resolved requests sit behind a collapsed toggle, and each listing state (off, paused, closed, no listing) gets its own empty-state message.',
        pr: 315,
        prTitle: 'feat(v2): RH1c — Applicants tab',
        internal: true,
      },
      {
        category: 'improvement',
        title: 'The Recruiting home gets Listing and Invites tabs',
        description:
          'V2 preview plumbing: the Recruiting page\'s Listing tab is a slim Live/Hidden status card over the existing listing editor, and its Invites tab lists, creates, copies and revokes invitations directly — both replace the "use Settings → Recruitment for now" placeholder. The V2 Settings dock no longer shows a Recruitment tab; every opener now lands on the route instead.',
        pr: 316,
        prTitle: 'feat(v2): RH1d — Listing and Invites tabs, dock hides Recruitment',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.50',
    date: '2026-09-27T23:00:00Z',
    title: 'Static Finder — SF1c cards, join and entry points (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Static Finder cards get reasons, tags, and a join flow',
        description:
          'V2 preview: each Static Finder card now shows why it fits (role, schedule, goals, comms, and BiS reasons, plus a "Your time:" line when your typical week isn\'t set), the static\'s Looking For tags, a Copy link and View static, and Request to join with pending/accepted/declined states. Signed-in viewers missing a typical week or jobs see a nudge to the Hub, and static leads see a "Leading a static?" row to post their own listing.',
        pr: 311,
        prTitle: 'feat(v2): SF1c — Static Finder cards, join and entry points',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.49',
    date: '2026-09-27T22:00:00Z',
    title: 'Static Finder — SF1b page frame (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'The Static Finder gets its own V2 page',
        description:
          'V2 preview plumbing: under V2 chrome, /discover now renders a native Static Finder frame — filters (content, role, schedule fit, vibe, and V1\'s data center/server/timezone/language/job/status), a match summary with a sort select, loading/empty/error states and minimal result cards. V1\'s Discover page is unchanged everywhere else, and guests reach a reduced branch with a plain listing count and no fit filters.',
        pr: 310,
        prTitle: 'feat(v2): SF1b — Static Finder page frame and query hook',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.48',
    date: '2026-09-27T20:00:00Z',
    title: 'Recruitment auto-fill uses your static\'s timezone',
    items: [
      {
        category: 'fix',
        title: 'Recruitment auto-fill suggests your static\'s local raid days and times',
        description:
          'Auto-fill on the recruitment listing used to read your session times in UTC, so a Thursday 7 pm New York raid was suggested as Friday midnight. It now suggests the day and time in your static\'s own timezone. Listings you already saved are unchanged.',
        pr: 309,
        prTitle: 'feat(v2): SF1a — Static Finder fit engine and API (fitV2)',
      },
      {
        category: 'feature',
        title: 'Discovery API gains the Static Finder fit engine (fitV2)',
        description:
          'V2 preview plumbing: GET /api/discovery/statics accepts fitV2, asRole, dayGroup, viewerTz and sort=best, and answers with a per-night schedule fit in the viewer\'s zone, a role fit from the listing\'s recruiting roles, a tier with reason rows, fit counts and the viewer\'s main job. V1 requests keep every existing field and value (golden test); the three new fields (fitV2, fitCounts, viewer) are nullable and V1 ignores them.',
        pr: 309,
        prTitle: 'feat(v2): SF1a — Static Finder fit engine and API (fitV2)',
        internal: true,
      },
    ],
  },
  {
    version: '2.1.47',
    date: '2026-09-27T17:10:00Z',
    title: 'Test runs pinned to UTC',
    items: [
      {
        category: 'improvement',
        title: 'Frontend tests run in UTC on every machine',
        description:
          'The test runner now pins its timezone to UTC, so timezone-sensitive schedule tests behave the same locally as in CI.',
        pr: 307,
        prTitle: 'chore: Stage 3 housekeeping — stacked-PR restack fallback, TZ-pinned vitest',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.46',
    date: '2026-09-27T14:10:00Z',
    title: 'Player Hub — PH3c out-of-date BiS (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Needs you spots an out-of-date BiS',
        description:
          'V2 preview: the Hub\'s Needs you card now tells you when loot has been logged to your character in a static since you last updated your BiS set for that job, with a Review BiS button that opens your Characters & gear tab.',
        pr: 306,
        prTitle: 'feat(v2): PH3c — Needs you flags an out-of-date BiS set',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.45',
    date: '2026-09-27T14:00:00Z',
    title: 'Player Hub — PH3b availability pipe (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Your typical week fills every static\'s schedule',
        description:
          'V2 preview: a static\'s availability heatmap and Best Times now count each member\'s typical week from their profile for any week they haven\'t painted, shown at the right day and time for your timezone. A week painted in the schedule still wins, and the legacy schedule is unchanged.',
        pr: 305,
        prTitle: 'feat(v2): PH3b — availability pipe frontend: your typical week fills every static\'s schedule',
      },
      {
        category: 'improvement',
        title: 'The Hub says where your typical week goes',
        description:
          'V2 preview: the Hub\'s Availability tab and its Overview card now explain that your typical week fills the schedule of every static you raid with unless you paint a week there.',
        pr: 305,
        prTitle: 'feat(v2): PH3b — availability pipe frontend: your typical week fills every static\'s schedule',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.44',
    date: '2026-09-27T12:00:00Z',
    title: 'Player Hub — PH3a availability pipe (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'Your typical week can reach every static\'s schedule',
        description:
          'V2 preview groundwork: a static\'s schedule can now fill each member\'s unpainted days from the typical week they set on their profile, converted to the right day and time for their timezone. A week painted in the schedule still wins. Nothing changes on screen yet.',
        pr: 304,
        prTitle: 'feat(v2): PH3a — availability pipe backend: personal templates layered behind include_templates',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.43',
    date: '2026-09-27T00:00:00Z',
    title: 'Long-running recurring sessions keep their Discord event',
    items: [
      {
        category: 'fix',
        title: 'Recurring statics keep syncing to Discord long-term',
        description:
          'A recurring static session running for many months (roughly 20+ weeks for a 3x/week schedule, or 60+ days daily) could stop finding its next occurrence, so its Discord event mirror silently fell back to one-off events instead of staying a single recurring event. Long-running series now keep syncing correctly.',
        pr: 290,
        prTitle: 'fix(schedule): recurring sessions keep a next occurrence past 60 occurrences',
      },
    ],
  },
  {
    version: '2.1.42',
    date: '2026-09-26T21:20:00Z',
    title: 'Player Hub — PH2c Needs you (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Needs you, across your statics',
        description:
          'V2 preview: the Hub\'s Overview opens with a Needs you card listing sessions in the next 7 days you haven\'t answered and loot you\'re first in line for this week, each with a button into that static.',
        pr: 288,
        prTitle: 'feat(v2): PH2c — Player Hub "Needs you" card and static-row summary',
      },
      {
        category: 'improvement',
        title: 'Your statics show where each one stands',
        description:
          'V2 preview: each static on the Hub\'s Overview now shows its current tier, next session, floors cleared this week and share of BiS slots filled.',
        pr: 288,
        prTitle: 'feat(v2): PH2c — Player Hub "Needs you" card and static-row summary',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.41',
    date: '2026-09-26T21:10:00Z',
    title: 'Player Hub — PH2b what needs you (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'The overview finds what needs you',
        description:
          'V2 preview groundwork: the overview now lists sessions in the next 7 days you haven\'t answered and this week\'s drops you\'re first in line for, ranked the way the Loot tab ranks them. Nothing changes on screen yet.',
        pr: 287,
        prTitle: 'feat(v2): PH2b — player overview action items: rsvp_pending and loot_priority',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.40',
    date: '2026-09-26T21:00:00Z',
    title: 'Player Hub — PH2a overview endpoint (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'One overview of your statics',
        description:
          'V2 preview groundwork: a new overview gathers, for each static you belong to, its current tier, next session, floors cleared this week and average BiS. Nothing changes on screen yet.',
        pr: 286,
        prTitle: 'feat(v2): PH2a — player overview endpoint: static summaries, membership scoping, loot-context helper move',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.39',
    date: '2026-09-26T06:50:00Z',
    title: 'Player Hub — PH1c rail portrait and breadcrumb (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'Your portrait opens the Player Hub',
        description:
          'V2 preview: the rail\'s first button is now your main character\'s portrait (or initials) instead of a Home icon, and the top bar reads "You › {character}" on the Hub.',
        pr: 282,
        prTitle: 'feat(v2): PH1c — Player Hub rail portrait and breadcrumb',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.38',
    date: '2026-09-26T06:40:00Z',
    title: 'Player Hub — PH1b Overview (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Player Hub Overview: your statics at a glance',
        description:
          'V2 preview: the Hub\'s Overview lists your statics with your role and member count, an Enter button, and a menu to open, copy, duplicate, configure or delete each one — plus Create a static and Find a static. Beside it: your characters, your availability, and the next profile setup step.',
        pr: 281,
        prTitle: 'feat(v2): PH1b — Player Hub Overview: your statics, characters, availability, setup',
      },
      {
        category: 'improvement',
        title: 'Suggested farms move to Tracking',
        description:
          'V2 preview: collection farms detected from your latest sync now show at the top of the Tracking tab.',
        pr: 281,
        prTitle: 'feat(v2): PH1b — Player Hub Overview: your statics, characters, availability, setup',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.37',
    date: '2026-09-26T06:30:00Z',
    title: 'Player Hub — PH1a shell and tabs (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Player Hub gets one navigation column and five tabs',
        description:
          'V2 preview: your Player Hub drops its second sidebar. It opens with your character header and five tabs — Overview, Characters & gear, Availability, Tracking and Sharing — and every old link lands on the right tab. /dashboard now opens the Hub.',
        pr: 280,
        prTitle: 'feat(v2): PH1a — Player Hub shell: V1-neutral seam, five tabs, legacy redirects, identity header',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.36',
    date: '2026-09-26T00:00:00Z',
    title: 'Phase E visual polish — E2b roster card header (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'Roster card headers fit on one line',
        description:
          'V2 preview: each roster card\'s header is one line: the name truncates first (hover for the full name), a tank\'s role and position share one chip, SUB and weapon-priority tags move under the name, and Change Job lives in the card menu. The job badge no longer covers the avatar initials.',
        pr: 277,
        prTitle: 'feat(v2): E2b — roster card header on one line (2b), job badge, shared BiS progress',
      },
      {
        category: 'fix',
        title: 'Board and cards agree on BiS progress',
        description:
          'V2 preview: the Board\'s per-player BiS number and color now use the same count as the roster card.',
        pr: 277,
        prTitle: 'feat(v2): E2b — roster card header on one line (2b), job badge, shared BiS progress',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.35',
    date: '2026-09-25T23:00:00Z',
    title: 'Phase E visual polish — E2a (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'A calmer Home layout',
        description:
          'V2 preview: Home lays both rows on one grid, Roster readiness and Loot fairness share one flat stat style, the readiness stat reads "At full BiS", and Most / Fewest are two labelled lines.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
      {
        category: 'improvement',
        title: 'Clearer next-session card',
        description:
          'V2 preview: each member\'s RSVP mark sits right after their name, and the "your time" line appears only when your time zone differs from the session\'s.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
      {
        category: 'fix',
        title: 'Loot adjustments survive a partial failure',
        description:
          'V2 preview: if some adjustments fail to save, the dialog stays open with your edits and one error message; substitutes can now get adjustments in their own group.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
      {
        category: 'improvement',
        title: 'Loot picker and Book deletes explain themselves',
        description:
          'V2 preview: the recipient picker says when your selected player is hidden by the search, and deleting a Book entry offers to revert the gear, checked by default.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.34',
    date: '2026-09-25T22:00:00Z',
    title: 'Readability fixes',
    items: [
      {
        category: 'fix',
        title: 'Easier-to-read secondary text in light mode',
        description:
          'Muted text in the light theme is a little darker, so it now meets the WCAG AA contrast minimum on every light surface.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
      {
        category: 'fix',
        title: 'Larger "Current" tier badge',
        description:
          'The "Current" badge in the tier selector is now 12 px, matching the app\'s minimum text size.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
      {
        category: 'fix',
        title: 'Static Finder lines up with the rest of the app',
        description:
          'Static Finder is now left-aligned like every other page instead of centered on wide screens.',
        pr: 276,
        prTitle: 'feat(v2): E2a — visual polish: session card, heading outline, Home levers, V1 readability fixes, loot fixes',
      },
    ],
  },
  {
    version: '2.1.33',
    date: '2026-09-25T18:00:00Z',
    title: 'Phase E mechanical polish — E1 (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'The Roster Board works from the keyboard',
        description:
          'V2 preview: the Board is now a single tab stop — arrow keys move between gear cells and Space or Enter toggles the focused one, so keyboard users no longer tab through every cell.',
        pr: 275,
        prTitle: 'feat(v2): E1 — Phase E mechanical polish: board roving focus, palette combobox, loot/books a11y and copy, home/schedule copy',
      },
      {
        category: 'improvement',
        title: 'Arrow keys in the command palette',
        description:
          'V2 preview: the command palette highlights a result as you type; the arrow keys move the highlight and Enter runs it. Its shortcut label reads ⌘K on a Mac and Ctrl+K elsewhere.',
        pr: 275,
        prTitle: 'feat(v2): E1 — Phase E mechanical polish: board roving focus, palette combobox, loot/books a11y and copy, home/schedule copy',
      },
      {
        category: 'improvement',
        title: 'Clearer loot and books labels',
        description:
          'V2 preview: the loot picker says "raid drop" only when the method is a drop, long names in priority chips truncate with a tooltip, every Books balance button has a screen-reader name, augment rows use slot names ("R. Ring"), and the fairness card shows an empty state when a static has no main roster.',
        pr: 275,
        prTitle: 'feat(v2): E1 — Phase E mechanical polish: board roving focus, palette combobox, loot/books a11y and copy, home/schedule copy',
      },
      {
        category: 'fix',
        title: 'Home and Schedule say what they mean',
        description:
          'V2 preview: the next-session card shows the session\'s own title under "Next session", the mount-farm card reads "Mount farm", manager heatmap cells list who is free, and a missing static reads "Static Not Found".',
        pr: 275,
        prTitle: 'feat(v2): E1 — Phase E mechanical polish: board roving focus, palette combobox, loot/books a11y and copy, home/schedule copy',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.32',
    date: '2026-09-25T14:00:00Z',
    title: 'Phase D carry-outs — DC (v2 preview)',
    items: [
      {
        category: 'fix',
        title: 'Editing a material entry keeps its recorded slot',
        description:
          'V2 preview: in the material edit dialog, switching the recipient or the material away and back now restores the entry\'s recorded slot (or tome-weapon augment) instead of picking a fresh one, so saving no longer silently moves the augment to a different slot.',
        pr: 274,
        prTitle: 'fix(v2): DC — Phase D carry-outs: edit-door slot restore, week-1 roster jumps, a11y lint mapping, orphan cleanup',
      },
      {
        category: 'fix',
        title: 'Roster jumps land on the Log in a tier\'s first week',
        description:
          'V2 preview: jumping from a roster card to a drop now opens the Log when the tier is genuinely on week 1, instead of falling back to History — the app now records which tier the week clock was loaded for.',
        pr: 274,
        prTitle: 'fix(v2): DC — Phase D carry-outs: edit-door slot restore, week-1 roster jumps, a11y lint mapping, orphan cleanup',
      },
      {
        category: 'improvement',
        title: 'Accessibility lint follows the upstream rule set',
        description:
          'The jsx-a11y lint rules now keep their upstream settings: rules that are off upstream stay off and each rule keeps its options, which removes 81 false-positive warnings.',
        pr: 274,
        prTitle: 'fix(v2): DC — Phase D carry-outs: edit-door slot restore, week-1 roster jumps, a11y lint mapping, orphan cleanup',
      },
      {
        category: 'improvement',
        title: 'Unused history panels removed',
        description:
          'Three unused history panels were deleted and the type-only tests renamed so the dead-code check counts them; unused files drop from 15 to 8.',
        pr: 274,
        prTitle: 'fix(v2): DC — Phase D carry-outs: edit-door slot restore, week-1 roster jumps, a11y lint mapping, orphan cleanup',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.31',
    date: '2026-09-25T11:00:00Z',
    title: 'Phase D slice D14b — close-out (v2 preview)',
    items: [
      {
        category: 'fix',
        title: 'Hiding substitutes in the new Roster no longer touches the classic layout',
        description:
          'V2 preview: the new Roster\'s Show subs toggle keeps its own setting and reads the classic layout\'s setting only as a starting point, so flipping it in one layout no longer flips the other.',
        pr: 273,
        prTitle: 'feat(v2): D14b — Phase D close-out: v2-roster-hide-subs, DoD-2 enumeration, DoD sweep, write-back',
      },
      {
        category: 'improvement',
        title: 'One loot logging model, pinned by a test',
        description:
          'A test enumerates every place the new Loot screen (and the history dialogs it opens) logs a drop, a material or a book change, tagged by which layout reaches it, so a new call site fails the tests until it is recorded. The dead-code baseline stays at main\'s counts.',
        pr: 273,
        prTitle: 'feat(v2): D14b — Phase D close-out: v2-roster-hide-subs, DoD-2 enumeration, DoD sweep, write-back',
      },
      {
        category: 'improvement',
        title: 'Phase D closed out in the docs',
        description:
          'Every Phase D ruling was walked in the running app or, where no screen exists for it, recorded in the docs, and the parity matrix, the loot design and plan, the roadmap and the project guide now record Phase D as complete except D-18 (no Progress tab yet).',
        pr: 273,
        prTitle: 'feat(v2): D14b — Phase D close-out: v2-roster-hide-subs, DoD-2 enumeration, DoD sweep, write-back',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.30',
    date: '2026-09-25T08:00:00Z',
    title: 'Phase D slice D14a — fairness on Home, loot shortcuts, truthful shortcut help (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Loot fairness moves to the static Home page',
        description:
          'V2 preview: the tier-wide loot fairness read (drops this tier, most/fewest, distribution, this week) leaves the Loot History view and sits at the top of Home\'s side column, next to the Team Summary. Anyone who can view the static sees it, as they could on History.',
        pr: 272,
        prTitle: 'feat(v2): D14a — fairness on Home, v2 loot shortcuts, shell-aware shortcut help (R-40, R-42)',
      },
      {
        category: 'feature',
        title: 'Loot keyboard shortcuts work in the new layout',
        description:
          'V2 preview: Alt+L logs a drop and Alt+U logs a material from any Loot view; on the Log, Alt+← / Alt+→ step the week and Alt+B marks a floor cleared. Shortcuts pause while a dialog is open.',
        pr: 272,
        prTitle: 'feat(v2): D14a — fairness on Home, v2 loot shortcuts, shell-aware shortcut help (R-40, R-42)',
      },
      {
        category: 'fix',
        title: 'The shortcut list only shows shortcuts that work',
        description:
          'V2 preview: the Shift+? help and the command palette now list exactly the shortcuts the new layout supports, with where each one works. The classic layout\'s shortcut list is unchanged.',
        pr: 272,
        prTitle: 'feat(v2): D14a — fairness on Home, v2 loot shortcuts, shell-aware shortcut help (R-40, R-42)',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.29',
    date: '2026-09-23T15:50:00Z',
    title: 'Phase D slice D13 — Team Summary restored on static Home (v2 preview)',
    items: [
      {
        category: 'feature',
        title: 'Team Summary is back, on the static Home page',
        description:
          'V2 preview: the per-player Team Summary from the classic Summary tab returns as a Home module — gear progress, books I–IV and upgrade materials as have/needed, Main/Alt/Sub chips with a "Mains only" filter, the four totals tiles and the Team Total row. A parity test renders it beside the classic table from the same data and requires every number to match. Shown to static members; the phone layout comes with the dedicated mobile pass.',
        pr: 271,
        prTitle: 'feat(v2): D13 — Team Summary restored on static Home (D-42)',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.28',
    date: '2026-09-23T10:00:00Z',
    title: 'Phase D slice D12 — the jumps: slot-level Alt+Click destinations (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'Alt+Click jumps now land on the gear slot itself, in both directions',
        description:
          'V2 preview: jumping from a Log grid cell or a History row to the player who received it now lands on that item\'s row in the gear table, not just the card — the card is only the fallback when the slot can\'t be resolved. The reverse jump, Alt+Click on a gear row, now goes to Log when the entry falls in the week Log has open, and to History otherwise, so the destination always matches what\'s on screen (R-28\'s week split). Ships with the D12 mutation battery covering the jump-resolution paths in both directions.',
        pr: 269,
        prTitle: 'feat(v2): D12 — the jumps: slot-level Alt+Click destinations and R-28\'s week split',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.27',
    date: '2026-09-22T11:15:00Z',
    title: 'Phase D — D11 follow-up: the two findings left open at merge',
    items: [
      {
        category: 'fix',
        title: 'A History row no longer shows a clickable cursor for an Alt+Click that cannot fire',
        description:
          'V2 preview: holding Alt over a History row offers one action — jumping to the player who received that entry — so a row whose player has since left the roster now correctly shows no clickable cursor, even for someone who can edit. Previously the edit permission alone lit the cursor, but holding Alt takes the jump path and stops there, so the click did nothing at all. This was the one remaining case where the row advertised an action it would not perform, which is precisely what D11 set out to remove.',
        pr: 268,
        prTitle:
          'fix(v2): the two D11 findings left open at merge — pointer honesty + a mutation harness that can\'t pass a crashed run',
      },
      {
        category: 'fix',
        title: 'The D11 mutation harness can no longer report a crashed run as healthy',
        description:
          'Internal tooling, no user-facing change: the harness read the test summary text and ignored the exit code, so a run that died outside the assertions — an unhandled rejection, a worker crash, a config error — while still printing a passing summary was scored as healthy. On the clean-tree re-check that was the difference between "Battery OK" and the truth. It now rejects a non-zero exit behind a pass-only summary, and carries a --selftest mode that pins the whole verdict table.',
        pr: 268,
        prTitle:
          'fix(v2): the two D11 findings left open at merge — pointer honesty + a mutation harness that can\'t pass a crashed run',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.26',
    date: '2026-09-22T09:30:00Z',
    title: 'Phase D slice D11 — History row affordances (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'History rows are clickable — and only say so when they are',
        description:
          'V2 preview: a History row now opens its entry for editing when you click it, with Shift+Click to copy a link to that entry and Alt+Click to jump to the player who received it. Material rows can be edited from History for the first time. The row kebab — also reachable by right-clicking the row — carries Edit, Copy link, Jump to the player, "View week N in Log", and Delete; that last jump takes you to the Log tab on that week with the entry highlighted. Ctrl+Shift+F focuses the History search box, and it now appears in the Shift+? shortcuts list. The row shows a clickable cursor only when clicking it would actually do something — when your permissions let you edit, or while you hold Alt over a row whose player you can jump to — so a read-only view no longer advertises an action that would do nothing, and row text stays selectable for copying.',
        pr: 266,
        prTitle:
          'feat(v2): D11 History row affordances — the row becomes a control, and only where it can act',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.25',
    date: '2026-09-22T05:30:00Z',
    title: 'Phase D slice D10 — History search (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'History gets a search box, and the filter dropdowns become part of it',
        description:
          'V2 preview: History’s Week/Player/Source dropdowns are replaced by a single search box with a structured syntax — player:"Tank One", floor:m9s,m10s, type:gear, source:tome, week:3. The Type, Floor and Player pills above it are now shortcuts into that box: clicking one writes its token, clicking it again removes it, so there is one place to look when the table comes back empty instead of two. Picking two floors returns both rather than nothing, "source:tome" gives the tome-or-purchase grouping the old Source dropdown had but no typed filter could reach, and a half-typed filter like "player:" no longer empties the table while you are still typing the name. An unrecognised filter now says so instead of silently doing nothing. The search stays on your screen only — it is never added to a copied entry link, so a shared link can never arrive filtered.',
        pr: 265,
        prTitle:
          'feat(v2): D10 History search — one query string replaces the filter pills',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.24',
    date: '2026-09-21T22:00:00Z',
    title: 'Phase D slice D9b — History week separators + entry counts (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'History groups by week again, and tells you how many entries you are looking at',
        description:
          'V2 preview: sorted by week (the default), History now breaks the table into labelled week bands — each one showing the week number, its date range and how many entries it holds, with the current week marked. Sort by any other column and the bands disappear, because the rows either side of one would no longer be a week. The table also shows a running count above it, split into gear and materials when both are present, and an empty History now says whether nothing has been logged this tier or nothing matches your filters — previously it gave the same message either way.',
        pr: 264,
        prTitle:
          'feat(v2): D9b History week separators + stats count and the filtered-vs-empty split',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.23',
    date: '2026-09-18T20:00:00Z',
    title: 'Phase D slice D9a — History becomes a flat sortable table (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'History is now one flat table you can sort by any column',
        description:
          "V2 preview: click any of its seven sortable columns to reorder the list (the eighth is the row's actions menu), newest first by default. History now shows floor chips, slot icons, the weapon's job on weapon rows, and the augmented slot on material rows. The header row stays put while you scroll, and each row's actions menu announces its own slot and recipient to screen readers instead of a shared \"Entry actions\". Week separators, search, and clicking a row to edit come in the next slices.",
        pr: 262,
        prTitle:
          'feat(v2): D9a History becomes a flat sortable table — v2 header, fixed tiebreak, floor chip, weapon job + slot icons, kebab column',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.22',
    date: '2026-09-17T22:00:00Z',
    title: 'Phase D slice D7b — Books card re-homes to Log: displayed-week ledger + column/row reset kebabs (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'The Books card moves to Log and follows the week you\'re viewing; every column and row gets its own reset menu',
        description:
          "V2 preview: the Books card now lives on the Log view, under that week's grid, and follows the week you're viewing — editing a balance, marking a floor cleared, and the card's own This-week/All-time toggle all use that week, and the toggle names it (\"This week (Week 3)\" vs. just \"Week 3\" when you're looking at an older week). Each row now shows the player's job icon again. Each Book column and each player's row gets its own menu — a small kebab button or a right-click — with one reset option that follows the card's own This-week/All-time toggle, so it always matches what's on screen. The roster card's \"Edit Books\" jump now lands on Log, where the card actually lives. History keeps its record and fairness summary.",
        pr: 261,
        prTitle: 'feat(v2): D7b Books card re-homes to Log — displayed-week ledger, column/row reset kebabs, roster jump retarget',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.21',
    date: '2026-09-17T20:00:00Z',
    title: 'Phase D slice D7a — Log resets: displayed-week menu + floor-kebab resets (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'The Reset menu moves to Log and follows the week you\'re viewing; floors get their own resets',
        description:
          "V2 preview: the destructive Reset menu moves from History to Log, and its three week-scoped options now follow whatever week Log is showing — the labels name that week (\"Reset Week 3 loot\", etc.) instead of always targeting the clock's current week. Its three all-time options (\"Reset ALL …\") are tier-wide and unchanged. Each floor's header menu gains two new items, \"Reset {floor} loot\" and \"Reset {floor} books\", scoped to just that floor at the displayed week, right alongside the existing \"Log floor\" entry — and right-clicking the floor header opens the same menu as the kebab. History keeps its per-entry actions (edit / copy link / delete) and no longer carries the bulk Reset menu; its Books card and fairness summary move in a later slice.",
        pr: 257,
        prTitle: 'feat(v2): D7a Log resets — toolbar reset menu on the displayed week + floor-kebab resets',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.20',
    date: '2026-08-23T20:00:00Z',
    title: 'Phase D slice D6b — Log grid teaching layer + fairness read (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'Log grid cells explain their own shortcuts, gain a quick-delete, and floors get a logging menu',
        description:
          "V2 preview: hovering or keyboard-focusing a Log grid cell now shows a small tooltip spelling out what click, Shift-click, Alt-click, and right-click each do on that cell (the Alt-click row only appears when there's actually a roster card to jump to). A new × button next to each filled cell deletes its newest entry directly, through the same confirmation used everywhere else. Each floor's header gains a small menu with a \"Log floor\" entry, so a whole floor's drops can be logged without leaving the grid. And directly under the grid, a new weekly count bar shows every main-roster member's drop count for the week you're viewing — colored against the roster average, with the legend that explains the colors.",
        pr: 245,
        prTitle: 'feat(v2): D6b grid teaching layer — tooltips, hover-×, floor kebab, WeekCountBar',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.19',
    date: '2026-08-23T16:00:00Z',
    title: 'Phase D slice D6a — Log grid cell affordances (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: "Log grid cells gain click modifiers, a multi-entry menu, and a per-cell kebab",
        description:
          "V2 preview: the Log grid's cells go from a single edit button to a full modifier family. A plain click still edits the newest entry; Shift+click copies a deep link straight to that cell (paste it and Log opens at the right week with the cell highlighted); Alt+click jumps to the recipient's roster card, with the pointer changing to a hand only while Alt is held over a jumpable cell. Right-clicking a cell, or opening the small menu button that appears on hover or keyboard focus, brings up Edit / Copy link / Jump to player / Delete in one place — delete goes through the same confirmation as everywhere else. A cell holding more than one entry now shows a real ×N button: opening it lists every entry newest-first, loot and material alike, so any older entry can be edited directly instead of only the latest one.",
        pr: 244,
        prTitle: 'feat(v2): D6a grid affordances — modifier clicks, ×N menu, cell kebab, Log deep links',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.18',
    date: '2026-08-22T14:00:00Z',
    title: 'Phase D slice D5 — the weekly grid chassis on Log (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: "Log's placeholder becomes the real weekly grid, and material entries become editable",
        description:
          'V2 preview: Log\'s placeholder body is replaced by the real weekly grid (R-17/R-19) — four floor sections, each carrying the classic floor-card header (accent stripe, "Floor N · Book I–IV", duty name) and one row of loot + material cells drawn from that floor\'s loot table. An empty loot cell opens the recipient picker pre-filled to that floor and slot, targeting the week you\'re looking at; a filled cell reopens the picker on its newest entry. An empty material cell opens the material modal with a suggested recipient (who\'s next up this week) and an "include substitutes" option; a filled cell reopens that same modal in edit mode — v2\'s material cells gain, for the first time, the edit door (the classic grid\'s material editing, re-expressed through the one owned modal), so a wrong recipient or material can be corrected instead of only logged. Switching Log\'s view or stepping its week chevrons no longer triggers a spurious background refetch of the static\'s tiers.',
        pr: 243,
        prTitle: 'feat(v2): D5 grid chassis — weekly Log grid, R-21 edit door first mount, tier-effect stability',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.17',
    date: '2026-08-22T07:00:00Z',
    title: 'Preview shell feedback pass — loot views, roster, and avatars',
    items: [
      {
        category: 'improvement',
        title: 'The preview Loot "Matrix" view is now "Who Needs It"',
        description:
          "The preview shell's loot priority sub-view now uses the same name the classic shell always had — Who Needs It — matching what the view actually answers.",
        pr: 242,
        prTitle: 'feat(v2): Phase D feedback-polish — loot parity, roster affordances, InitialsAvatar',
      },
      {
        category: 'improvement',
        title: 'Who Needs It cells wear the classic look again',
        description:
          "Gear cells in the preview's Who Needs It view regained the classic shell's role-colored treatment — tinted fill, ring, and a solid center dot at the same visual weight. (A browser quirk had also collapsed the center dot to zero size and knocked it off-center; both are fixed.)",
        pr: 242,
        prTitle: 'feat(v2): Phase D feedback-polish — loot parity, roster affordances, InitialsAvatar',
      },
      {
        category: 'improvement',
        title: 'Floor pills highlight instead of hiding',
        description:
          "Selecting a floor on Who Needs It no longer removes the other rows: every row stays visible, the selected floor's rows get a colored edge, and the rest dim with their log buttons disabled — the classic shell's behavior.",
        pr: 242,
        prTitle: 'feat(v2): Phase D feedback-polish — loot parity, roster affordances, InitialsAvatar',
      },
      {
        category: 'improvement',
        title: 'Reordering the roster explains itself',
        description:
          'The Reorder button now carries a tooltip describing the drag-to-reorder flow, shows a clear pressed state while the mode is active, and roster cards switch to a grab cursor so the interaction is discoverable.',
        pr: 242,
        prTitle: 'feat(v2): Phase D feedback-polish — loot parity, roster affordances, InitialsAvatar',
      },
      {
        category: 'fix',
        title: 'The job picker no longer gets clipped on roster cards',
        description:
          "Opening the job picker from a preview roster card used to cut it off at the card's boundary. It now floats above the card in full, with a single clean panel.",
        pr: 242,
        prTitle: 'feat(v2): Phase D feedback-polish — loot parity, roster affordances, InitialsAvatar',
      },
      {
        category: 'fix',
        title: 'Initials avatars sit centered in their circles again',
        description:
          "A global style quirk made the letters in circular initials avatars ride high against the top edge — most visibly in the left rail's static chips and loot queue recipient chips. The preview shell's initials circles now share one component that centers them properly.",
        pr: 242,
        prTitle: 'feat(v2): Phase D feedback-polish — loot parity, roster affordances, InitialsAvatar',
      },
    ],
  },
  {
    version: '2.1.16',
    date: '2026-08-09T05:00:00Z',
    title: 'Admin V2 slice AD1a — admin auth substrate (backend only)',
    items: [
      {
        category: 'improvement',
        title: 'Admin surface goes JWT-only and gains the audit-log substrate',
        description:
          'Backend plumbing for the Admin Dashboard V2 workstream: all admin endpoints now require browser sign-in (API keys are rejected — the sole carve-out is the plugin\'s verified-ID import), non-admins calling catalog admin routes get a clean 403 instead of a 500, and the site-wide audit_log table + same-session emit helper land ahead of the Logs surface. Request IDs now actually reach error reports.',
        pr: 241,
        prTitle: 'feat(admin): AD1a admin auth substrate — JWT-only lockdown, audit_log, request-id fix',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.15',
    date: '2026-08-09T01:30:00Z',
    title: "Paladins get their shield: the off-hand is now a real gear slot",
    items: [
      {
        category: 'feature',
        title: 'The off-hand slot is now tracked end-to-end for sword-and-shield jobs',
        description:
          "Paladin cards now show an Off Hand row right under the weapon — synced from Tomestone/Lodestone, imported from xivgear and etro BiS sets, and counted in item level and BiS progress (a Paladin reads x/12 where other jobs stay x/11). The row appears only where it's relevant: Paladins always, and any job whose off-hand actually has data. Loot priority, book counts, and tomestone budgets are untouched — the shield comes bundled with the weapon drop, so it never competes for loot.",
        pr: 240,
        prTitle: 'feat(gear): first-class off-hand slot — sync, BiS import, both shells (D2)',
      },
    ],
  },
  {
    version: '2.1.14',
    date: '2026-08-08T20:45:00Z',
    title: 'Loot editing fixes: gear augmentation no longer silently skipped, and clearing notes actually saves',
    items: [
      {
        category: 'fix',
        title: 'Changing the recipient while logging a material no longer silently skips the gear update',
        description:
          "A dropdown quirk could reset the augmentation slot behind the scenes when you switched recipients — the entry saved, but the recipient's gear was never marked augmented even though the preview said it would be. The slot now follows the new recipient reliably, in both the classic and preview shells.",
        pr: 239,
        prTitle: 'fix(loot): V1 loot-edit bugs — Radix Select phantom reset + null/empty clear semantics',
      },
      {
        category: 'fix',
        title: 'Erasing notes or unchecking the gear update when editing an entry now actually clears them',
        description:
          'Editing a loot or material entry to remove its note, or unchecking "mark gear as augmented", used to save successfully while quietly keeping the old value. Cleared fields now clear for real across all the edit dialogs.',
        pr: 239,
        prTitle: 'fix(loot): V1 loot-edit bugs — Radix Select phantom reset + null/empty clear semantics',
      },
    ],
  },
  {
    version: '2.1.13',
    date: '2026-08-08T13:30:00Z',
    title: "Fixed Paladin gear sync putting the shield in the earring slot",
    items: [
      {
        category: 'fix',
        title: "Paladin accessories no longer shift by one slot on gear sync",
        description:
          "Syncing a Paladin's gear stored the shield as the earring and shifted every other accessory down one slot (and dropped the second ring entirely). Accessory slots now sync correctly for sword-and-shield jobs — a re-sync fixes any previously affected character. Shield tracking itself is coming in a follow-up.",
        pr: 238,
        prTitle: 'fix(sync): PLD off-hand no longer shifts accessory slots in Tomestone gear sync',
      },
    ],
  },
  {
    version: '2.1.12',
    date: '2026-08-08T08:00:00Z',
    title: "Phase D slice D8 — the material modal grows up + Log's toolbar action (v2 preview)",
    items: [
      {
        category: 'improvement',
        title: "The material modal grows selectors, notes, subs widening, and edit mode; Log's toolbar gains \"Log material\"",
        description:
          "V2 preview: the material modal grows floor + material selectors, notes, subs widening, and edit mode (R-26/R-21/D-37); Log's toolbar gains \"Log material\" targeting the displayed week (R-20).",
        pr: 236,
        prTitle: 'feat(loot): Phase D slice D8 — the material modal (R-26/R-21) + Log material toolbar action',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.11',
    date: '2026-08-08T01:30:00Z',
    title: 'Phase D slice D4 — the Log tab + its week model (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'v2 Loot gains a real Log tab, and the week model moves off Priority onto it',
        description:
          'The admin-gated v2 preview\'s Loot tab gains its Phase-D Log destination: the view switcher is now a Priority ⇄ Log ⇄ History triad, and the week control Priority used to carry moves to Log, which owns it outright — Priority always ranks against the shared week clock\'s current week, with no week control of its own. Log\'s week gains prev/next chevrons and a "go to the current week" button alongside the existing dropdown pill, and "Start next week"/"Revert week" stay bound to the clock, naming the week they actually act on whenever the displayed week has been stepped away from it. Reverting now runs a pre-check and, if the clock\'s current week has anything logged, shows a data-summary modal itemising every drop, material and book entry about to move; an empty week reverts through a lightweight confirmation instead, so a revert never happens with zero confirmation. "Log a drop" and the whole-week wizard target the week you\'re looking at when run from Log, and the clock\'s current week everywhere else. Log\'s body is an honest placeholder for now — the weekly grid, the Books card and free-form material entry land in upcoming slices, once the pieces they depend on exist. Legacy V1 is untouched.',
        pr: 235,
        prTitle: 'feat(loot): Phase D slice D4 — the Log tab + its week model',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.10',
    date: '2026-08-07T23:30:00Z',
    title: 'Fixed an error when your profile was created for the first time',
    items: [
      {
        category: 'fix',
        title: 'First-time profile creation no longer errors',
        description:
          'The very first time you loaded a page that needed a player profile, the app could throw an error instead of creating it. Several parts of the page ask for your profile at once, and on a brand-new account they all tried to create it simultaneously — the first one won and the rest failed. Profile creation is now handled so that whichever request gets there first wins and the others quietly use it. This only ever affected accounts that had no profile yet, so if you have used the app before you would not have seen it.',
        pr: 234,
        prTitle: 'fix(profile): close the PlayerProfile get-or-create race + kill the Windows clock flake',
      },
    ],
  },
  {
    version: '2.1.9',
    date: '2026-08-07T18:00:00Z',
    title: 'Collections Center fix — missing database tables restored',
    items: [
      {
        category: 'fix',
        title: 'Collections Center no longer errors out',
        description:
          'Collection ownership and "hunting/interested" intent data failed to load in production, erroring instead of showing your collection. The two database tables behind those features shipped with the Collections Center but were never created on the live database, so every read hit a missing-table error. Both tables are now created, and Collections reads work again. If you saw an error on the Collections Center or Suggested Farms, it should now load normally — no action needed on your end.',
        pr: 233,
        prTitle: 'fix(db): create the missing player_collection tables + guard against recurrence',
      },
    ],
  },
  {
    version: '2.1.8',
    date: '2026-07-30T23:30:00Z',
    title: 'Phase D slice D3 — Need matrix + queue explanations (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'v2 Priority tab gains a Matrix landing view with roster-aware Need and queue "why" explanations',
        description:
          'The admin-gated v2 preview\'s Loot Priority tab gains its Phase-D Matrix landing view (R-1/R-48): every slot at once, floor-banded and floor-coloured (R-8/R-9), with a Need column that counts the roster actually rendered instead of a hardcoded 8 (R-11), and material cells carrying v1\'s segmented progress-pie treatment, re-expressed as a v2-owned component (slices show progress, the number is what\'s left). Clicking a matrix cell opens the RecipientPicker prefilled with that recipient (R-4). Queue rows gain a "why" popover (R-6) with the plain-language reasons, warnings, and a score breakdown headlined by the enhanced-final score (legacy displayScore parity), an Adjusted tag and "Loot history adjustments active" line when history-based adjustments are in play (D-25 restore), and the empty-pool hint now suppresses the confidence pill instead of stacking both. Legacy V1 is untouched.',
        pr: 226,
        prTitle: 'feat(loot): Phase D slice D3 — v2 Need matrix + queue explanations',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.7',
    date: '2026-07-30T22:00:00Z',
    title: 'Phase D slice D2 — picker consequences + ranking explanations (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'RecipientPicker states its consequences up front, gains assign-mode method + notes, and explains its rankings',
        description:
          'The admin-gated v2 preview\'s loot picker gains its Phase-D consequence and explanation chrome: a live "This will:" preview mirroring the real write-path predicates, the acquired checkbox promoted into the modal body (disabled with "Gear sync applies to drops and books." under tome/purchase), and the expandable "Details" section renamed to "Options" (R-12 / D-28). Assign mode gains the full method choice (drop/book/tome/purchase) and a notes field, where a user note wins over the weapon auto-note — the method choice is un-gated across all three modes, so log and edit pick up drop/book/tome/purchase too, and editing a tome/purchase entry now displays its method correctly (R-24). The "No one needs this item for BiS — assigning it counts as a free roll." hint returns in create modes when a slot has no needers (D-36). Picker rows also gain a shared ranking explanation and a High/Medium/Low confidence header (R-6\'s picker half — queue and matrix consumption lands in D3). A recipient-prefill capability lands unconsumed, ready for D3\'s matrix cells (R-4). Legacy V1 is untouched.',
        pr: 225,
        prTitle: 'feat(loot): Phase D slice D2 — picker consequences + ranking explanations',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.6',
    date: '2026-07-30T20:00:00Z',
    title: 'Phase D slice D1 — Priority chrome (v2 preview)',
    items: [
      {
        category: 'improvement',
        title: 'v2 Loot Priority: Queues ⇄ Weapons switcher, floor pills, Log floor',
        description:
          'The admin-gated v2 preview\'s Loot tab gains its Phase-D Priority chrome: a persisted Queues ⇄ Weapons sub-view switcher (R-1/R-3 — Matrix lands in D3), the All + F1–F4 floor pill row scoping the whole view (R-2) with per-view defaults that go global on the first explicit pick (R-10), a floor-scoped "Log floor" wizard run (R-7), the R-5 static label in Weapons, and the R-8 entry visual language on queue rows (neutral slot glyph, floor-coloured gear names, one accent stripe per card). Legacy V1 is untouched.',
        pr: 224,
        prTitle: 'feat(loot): Phase D slice D1 — Priority chrome, floor pills, entry visuals',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.5',
    date: '2026-07-30T14:00:00Z',
    title: 'Reset confirmations state the right scope',
    items: [
      {
        category: 'fix',
        title: 'Reset dialogs no longer say "Week undefined"',
        description:
          'Clearing all of a player\'s books, or all of a floor\'s books, from the loot log\'s "All time" view asked you to confirm wiping data "for Week undefined" — the dialog had no week to name because those actions deliberately span every week. Both now say so plainly, e.g. "ALL book entries for Floor 2 (every week)", so the confirmation states what will actually be deleted before you type RESET.',
        pr: 223,
        prTitle:
          'feat(loot): Phase D slice D0 — floor tokens, sortable header, slot icon, reset copy',
      },
    ],
  },
  {
    version: '2.1.4',
    date: '2026-07-29T01:00:00Z',
    title: 'Security triage: CI hardening + error sanitization',
    items: [
      {
        category: 'improvement',
        title: 'External-service errors no longer echo raw exception text to clients',
        description:
          'BiS imports (XIVGear, GitHub, Etro) and Discord schedule sync returned raw exception messages in API responses, which can leak internal hosts or config. Clients now get a generic message; the full error goes to the server log. Clears both CodeQL stack-trace-exposure alerts.',
        pr: 213,
        prTitle: 'chore(security): Phase 2 CI hardening — workflow permissions, SHA pins, error sanitization',
      },
      {
        category: 'improvement',
        title: 'GitHub Actions hardened: explicit permissions, SHA-pinned third-party actions',
        description:
          'ci.yml, discord-changelog.yml, and changelog-author-backfill.yml now declare least-privilege permissions (clears 7 CodeQL alerts). pnpm/action-setup and anthropics/claude-code-action are pinned to commit SHAs against tag-rewriting supply-chain attacks. The redundant tsc --noEmit CI step is gone (build runs the stricter tsc -b). Fork PRs can no longer bypass the Release Notes required check via job-skip.',
        pr: 213,
        prTitle: 'chore(security): Phase 2 CI hardening — workflow permissions, SHA pins, error sanitization',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.3',
    date: '2026-07-28T23:00:00Z',
    title: 'Security triage: dependency wave',
    items: [
      {
        category: 'improvement',
        title: 'Dependency wave clears 58 of 60 Dependabot alerts',
        description:
          'Frontend: react-router-dom 7.18, vite 7.3, sharp 0.35, plus a full in-range transitive refresh (postcss, rollup, ws, js-yaml, undici, minimatch and friends). scripts/: npm update + audit fix to zero vulnerabilities. The two remaining alerts are documented dismissals: a react-router RSC-mode CSRF issue (this app is client-side only; the fix requires the v8 major) and a brace-expansion 1.x DoS with no patch for that major (dev-only lint chain, incompatible with a forced upgrade).',
        pr: 206,
        prTitle: 'chore(security): Phase 1 dependency wave — npm bumps, backend lockfile, dependabot.yml',
      },
      {
        category: 'improvement',
        title: 'Backend requirements compiled to a pinned lockfile',
        description:
          'requirements.in / requirements-dev.in are now the flexible sources; requirements.txt / requirements-dev.txt are uv-compiled universal lockfiles with exact pins and platform markers. GitHub previously reported every PyPI package as version=NONE, so Python dependencies were invisible to vulnerability scanning. All 1286 backend tests pass on the pinned set.',
        pr: 206,
        prTitle: 'chore(security): Phase 1 dependency wave — npm bumps, backend lockfile, dependabot.yml',
      },
      {
        category: 'improvement',
        title: 'Dependabot version updates enabled (monthly, grouped)',
        description:
          'New .github/dependabot.yml covers frontend npm, scripts npm, backend pip, and GitHub Actions. Minor and patch updates arrive grouped in one PR per ecosystem each month; majors arrive individually. This closes the gap where alerts accumulated with no remediation channel.',
        pr: 206,
        prTitle: 'chore(security): Phase 1 dependency wave — npm bumps, backend lockfile, dependabot.yml',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.2',
    date: '2026-07-28T21:00:00Z',
    title: 'Security triage: Lodestone URL validation, vitest upgrades, backup workflow removal',
    items: [
      {
        category: 'fix',
        title: 'Lodestone URL validation no longer accepts look-alike domains',
        description:
          'parseLodestoneCharacterId validated hostnames with a suffix check (endsWith), which accepted look-alike domains such as evilfinalfantasyxiv.com. Validation now requires finalfantasyxiv.com exactly or a real subdomain of it, with regression tests covering the bypass cases. Flagged by CodeQL.',
        pr: 205,
        prTitle: 'chore(security): Phase 0 triage — Lodestone URL validation, vitest bumps, drop db-backup workflow',
      },
      {
        category: 'improvement',
        title: 'vitest upgraded to 4.1.10 in frontend and scripts',
        description:
          'Clears the only two critical-severity Dependabot alerts (arbitrary file read/execution when the vitest UI server is listening). scripts/ jumped from vitest 2.x to 4.x; all 139 script tests and 2344 frontend tests pass.',
        pr: 205,
        prTitle: 'chore(security): Phase 0 triage — Lodestone URL validation, vitest bumps, drop db-backup workflow',
      },
      {
        category: 'improvement',
        title: 'Manual DB-backup workflow and DATABASE_URL secret removed',
        description:
          'db-backup.yml parked full production database dumps as GitHub workflow artifacts and required the production connection string to live in repo secrets. Railway platform backups are the backup mechanism of record; the workflow and the DATABASE_URL secret are gone.',
        pr: 205,
        prTitle: 'chore(security): Phase 0 triage — Lodestone URL validation, vitest bumps, drop db-backup workflow',
      },
    ],
    internal: true,
  },
  {
    version: '2.1.1',
    date: '2026-07-25T09:00:00Z',
    title: 'Notification links + quieter failures',
    highlights: ['Application-accepted notifications now take you to your new static'],
    items: [
      {
        internal: true,
        category: 'fix',
        title: 'New UI: an error while loading tiers is no longer silent (Phase C closeout)',
        description:
          'Opt-in new UI only (admin-gated preview). When loading a static’s tiers failed, the new UI showed a bare “No Raid Tiers” panel and said nothing about the failure — the error dialog it already had was only reachable once tiers had loaded. The classic UI showed both. The dialog now appears in that state too, with the message, the technical details, Copy, and Report Bug. Found by the Phase C closeout sweep, which drove the same simulated failure through both UIs.',
        pr: 202,
        prTitle: 'chore(redesign): Phase C closeout — D-01…D-20 sweep + D-20 no-tiers error fix',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: Lodestone character sync is reachable again (Phase C, slice C8)',
        description:
          'Opt-in new UI only (admin-gated preview). The Lodestone search → preview → sync flow had no way in from the new UI — the old card menu was its only entry point anywhere in the app. It now lives in the Roster’s “Manage characters” dialog, as a “Lodestone sync” row for every player on the roster, substitutes included, showing the linked character and world with “Lodestone Sync” or “Re-sync Lodestone” alongside. The flow itself is unchanged; only the way in is new. Who may use it is unchanged too: members can sync their own claimed card without managing the roster, and a row you can’t use now says why instead of staying silently greyed out. Opening the sync flow sets the Characters dialog aside and returns you to it when you close.',
        pr: 201,
        prTitle: 'feat(redesign): Phase C slice C8 — Lodestone re-home (D-12 flow)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: gear jumps into the ledgers, and the job change can update BiS (Phase C, slice C7)',
        description:
          'Opt-in new UI only (admin-gated preview). Three flows return to the new-UI roster card. Every gear slot that has a logged entry becomes a jump into the Loot history — Alt+Click it (a plain click never navigates), press Enter on it, or right-click for “Jump to Loot/Material Entry”; the hand cursor appears only while Alt is held, so an icon never advertises a click it won’t honor. The card menu’s “Edit Books” returns and now scrolls to and highlights that player’s row in the Books ledger. The job-change confirm regains its third option — “Change Job & Update BiS” — which switches the job and opens the BiS import for the new one. And the card itself picks up v1’s superuser shortcuts: Shift+Click copies its deep link, and the ⋮ button’s tooltip teaches both that and right-click.',
        pr: 200,
        prTitle: 'feat(redesign): Phase C slice C7 — flows + superuser affordances (D-05/D-15/D-55 roster half)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: the roster toolbar regains sorting, grouping and section folding (Phase C, slice C6)',
        description:
          'Opt-in new UI only (admin-gated preview). The new-UI roster toolbar splits its controls one-per-axis: the old “Standard comp ⇄ Light Party” dropdown becomes the sort-preset selector (Standard / DPS First / Healer First / Custom), and Light Party grouping becomes its own toggle. A sort preset you saved before is now actually applied — the new UI had been ignoring it — and it follows you when you switch tiers. “Separate subs” returns as a visible toggle, enabled once “Show subs” is on, and the G and S keyboard shortcuts drive both. Every roster section — Light Party 1, Light Party 2, Unassigned and Substitutes — gains a fold chevron that remembers itself per static and tier, and re-clicking “Expanded” folds or unfolds all of them at once.',
        pr: 199,
        prTitle: 'feat(redesign): Phase C slice C6 — toolbar restorations (D-06/D-07/D-08)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: badges, metrics and identity return to the roster card (Phase C, slice C5)',
        description:
          'Opt-in new UI only (admin-gated preview). The legacy badge row returns dissolved into the card’s one-axis homes: SUB and the “+N” weapon-priority tag join the header, the external BiS-link rides the progress line, and “You”/linked-user complete the footer’s claim story. The iLvl readout goes equipped-first with a per-slot Now-vs-BiS hover breakdown, the expanded card gains the Lodestone portrait, roster title and active-BiS-target chip, and the footer sync line names the character, flags a job mismatch with a warning glyph, and carries the full sync detail on hover.',
        pr: 193,
        prTitle: 'feat(redesign): Phase C slice C5 — badges, metrics and identity (D-09/D-10/D-11/D-12 rider/D-01 chip)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: tome-weapon sub-row returns to the roster card (Phase C, slice C4)',
        description:
          'The new-UI roster card’s weapon row regains the full tome-weapon story (D-04): the shared R/“+” weapon selector toggles interim tome tracking, and while tracking, a sub-row appears with its own three-state progress circle (missing → obtained → augmented). The card-menu Track/Stop item and the row toggle stay in sync automatically. When a logged material entry marks the tome weapon, the sub-row’s weapon icon becomes a jump straight to that entry in the Loot history — Alt+Click it, or Tab to it and press Enter. The roster now loads the material log itself, keeping the new UI’s data self-sufficient.',
        pr: 191,
        prTitle: 'feat(redesign): Phase C slice C4 — tome-weapon sub-row (D-04)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: BiS-source tools return to the roster card (Phase C, slice C3)',
        description:
          'The new-UI roster card’s gear table regains per-slot BiS-source control (D-03): the R/T/C/BT selector popover (with the reset warning when changing a slot that has imported data), the per-slot Fix button for miscategorized imports (corrects the source while keeping progress and item data), and the “N slots need BiS source updates” banner that bulk-corrects in one save. All through the same shared selector, banner, and detection logic the classic card uses. The weapon row’s selector arrives with the tome-weapon sub-row in C4.',
        pr: 189,
        prTitle: 'feat(redesign): Phase C slice C3 — BiS-source tools (D-03)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: on-card gear editing returns (Phase C, slice C2)',
        description:
          'The new-UI roster cards’ expanded gear table is now editable (D-02) for anyone who can edit that card’s gear — owners and leads on every card, members on their own claimed card. Status circles click-to-cycle through the same shared state machine the classic card and the Board use (missing → have → augmented for tome slots), and they’re keyboard-operable (focusable, Enter/Space) with announced states. Slots with item data show the detailed hover item card, and editable circles carry cycle-hint tooltips. Compact pips stay read-only, matching the classic compact view.',
        pr: 188,
        prTitle: 'feat(redesign): Phase C slice C2 — on-card gear editing (D-02)',
      },
      {
        internal: true,
        category: 'feature',
        title: 'New UI: roster card density axis returns (Phase C, slice C1)',
        description:
          'The new-UI roster cards regain the expanded ⇄ compact axis (D-01): a global Compact/Expanded toolbar switch (plus the V shortcut) swaps every card between the pip strip and a read-only gear table (item icons, item name + iLv, BiS-source glyphs, status circles). Cards also pick up v1’s responsive columns with equal heights per row and a one-axis status split (progress line owns the BiS story, footer owns the claim story). Read-only in this slice — on-card editing lands in C2. Density is stored under a v2-scoped key, so the classic UI’s saved view is untouched.',
        pr: 187,
        prTitle: 'feat(redesign): Phase C slice C1 — roster card chassis (density axis, D-01)',
      },
      {
        category: 'fix',
        title: 'Application-accepted notifications link to the static',
        description:
          'When your join request is accepted, the notification now takes you straight to the static you joined instead of a legacy dashboard page.',
        pr: 176,
        prTitle: 'fix: Stage 0 — notification deep-link + A3 void-fix micro-slice',
      },
      {
        category: 'fix',
        title: 'Failed actions no longer fail silently',
        description:
          'Split-planner and roster actions (claim, release, reset gear) now show an error message when a save fails instead of silently doing nothing.',
        pr: 176,
        prTitle: 'fix: Stage 0 — notification deep-link + A3 void-fix micro-slice',
      },
      {
        category: 'fix',
        title: 'Release notes no longer show internal development entries',
        description:
          'The release-notes page now hides internal housekeeping items (refactors, CI plumbing) that were mistakenly rendering alongside real changes.',
        pr: 177,
        prTitle: 'fix(redesign): v2 mobile TopBar overlap (Ring-0 blemish)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'V2 chrome on every route behind the shell preference',
        description:
          'Users opted in to the new UI now keep the rail and top bar on every page (Player Hub, Static Finder, Docs, Dashboard, Admin and the 404) instead of only inside a static — with a slim top bar carrying page identity, community links, theme, notifications and account settings, plus a mobile row for phones. The classic UI is completely unchanged: without the opt-in every page renders exactly as before.',
        pr: 181,
        prTitle: 'feat(redesign): Stage-1 coverage flip — v2 chrome on all non-root routes (T4-T6)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Stage-1 chrome host: v2 rail/top-bar hoisted into a single AppChrome',
        description:
          'The v2 chrome (rail, top-bar position, spine position, skip-link target) now lives in one host mounted by Layout, with NewShell portaling its group top bar and spine in — same routes as before; the groundwork that lets PR-3 extend v2 chrome to every route. Rail gains real active states and a Player Hub logo link.',
        pr: 180,
        prTitle: 'feat: Stage 1 PR-2 — AppChrome host with portal slots, group chrome hoist',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Stage-1 seams: chrome-context signal + notification center single-mount',
        description:
          'The v2 escape hatch now keys on an in-chrome context (renders on every v2-chromed route, never in legacy chrome); Discord/GitHub menu seams added for mobile v2 (dormant until the mobile top bar lands); the notification center is mounted once app-wide via the store instead of twice.',
        pr: 179,
        prTitle: 'feat: Stage 1 PR-1 — chrome-context signal, G2 escape rekey, M2 links, NotificationCenter single-mount',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'New-UI entry: durable menu opt-in (admin-gated) + sticky ?shell= deep-links',
        description:
          'S1: a durable "Try the new UI" item in the legacy user menu (admin-only until Stage-1 un-gate, per D7). S2: an explicit ?shell= deep-link now sticks for the browser tab via a session override — above account preference, below a fresh param; explicit toggles clear it.',
        pr: 178,
        prTitle: 'feat: Stage 1 PR-0 — nav-entry opt-in (S1, admin-gated) + session-sticky ?shell= (S2)',
      },
      {
        internal: true,
        category: 'fix',
        title: 'v2 mobile TopBar overlap',
        description:
          'In the (admin-preview) v2 shell, the tier breadcrumb painted over the top-bar icons at phone widths; breadcrumb + week indicator are now desktop-only, matching the legacy mobile IA.',
        pr: 177,
        prTitle: 'fix(redesign): v2 mobile TopBar overlap (Ring-0 blemish)',
      },
    ],
  },
  {
    version: '2.1.0',
    date: '2026-07-12T15:00:00Z',
    title: 'Leave statics yourself + the new UI in limited preview',
    highlights: [
      'Leave a static yourself — no owner needed',
      'A ground-up redesign is in limited preview while we finish polishing it',
    ],
    items: [
      {
        category: 'feature',
        title: 'Leave a static yourself',
        description:
          'Members no longer need the owner to remove them: leave any static you belong to from its More page (Danger Zone). Owners still transfer or delete as before.',
        pr: 161,
        prTitle: 'release: Try the new UI (opt-in beta) — redesign/foundation → main (2.1.0)',
      },
      {
        category: 'feature',
        title: 'The new UI is coming (limited preview)',
        description:
          'A ground-up redesign of the static experience has landed under the hood: a weekly-loop Home dashboard, redesigned Roster cards plus a savage gear board, unified loot priority and history, and an integrated schedule. It ships in a limited preview for now — the classic UI stays the default — and the opt-in switch opens up to everyone once navigation coverage and polish are finished.',
        pr: 161,
        prTitle: 'release: Try the new UI (opt-in beta) — redesign/foundation → main (2.1.0)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Dev-auth: DevOwner normalized to admin on login',
        description:
          'The admin-gated new-UI opt-in made the banner untestable via the documented dev login; /api/dev-auth/login/0 now yields an admin (users 1/2 stay non-admin), normalized on every login per the is_public precedent.',
        pr: 161,
        prTitle: 'release: Try the new UI (opt-in beta) — redesign/foundation → main (2.1.0)',
      },
      {
        internal: true,
        category: 'fix',
        title: 'V1 parity — legacy shell matched back to main',
        description:
          'The classic (default) shell drifted from main during the redesign build-out; these reverts restore exact parity. Sidebar/page labels back to "Goals & Farms" and "Gear & Sync"; gear sub-tabs back to Sync · BiS · Jobs · History; loot priority defaults to "Who Needs It" with order Who Needs It · Gear Priority · Weapon Priority (Alt+1/2/3); and the wizard Next button regains its chevron. Verified surface-by-surface against main. No change to the opt-in v2 shell.',
        commits: [{ hash: '9c8a770', message: 'fix(redesign): restore V1 legacy-shell parity with main (D1/D2/D3/D7)', date: '2026-07-24T23:47:50Z' }],
      },
      {
        internal: true,
        category: 'fix',
        title: 'Phase A — v2 flip-debt fixes',
        description:
          'Thirteen fixes clearing v2 capability dead-ends and correctness traps: add-player flows through the shared modal with per-seat configure/remove, members can edit their own gear on the Board, tome-weapon tracking toggle in the kebab, Danger Zone works (Delete retargeted, self-service Leave Static implemented, Archive removed), rail/nav gaps closed with a mobile shell toggle in both directions, loot in the Home activity feed, a real 404 page, auth no longer logs out on rate-limit blips, BYDAY recurrence matches Discord/backend, a void-promise sweep (21 sites), assign works with zero needers, and visual quick wins — plus the Phase R follow-ups (split-clear fetch gating, dev_auth preference normalization).',
        pr: 175,
        prTitle: 'fix(redesign): phase-a — v2 flip-debt fixes (A1-A13)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'F6a — redesigned app shell preview (behind ?shell=v2)',
        description:
          'New 72px Person-layer rail (AppRail), top bar (StaticPicker + tier breadcrumb + NotificationBell + SettingsGear), 4-tab Spine, and CommandPalette (navigate-only), mounted at a parallel ?shell=v2 route; legacy GroupView unchanged.',
        pr: 163,
        prTitle: 'F6a — Shell (rail + top bar + 4-tab spine + ⌘K, behind ?shell=v2)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'F6b — redesigned Home dashboard (behind ?shell=v2)',
        description:
          'New weekly-loop Home: next-session RSVP, this-week loot summary, roster readiness, a needs-attention list, BiS-by-role, recent activity, and a track card — wired as the v2 overview slot. Also mounts the static-settings panel in the v2 shell. Legacy Home unchanged.',
        pr: 164,
        prTitle: 'F6b — Home (weekly-loop dashboard)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Redesigned Roster (Cards) behind the v2 shell',
        description:
          'The v2 in-static Roster now renders a redesigned card grid (party groups, per-player BiS + gear, reorder mode) behind ?shell=v2; the Cards⇄Board toggle and gear board follow in a later slice.',
        pr: 165,
        prTitle: 'F6c (part 1) — Roster Cards',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'F6c Roster Board (internal)',
        description:
          'Cards⇄Board view toggle and the gear-matrix Board behind the ?shell=v2 flag; Board is the gear-editing surface; contrast harness re-enabled on the v2 roster.',
        pr: 166,
        prTitle: 'F6c (part 2) — Roster Board',
      },
      {
        internal: true,
        category: 'feature',
        title: 'F6d (part 1) — v2 Loot Priority view behind ?shell=v2',
        description:
          'Flag-gated redesign slice: floor cards + ranked queues + unified RecipientPicker + week clock. No user-facing change.',
        pr: 167,
        prTitle: 'F6d (part 1) — Loot Priority',
      },
      {
        internal: true,
        category: 'feature',
        title: 'Redesign (flagged): Loot History view',
        description:
          'v2 Loot gains the Priority⇄History toggle, fairness summary, week-grouped record, books ledger, entry editing, reset menu, and the Board next-upgrade highlight — behind ?shell=v2.',
        pr: 169,
        prTitle: 'feat(redesign): f6d-history — v2 Loot History + need.up',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'F6e — redesigned Schedule (behind ?shell=v2)',
        description:
          'New two-region Schedule: week-scoped sessions with an RSVP member grid on the shared week clock, a read-only team availability heatmap with best-times recommendations, and a Person-layer availability entry point — wired as the v2 schedule slot. Legacy Schedule unchanged.',
        pr: 170,
        prTitle: 'feat(redesign): f6e-schedule — v2 Schedule behind ?shell=v2',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Flip readiness — v2 shell parity gaps closed',
        description:
          'View As, player deep links, load/error/empty states, join-request and admin banners, invite affordance, mobile rail behavior, per-static tab memory, Tracking/Plugin/More palette entries, a Settings Integrations tab, and in-app availability editing now all work under ?shell=v2 — clearing the road to making v2 the default.',
        pr: 171,
        prTitle: 'feat(redesign): flip-p1 — v2 shell readiness (parity gaps closed)',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Flip — v2 shell is now the default group experience',
        description:
          'The redesigned v2 shell now renders by default at /group/:code; the legacy view remains reachable at ?shell=legacy as a soak-window escape hatch, and ?shell=v2 stays a working alias. No public-facing release yet — this ships to users only when the redesign branch merges to main.',
        pr: 172,
        prTitle: 'feat(redesign): flip-p2 — invert group route default to v2',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Flip P3 — legacy group view deleted',
        description:
          'The legacy group view, its ?shell= escape hatch, and every legacy-only tab body are gone; the v2 shell is the only /group experience. The plugin gear-sync dashboard moved to the Plugin tab, and the e2e smoke suite now exercises the v2 interface end to end.',
        pr: 173,
        prTitle: 'feat(redesign): flip-p3 — delete legacy group chrome',
      },
      {
        internal: true,
        category: 'fix',
        title: 'Flip P3 whole-branch fix wave',
        description:
          'Deleted five more files orphaned by the legacy-deletion cascade (four dead loot/history modals plus their shared recommendation-candidates helper), removed a dead-flag keyboard-shortcut latch that could permanently disable content shortcuts (including Escape) after Alt+L/U/B, and pruned the unused LogWeekWizard/lootSubTab state trio it left behind.',
        pr: 173,
        prTitle: 'feat(redesign): flip-p3 — delete legacy group chrome',
      },
      {
        internal: true,
        category: 'fix',
        title: 'More page — Loot History card opened the wrong Loot view',
        description:
          'The More page\'s Loot History card opened the v2 Loot screen on Priority instead of History because it targeted the legacy gearSubTab state, which v2 Loot never reads. It now targets lview, the URL param v2 Loot actually uses.',
        pr: 173,
        prTitle: 'fix(redesign): flip-p3 — More-page Loot History card targets lview (v2 Loot\'s real view param)',
      },
      {
        internal: true,
        category: 'fix',
        title: 'Pruned dead Loot keyboard shortcuts left over from the legacy sub-tab deletion',
        description:
          'Alt+1-3 and Alt+←/→ used to switch the deleted legacy gear sub-tabs and fire log:* events with no remaining listeners — silent no-ops. Removed them (and their entries in the shortcuts help panel + tips) and fixed the expand-all (V) shortcut, which was still gated on the removed sub-tab state, so it now fires whenever the Loot tab is open.',
        pr: 173,
        prTitle: 'fix(redesign): flip-p3 — prune dead loot shortcuts (legacy gear sub-tab bindings), fix expand-all gate',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Phase R — dual shell restored; classic UI is the default again',
        description:
          'The classic group UI (deleted at flip-P3) is restored byte-for-byte and is the default /group experience again. The redesigned v2 shell stays available behind a persisted "Try the new UI" opt-in (with a "Switch to classic UI" path back in the v2 user menu); the choice syncs to your account, ?shell= remains a one-shot support override, both toggle directions emit ui_shell_toggle telemetry, and the legacy e2e smoke suite is resurrected alongside the v2 one. No public-facing release yet — this ships to users when the redesign branch merges to main.',
        pr: 174,
        prTitle: 'feat(redesign): phase-r — restore the dual shell (legacy default + persisted opt-in toggle)',
      },
    ],
  },
  {
    version: '2.0.2',
    date: '2026-06-28T00:00:00Z',
    title: 'Role-color contrast + component contracts (F3)',
    highlights: [
      'Owner and tome role colors now meet WCAG AA contrast in light mode',
    ],
    items: [
      {
        category: 'improvement',
        title: 'Owner and tome role colors meet WCAG AA contrast in light mode',
        description:
          'The membership-owner and gear-tome role colors, along with the accent hover state, have been updated so they are both AA-compliant and visually distinct from the default accent in light mode.',
        pr: 159,
        prTitle: 'F3 — Component contracts + illegal-states: Button trailing/label type-safety, contract reconciliation, token-AA',
        commits: [
          { hash: '0a10abb', message: 'fix(tokens): light membership-owner/gear-tome + accent hover to WCAG AA / distinct hover' },
          { hash: '197dafa', message: 'fix(tokens): update accent.default hover ref from #0d7a6e to #0a6b60' },
        ],
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Button component contracts hardened (F3)',
        description:
          'Button trailing element is now lexicon-bound (\'chevron\' | \'external\', replacing free rightIcon) so decorative arrows cannot compile; Button now requires a visible label (icon-only callers migrate to IconButton); design-system variant contracts reconciled and locked with @ts-expect-error type-tests.',
        pr: 159,
        prTitle: 'F3 — Component contracts + illegal-states: Button trailing/label type-safety, contract reconciliation, token-AA',
        commits: [
          { hash: '9188385', message: 'feat(button): lexicon-bound trailing prop (chevron|external) replaces free rightIcon' },
          { hash: '8264f42', message: 'feat(button): require a visible label; icon-only actions migrate to IconButton' },
          { hash: '3c51a5f', message: 'docs(design-system): bless real Button/IconButton variant sets + exhaustiveness type-test' },
        ],
      },
      {
        internal: true,
        category: 'improvement',
        title: 'F4 — frontend structure: Ring-aware import boundaries',
        description:
          'Documented the feature-slice + shared-layer model and added ESLint Ring-aware import-boundary + store-boundary rules (fail-on-new via bulk suppressions). Internal structure/tooling; no user-visible change.',
        pr: 160,
        prTitle: 'F4 — Frontend structure (feature-slice + shared-layer model)',
      },
    ],
  },
  {
    version: '2.0.1',
    date: '2026-06-28T00:00:00Z',
    title: 'WCAG AA contrast fix + accessibility foundation',
    highlights: [
      'Light-mode accent and dark-mode muted text now meet WCAG AA contrast',
    ],
    items: [
      {
        category: 'improvement',
        title: 'Light-mode and dark-mode contrast now meet WCAG AA',
        description:
          'The accent color in light mode is now darker (#0c7d71) and muted text in dark mode is lighter (#8a8a94), both meeting WCAG AA contrast ratios. Text that was previously too faint against its background is now reliably readable.',
        pr: 158,
        prTitle: 'F2 — Anti-regression scaffolding: CI gating, jscpd/knip, boundaries, jsx-a11y + WCAG AA contrast fix',
        commits: [
          { hash: '6e23f2f', message: 'fix(tokens): lift text-muted and light accent to WCAG AA contrast' },
          { hash: '6b5a206', message: 'fix(tokens/a11y): correct accent-dim light tint hue + update GroupView skip accuracy' },
        ],
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Anti-regression scaffolding',
        description:
          'jscpd duplication gate, knip dead-code baseline, import-boundary lint, jsx-a11y + axe contrast net, and a ratcheted design-system lint on the shared layer; phase PRs now run CI.',
        pr: 158,
        prTitle: 'F2 — Anti-regression scaffolding: CI gating, jscpd/knip, boundaries, jsx-a11y + WCAG AA contrast fix',
        commits: [
          { hash: '37f70b1', message: 'ci: run the suite on PRs targeting redesign/** so phase PRs are gated' },
        ],
      },
    ],
  },
  {
    version: '2.0.0',
    date: '2026-06-26T19:00:00Z',
    title: 'Unified navigation rail',
    highlights: [
      'One consistent left navigation rail across the whole app',
      'Your account menu now lives at the bottom of the rail',
    ],
    items: [
      {
        category: 'improvement',
        title: 'Unified navigation rail with account menu in the footer',
        description:
          'The account menu now lives at the bottom of the left navigation rail, the rail is consistent across the app, and Static Finder is a first-class navigation tab.',
        pr: 147,
        prTitle: 'Plan A — Global App Rail + user-menu relocation',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Design-language foundation: tokens, constrained primitives, lint enforcement',
        description:
          'Added theme tokens (rail gradient, overlay, parchment) with light values, constrained primitives (Tag/Tabs/LinkText/NavRow) plus reusable JobSelector and TriStateToggle, and ESLint warnings for hardcoded colors, sub-12px text, and ambiguous interaction semantics. Foundation for the UI overhaul; no user-facing change yet.',
        pr: 148,
        prTitle: 'Wave 1 — Foundation: enforcement, tokens, constrained primitives',
      },
      {
        category: 'fix',
        title: 'Static switcher keeps your selected static when changing context',
        description:
          'Switching to Player Hub or Static Finder no longer resets the selected static. From those views the dropdown just picks which static is selected (click the static name to open it); while you are already viewing a static, picking another switches to it immediately.',
        pr: 149,
        prTitle: 'Nav-shell fixes — static selector, Plugin tab/URL, rail light mode',
      },
      {
        category: 'improvement',
        title: 'Plugin is now its own page with its own link',
        description:
          'The Dalamud plugin setup moved out of Gear & Sync into a dedicated Plugin tab with its own URL, so it is directly linkable and no longer buried under the sync dashboard.',
        pr: 149,
        prTitle: 'Nav-shell fixes — static selector, Plugin tab/URL, rail light mode',
      },
      {
        category: 'fix',
        title: 'Navigation rail follows light mode',
        description: 'The left navigation rail now uses the themed gradient, so it is no longer dark when light mode is on.',
        pr: 149,
        prTitle: 'Nav-shell fixes — static selector, Plugin tab/URL, rail light mode',
      },
      {
        category: 'improvement',
        title: 'Settings panel docks alongside the app',
        description:
          'Static settings now slide in from the right without covering the header — the gear icon stays put as an open/close toggle and animates to show the panel is open. On mobile it stays a full-screen panel.',
        pr: 150,
        prTitle: 'Plan B — Docked settings panel + animated gear toggle',
      },
      {
        category: 'improvement',
        title: 'Role-aware Settings + a tab-memory control',
        description:
          'The Settings panel is now available to every member with role-appropriate tabs — a new General tab (everyone), Static config (managers), and read-only Priority/Members for members. The General tab lets you choose whether views remember your last tab or always open on the default, synced across your devices.',
        pr: 151,
        prTitle: 'Plan C — Role-aware Settings + tab-persistence preference',
      },
      {
        category: 'improvement',
        title: 'World and data-center fields are now dropdowns',
        description:
          'Server/world entry across the app — the recruitment Discovery filter, Add Character, Character Link search, and the Split Planner — now uses a consistent data-center → world dropdown cascade instead of free-text fields, so there are no more typos or guessing valid world names.',
        pr: 154,
        prTitle: 'Plan F — Design-system standardization',
      },
      {
        category: 'improvement',
        title: 'Add Character modal redesigned',
        description:
          'The Add Character dialog now has a clear icon + "Add Character" title (no more wrapping on long player names), data-center/world dropdowns, and a proper job picker instead of a free-text job box.',
        pr: 154,
        prTitle: 'Plan F — Design-system standardization',
      },
      {
        category: 'improvement',
        title: 'Consistent modal headers across the app',
        description:
          'Dialog headers now consistently pair a contextual icon with a Title-Case title (BiS Targets, Collection Goal, Job Profile, Suggest Content, Link Character, and more), for a more polished, predictable look.',
        pr: 154,
        prTitle: 'Plan F — Design-system standardization',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Reusable WorldSelect + sub-readable badge text fixes',
        description:
          'Extracted the data-center/world cascade into a shared WorldSelect component (dogfooded from DiscoveryTab), added an aria-label passthrough to Select, and raised sub-9px badge text to the readable floor. The typography scale + lint guard were already in place from Wave 1; the broader hotspot text normalization (§5.3) and the shared-Select portal change (§4.1) are deferred as follow-ups to avoid blind layout regressions.',
        pr: 154,
        prTitle: 'Plan F — Design-system standardization',
      },
      {
        category: 'improvement',
        title: 'Clearer navigation labels: Loot Log and Tracking',
        description:
          'The static "Gear & Sync" tab is now "Loot Log", and both the static "Goals & Farms" rail tab and the Player Hub "Collections & Goals" tab are now "Tracking", for a more consistent vocabulary across contexts. Links and shortcuts are unchanged.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        category: 'feature',
        title: 'Per-static Schedule shortcuts in the header switcher',
        description:
          'The header static dropdown now has a Schedule shortcut under each static, so you can jump straight to any static\'s schedule. The duplicate "My Statics" selector on the Player Hub overview was removed since the header switcher now covers it everywhere.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        category: 'feature',
        title: 'My Statics is now a Player Hub tab',
        description:
          'Your statics browser (create, duplicate, delete, grid/list) is now a tab inside the Player Hub, and every "My Statics" link across the app points there, so everything about you lives in one place.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        category: 'improvement',
        title: 'Suggest content opens the form directly',
        description:
          'The "Suggest content" links on a static\'s Overview now open the suggestion form straight away instead of routing through the settings panel.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        category: 'improvement',
        title: 'Calmer tier selector and rail header toggle',
        description:
          'The tier selector now eases in when a static becomes active instead of snapping into place, and you can click the whole navigation rail header (not just the chevron) to collapse it.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Roster drag-and-drop no longer re-renders the whole grid',
        description:
          'Drag state (active/over card + drop mode) moved into a dedicated store read per-card with selectors, so crossing a card during a drag re-renders only the 1-2 affected cards instead of all 8 — removing the ~120ms-per-crossing stutter. The grid/DndContext no longer re-render during a drag.',
        pr: 153,
        prTitle: 'perf(roster): isolate drag state so over-transitions do not re-render the grid',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Settings open-state decoupled from the roster render path',
        description:
          'Moved the settings panel open/close + active-tab state into a dedicated store (settingsPanelStore) so toggling the drawer no longer re-renders GroupView and the player grid. Combined with a single root TooltipProvider and memoized cards, this removes the ~450-575ms main-thread stall when opening/closing settings on the Roster page.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        category: 'improvement',
        title: 'Settings is available everywhere with a single docked toggle',
        description:
          'Settings is now reachable on every page while signed in — outside a static it opens your account preferences, and inside a static it adds the role-aware static tabs. On desktop the open/close control is a single toggle docked to the right edge that mirrors the left navigation rail\'s collapse chevron and slides with the panel; on mobile it stays in the header. Opening the panel no longer nudges the header icons.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        category: 'feature',
        title: 'Join our Discord from the home page',
        description:
          'The landing page hero now has a "Join our Discord" button so new visitors can find the community without signing in first.',
        pr: 152,
        prTitle: 'Plan I — Navigation, context & misc polish',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'Tokenize the theme',
        description: 'Generate the app @theme from tokens.json with a CI drift guard; no visual change.',
        pr: 155,
        prTitle: 'feat(tokens): F1 token pipeline — generated @theme, CI drift guard, PageContainer rail tiers',
      },
      {
        internal: true,
        category: 'improvement',
        title: 'ESLint boundary guard: shared UI layer cannot import feature/app modules',
        description:
          'Installed eslint-plugin-boundaries (v6) with one enforced rule: files in components/primitives/** and components/ui/** may not import from domain folders, pages/, stores/, or services/. Two pre-existing violations fixed: TabNavigation relocated to layout/ (restoring its analytics.track call), and ToastContainer relocated to layout/ since it reads directly from toastStore.',
        commits: [{ hash: '03dd54f', message: 'lint(boundaries): shared layer (primitives/ui) cannot import features (error)' }],
      },
    ],
  },
  {
    version: '1.28.0',
    date: '2026-06-26T18:00:00Z',
    title: 'UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
    highlights: [
      'New header switcher jumps between your Player Hub and your statics',
      'Roster sub-tabs and controls now stay pinned while you scroll',
    ],
    items: [
      {
        category: 'feature',
        title: 'Header context switcher for Player Hub ↔ Static',
        description:
          'A new segmented control in the header lets you jump straight between your Player Hub and your current static, with a dropdown to pick any other static, find a new one, or open the dashboard. Replaces the separate Player Hub icon for a clearer, more modern navigation.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Roster toolbar is now sticky with pinned sub-tabs',
        description:
          'The Members / Characters / Split Planner sub-tabs and the roster controls now stay pinned to the top while you scroll the roster. The member-only controls (add player, sort, drag lock, substitutes, group view, density) appear only on the Members tab, so the Characters and Split Planner tabs stay clean and uncluttered.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Collapsible roster sections, drag lock, and expand/collapse-all',
        description:
          'G1, G2, and Substitutes sections can each be collapsed independently, and a "Show Subs" toggle hides the substitutes section entirely. Card drag-and-drop is now locked by default — flip the lock in the toolbar to rearrange — so cards no longer move by accident. Clicking Expanded view while already in Expanded view toggles every section at once: collapses them all if they\'re all open, otherwise expands everything.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Gear & Sync tab cleanup',
        description:
          'The gear tab sub-tabs were renamed for clarity (History → Log, BiS → Priority) and now sit below the page title, matching every other tab. The Priority view reorders its panels to Gear Priority, Weapon Priority, then Who Needs It.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Gear status toggles now explain themselves',
        description:
          'Hovering a gear status circle now shows what each state means — a single obtained on/off toggle for raid, crafted, and base-tome gear, and the obtained → augmented cycle for tomestone gear. The hint appears only where you can actually edit: your own card as a member, every card as a lead or owner.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: 'Content no longer shifts when scrollbars appear',
        description:
          'Reserved the scrollbar gutter so pages (notably Gear & Sync) no longer jump sideways when expanding a panel adds or removes a scrollbar.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: 'Cross-tab navigation scrolls to the right place',
        description:
          'Alt-clicking a gear slot or jumping to a player or loot entry now reliably scrolls the target into view and highlights all four edges, even across the animated tab switch that previously made the scroll miss.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: '"Mark all read" now clears every notification',
        description:
          'Fixed a bug where Mark all read left the oldest notification still marked unread.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Browser back and forward now work everywhere',
        description:
          'Tabs and sub-tabs across the app now create proper browser history, so the back and forward buttons step through where you have been — accidentally clicked the wrong tab? Just hit back. This works in the static view, the Settings panel, and the Player Hub.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Sub-tabs are now deep-linkable and remembered across reloads',
        description:
          'Sub-tabs throughout the app live in the URL — Roster (Members / Characters / Split Planner), Schedule (Upcoming / Calendar plus the Sessions / Availability / Integrations sub-tabs and the This-week / Typical-week availability toggle), Goals & Farms (Objectives / Farms) and its inner Farms tabs, Mount Farms (Group / My Progress), the Settings panel tabs and their sub-sections (Priority, Goals & Farms, Recruitment), and the Player Hub sidebar plus its Collections & Goals sub-tabs (Tasks & Goals / My Priorities / Browse Catalog). Copy a link or reload and you land back on the exact view you were on. "Open Mount Farms" links open the Farms tab directly.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Consistent Settings panel sub-tab styling',
        description:
          'The Goals & Farms and Recruitment sub-tabs now use the same pill styling as the Priority tab and sit in a fixed position, so switching between Settings tabs no longer nudges the sub-tabs around.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Loot fairness legend sits under the grid; longer static names shown',
        description:
          'The loot fairness legend on the Gear & Sync log now appears directly beneath the grid instead of floating at the bottom of the page. The active static name in the top-left switcher also gets more room before truncating.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'PR review hardening for the navigation/preferences work',
        description:
          'Code-review follow-ups: constrained useUrlTabState defaults (NoInfer), centralized nav-preference defaults + transient param list, guarded the settings-panel open-while-open edge, clearer savePref error reporting, and added unit tests for useUrlTabState, the URL parse helpers, and the preferences endpoint. Second pass: moved the roster collapse/expand resets out of render into effects and made fold state re-read on tier switch, guarded synthetic-notification localStorage against private-mode crashes, gave each Settings sub-tab its own URL param (gsub/psub/rcsub) to avoid cross-tab leakage, stopped the schedule session deep-link from piling up browser history, resynced the nav-preference toggles when the account loads, switched those toggles to save with the Save button instead of instantly, made browser back/forward restore the default gear/loot sub-tab when stepping back to a history entry that had none (without disturbing remembered sub-tabs on forward navigation), hardened the roster fold-state read against a corrupt localStorage value, stopped a background static refetch from blocking a member from saving their own navigation preferences, gave the cross-tab scroll helper a cancel handle so a fast navigate-away cannot fire a stale scroll, added explicit type="button" to the raw toolbar/toggle buttons, and seeded the sub-tab param registry so a deep-linked sub-tab param is still reset on a primary-tab switch when Remember sub-tabs is off, even if that view never rendered (while protecting the primary tab and the open settings panel tab from that reset), stopped a card-density switch (Compact/Expanded) from wiping your saved G1/G2/Subs collapse preferences, made the General settings Save report per-operation so a partial failure says exactly what saved, and kept disabled settings sub-tab items tooltip-discoverable via aria-disabled.',
        internal: true,
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'feature',
        title: 'Two new navigation preferences (Static Settings → General)',
        description:
          'Added two personal navigation settings that apply to your account across all your statics (they don\'t affect other members). "Remember sub-tabs" (on by default): keep the last sub-tab when you return to a view, or turn it off to always reset to the default (e.g. Roster always opens on Members). "Remember tab per static" (off by default): when switching statics, return to that static\'s last tab — or leave it off to stay on the tab you\'re currently viewing when you switch.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Header, catalog, and accent-contrast polish',
        description:
          'The Invite button moved to the left side of the header next to the tier controls. The Player Hub catalog gained a search box (search by reward or duty name) and the reward list now scrolls on its own so the filters stay in view. The New Task dialog\'s mode toggle was shortened to "Personal Task" / "Static Goal". And a site-wide pass fixed buttons/chips that showed white text on a solid teal background — they now use dark text per the design system.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: 'Segmented tabs no longer jump when switching',
        description:
          'The Sessions / Availability / Integrations tabs under Schedule — and the This-week / Typical-week and time-preset toggles on the availability grid — used to shift a couple of pixels (and the label briefly popped) when you switched, because the active tab added a border the inactive tabs lacked. The inactive tabs now reserve the same border space, so only the color changes — the tabs stay put.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: 'No more stray scrollbar when opening dropdowns',
        description:
          'Opening a dropdown or combobox no longer flashes a vertical scrollbar on the right edge of the app. The scroll-lock workaround was forcing the page body to overflow: visible, which briefly exposed the document overflow; it now keeps the body in its normal state while still protecting the sticky header.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: 'Notification badge clears when the last unread is a release note',
        description:
          'After "Mark all read", the avatar notification badge could keep showing a count when the only unread item was a release-note announcement. The badge now updates immediately.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'fix',
        title: 'Log Loot Drop — lower-ranked recommended players now stick',
        description:
          'In the Log Loot Drop dialog, picking a recommended recipient beyond the top few could silently snap back to the suggested player. The recipient selection is now initialized only when the dialog opens, so a background roster refresh no longer resets your choice mid-pick, and every recommended candidate is always selectable.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
      {
        category: 'improvement',
        title: 'Layout, width, and header alignment consistency',
        description:
          'Standardized page widths so Find a Static and the Player Hub match the rest of the app, tightened the header so the logo and user menu sit flush, and closed the gap between the header and page content. The old "new release" banner was removed now that the notification system covers it.',
        pr: 146,
        prTitle: 'feat: UI/UX polish pass — header switcher, sticky roster, gear tab cleanup',
      },
    ],
  },
  {
    version: '1.27.1',
    date: '2026-06-26T05:00:00Z',
    title: 'Plugin gear sync works without manual character linking',
    items: [
      {
        category: 'fix',
        title: 'Dalamud plugin gear sync no longer fails for new users',
        description:
          'Syncing gear from the in-game plugin used to fail with "No linked character found" unless you had first linked your character on the website. The plugin now auto-creates your character from your in-game name and world on first sync, so gear and gearsets sync with zero website setup. Linking on the website afterwards upgrades that same character with Lodestone verification instead of creating a duplicate.',
        pr: 145,
        prTitle: 'fix(plugin-sync): auto-provision Player Hub character on plugin gear sync',
      },
    ],
  },
  {
    version: '1.27.0',
    date: '2026-06-26T00:00:00Z',
    title: 'Player Hub redesign & Static Home rework',
    highlights: [
      'Player Hub rebuilt with dedicated tabs for Collections Center, Tasks & Goals, and Activity',
      'Static Home upgraded to a three-column command dashboard with live roster presence and BiS readiness',
    ],
    items: [
      {
        category: 'feature',
        title: 'Player Hub — full tab redesign',
        description:
          'Player Hub (Profile page) is now a multi-tab hub: Overview surfaces a Raider Snapshot (job, ilvl, readiness, activity); ' +
          'Collections tracks intent and ownership for mounts, music, minions, and weapons with per-item visibility controls; ' +
          'Tasks & Goals holds personal raid-prep tasks separate from static-level goals; ' +
          'Activity shows a personal feed of recent plugin syncs and intent changes. ' +
          'Tabs animate on switch. Header upgraded with avatar ring and teal gradient accent.',
        pr: 144,
        prTitle: 'feat: Player Hub redesign, Collections Center, and UI/UX polish pass',
      },
      {
        category: 'feature',
        title: 'Static Home — three-column command dashboard',
        description:
          'The static group overview is now a three-column layout. ' +
          'Left column: Notifications rail, Next Raid countdown, and Tier Progress BiS bar. ' +
          'Center column: Group identity card with per-player readiness rows and a Recent Activity feed. ' +
          'Right column: 4×2 Roster Presence grid, Best Next Farm duty card, and Goals & Farms tracker. ' +
          'Command Brief chips surface pending applications and unconfigured roster slots at a glance. ' +
          'All three columns stagger in on page load.',
        pr: 144,
        prTitle: 'feat: Player Hub redesign, Collections Center, and UI/UX polish pass',
      },
      {
        category: 'fix',
        title: 'Profile page crash — "Rendered fewer hooks than expected" fixed',
        description:
          'A misplaced useKeyboardShortcuts call after three conditional early returns caused React to see a different number of hooks on different render paths, crashing the Profile page on unauthenticated or loading states. Hook moved above all early returns.',
        pr: 144,
        prTitle: 'feat: Player Hub redesign, Collections Center, and UI/UX polish pass',
      },
      {
        category: 'fix',
        title: 'Static group sidebar layout after navigating from Player Hub',
        description:
          'After visiting Player Hub and returning to a static group, the left sidebar would appear as a large empty area. Profile moves scroll to its own content div, staling the sticky anchor in the main scroll context. Sidebar now participates in a flex column layout rather than using sticky positioning.',
        pr: 144,
        prTitle: 'feat: Player Hub redesign, Collections Center, and UI/UX polish pass',
      },
      {
        category: 'improvement',
        title: 'Player Hub & Static Home — full aesthetic and motion pass',
        description:
          'Static Hub sidebar is now viewport-sticky with a minimum height. ' +
          'Tab switches in both hubs animate with fade + slide via AnimatePresence. ' +
          'Player Hub OverviewTab: Raider Snapshot cards use neutral glass surfaces with white/neutral icon boxes, removing inconsistent accent overuse. ' +
          'SectionLabel dividers replaced with a 3px vertical teal bar. ' +
          'GoalCard redesigned as a compact horizontal row with intent-colored accent bar, circle checkbox, hover-only actions, and inline progress bar. ' +
          'GroupHeroPanel: teal gradient header, stat strip (avg iLv, BiS ready, roster count), role-color left bars on readiness rows. ' +
          'BiS progress bar glows and color-codes by completion percentage. ' +
          'Find a Static: status-colored inset shadow (`open` green / `limited` amber / `closed` neutral) as primary status signal.',
        pr: 144,
        prTitle: 'feat: Player Hub redesign, Collections Center, and UI/UX polish pass',
        internal: true,
      },
    ],
  },
  {
    version: '1.26.1',
    date: '2026-06-24T00:00:00Z',
    title: 'Recurring session scheduler fixes',
    items: [
      {
        category: 'fix',
        title: 'Cancelled occurrence no longer shown as next session',
        description: 'Cancelling a single occurrence of a recurring session now correctly advances the displayed next-session date to the following occurrence instead of continuing to show the cancelled date.',
        pr: 142,
        prTitle: 'fix: recurring occurrence display — timezone weekday, cancelled skipping, card view button',
      },
      {
        category: 'fix',
        title: 'View Occurrences available in card/tile view',
        description: 'The View Occurrences button (calendar icon) was missing when the schedule was displayed in compact card/tile layout. It is now shown consistently regardless of view mode.',
        pr: 142,
        prTitle: 'fix: recurring occurrence display — timezone weekday, cancelled skipping, card view button',
      },
      {
        category: 'fix',
        title: 'Recurring weekdays now match local timezone',
        description: 'Sessions scheduled for Thursday/Sunday in America/Chicago (and other UTC− zones) were displaying as Wednesday/Saturday on the website. The scheduler now uses the session\'s IANA timezone for weekday matching so the displayed day always reflects the wall-clock day where the static is based.',
        pr: 142,
        prTitle: 'fix: recurring occurrence display — timezone weekday, cancelled skipping, card view button',
      },
      {
        category: 'fix',
        title: 'Session cancellations now key on local calendar date',
        description: 'Cancelling a recurring session that runs late at night (e.g. Thu 7 PM CDT, which is Fri midnight UTC) now stores the cancellation against the correct local calendar date — Thursday, not Friday. This prevents the cancelled marker from being misidentified across day-boundary timezones.',
        pr: 142,
        prTitle: 'fix: recurring occurrence display — timezone weekday, cancelled skipping, card view button',
      },
    ],
  },
  {
    version: '1.26.0',
    date: '2026-06-23T12:00:00Z',
    title: 'Collections Center, Suggested Farms & Dawntrail plugin sync',
    highlights: [
      'Player Hub now includes a Collections Center to track mounts, music, weapons, and more',
      'All 8 Dawntrail extreme trial mounts verified for automatic plugin sync',
    ],
    items: [
      {
        category: 'feature',
        title: 'Collections Center — personal reward tracker in Player Hub',
        description:
          'Player Hub → Collections is now a full Collections Center. Track intent (Hunting / Interested / Pass / Hidden) and ownership for mounts, music, minions, weapons, and rare drops from one page. ' +
          'Each reward has a visibility control: Private (only you), Shared with statics (feeds Suggested Farms), or Public on dossier. ' +
          'A share prompt appears when a Hunting or Interested reward is left Private. ' +
          'Browse the full active catalog or filter to your personal list by category, expansion, or content type.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: '7d9e416', message: 'feat(collections): Collections & Farms hub with participant states and drop log' }],
      },
      {
        category: 'improvement',
        title: 'Suggested Farms — smart duty cards surfaced from Player Hub intents',
        description:
          'Static Collections & Farms opens on a Suggested Farms tab driven by Player Hub reward intents and plugin-synced collection facts. Suggestions appear even with no manually created static goals — roster members who share their Player Hub preferences automatically surface their wants to static leads.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: 'd0a03ad', message: 'fix(collections): correct filter chip count semantics and hide phantom Savage chip' }],
      },
      {
        category: 'improvement',
        title: 'Static Browse Catalog — grouped duty cards with full labels',
        description:
          'Static Collections → Browse Catalog now renders grouped duty cards: one card per duty showing all rewards (mount, music, weapons) together. ' +
          'Full source-type label (Extreme / Ultimate / Savage) and expansion name on desktop; compact labels on mobile. ' +
          'Token cost shown as an amber pill. Cards animate on expand/collapse. Badge colors shared from a single config across Player Hub and Static Browse.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: 'bf4c8dc', message: 'feat(collections): redesign catalog as source/duty farm cards' }],
      },
      {
        category: 'fix',
        title: 'Ultimate weapon token cost corrected to 1× per weapon (was 7×)',
        description:
          'Futures Rewritten, Dancing Mad, Dragonsong\'s Reprise, and The Omega Protocol ultimate weapon rows now show 1× totem per weapon — matching the actual in-game exchange. ' +
          'EX mount pity costs (99×) are unaffected. Can-buy scoring now correctly triggers at tokenCount ≥ 1 for ultimates.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: 'bf4c8dc', message: 'feat(collections): redesign catalog as source/duty farm cards' }],
      },
      {
        category: 'fix',
        title: 'Public dossier — Hunting and Interested shown in separate sections',
        description:
          'The public profile dossier now renders "Actively Hunting" and "Interested In" as two distinct labelled sections instead of combining everything under a single "Hunting (N)" header.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: 'bf4c8dc', message: 'feat(collections): redesign catalog as source/duty farm cards' }],
      },
      {
        category: 'improvement',
        title: 'All 8 Dawntrail extreme trial mounts now plugin-ready',
        description:
          'game_mount_id and token_item_id populated for all 8 DT extreme trial farms (Wings of Ruin through Wings of Nihility). IDs verified against Garland Tools API and FFXIV Collect, matching Mount.exd and Item.exd RowIds used by the Dalamud plugin for automatic ownership detection.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: '1e329e3', message: 'feat(collections): expand catalog to all expansions and fix Player Hub sync' }],
      },
      {
        category: 'improvement',
        title: 'Suggested Farms duty cards show expansion tag',
        description: 'Each duty card in Suggested Farms now displays the expansion abbreviation (e.g. DT, EW, SHB) alongside the content-type badge so leads can quickly identify which content tier a suggestion belongs to.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: '8cf366c', message: 'fix(collections): honest chip labels for curated-only categories' }],
      },
      {
        category: 'improvement',
        title: 'Player Hub write-through works without an existing Player Hub profile',
        description: 'Toggling "Wanted" on a mount farm now auto-creates a private Player Hub profile when the user has not yet visited Player Hub, ensuring the intent always reaches Suggested Farms.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: 'd0a03ad', message: 'fix(collections): correct filter chip count semantics and hide phantom Savage chip' }],
      },
      {
        category: 'improvement',
        title: '/xrp resolve-ids — plugin Lumina ID resolver command',
        description:
          'New plugin diagnostic command resolves every catalog mount and token name against local Lumina sheets (Mount.exd / Item.exd). Includes an alias map for catalog display names that differ from Lumina Singular names. Writes collection_resolved_ids.json and auto-POSTs exact matches to the backend.',
        commits: [{ hash: '1e329e3', message: 'feat(collections): expand catalog to all expansions and fix Player Hub sync' }],
        internal: true,
      },
      {
        category: 'fix',
        title: 'C# CollectionSyncResult now includes skippedNoId field',
        description:
          'Plugin-side Models.cs updated to deserialize skippedNoId from the backend sync response, matching the Phase 3 schema change.',
        commits: [{ hash: '1e329e3', message: 'feat(collections): expand catalog to all expansions and fix Player Hub sync' }],
        internal: true,
      },
      {
        category: 'improvement',
        title: 'Bulk mount farm update uses batched write-through',
        description: 'Bulk progress updates now resolve profiles, catalog items, intents, and snapshots in 4 batch queries instead of N per-row queries, reducing database overhead for large statics.',
        commits: [{ hash: 'd0a03ad', message: 'fix(collections): correct filter chip count semantics and hide phantom Savage chip' }],
        internal: true,
      },
    ],
  },
  {
    version: '1.26.0',
    date: '2026-06-21T23:59:00Z',
    title: 'Catalog game ID population — stable plugin sync IDs (Phase 2 & 3)',
    items: [
      {
        category: 'improvement',
        title: 'game_mount_id and token_item_id added to catalog items (EW → ARR)',
        description:
          'CollectionCatalogItem now carries stable Mount.exd and Item.exd IDs for all pre-Dawntrail extreme trial mounts (ARR → EW). Dawntrail IDs are left null pending external Lumina verification — no IDs are guessed.',
      },
      {
        category: 'fix',
        title: 'source_duty_key fallback removed from ownership (Have) path',
        description:
          'Plugin sync no longer sets Have state from source_duty_key alone. Only game_mount_id exact matches can confirm ownership. Mounts in the payload without a stable mount_id are now counted in skipped_no_id. Token count fallback (token_name) is preserved — token updates do not set ownership.',
      },
      {
        category: 'improvement',
        title: 'Catalog audit endpoint — expanded per-expansion and DT breakdown',
        description:
          'GET /api/admin/collection-catalog/audit now reports plugin sync readiness per category and per expansion, with a dedicated dt_detail block listing which DT mount and token IDs are missing.',
      },
      {
        category: 'improvement',
        title: 'Plugin ready / Manual only indicator on mount farm chips',
        description:
          'Subtle Zap icon on mount reward chips indicates whether the plugin can detect ownership automatically (bright = plugin ready when game_mount_id present, dim = manual only). No indicator for orchestrion, minion, or weapon.',
      },
    ],
    internal: true,
  },
  {
    version: '1.26.0',
    date: '2026-06-21T23:00:00Z',
    title: 'Plugin bridge for collection participant states',
    items: [
      {
        category: 'feature',
        title: 'POST /api/plugin/collections/sync — plugin updates your collection states',
        description:
          'New endpoint lets the Dalamud plugin report which mounts you own and how many tokens you hold. Backend matches these to your active collection goals by source_duty_key / trial_id and updates your participant state (Have/token count). Manual Pass is never overwritten.',
      },
      {
        category: 'improvement',
        title: 'Source badges in member rows (Plugin / Hub)',
        description:
          'Member rows in SourceFarmCard now show a small "Plugin" or "Hub" badge when the state was set by the plugin or Player Hub rather than manually.',
      },
      {
        category: 'improvement',
        title: 'Catalog sync import report',
        description:
          'sync_from_ffxiv_collect now returns a detailed report: imported counts per category, skipped total, skipped breakdown by source type, and category counts after the full import.',
      },
      {
        category: 'feature',
        title: 'Plugin: Sync Collections button in Character window tray',
        description:
          'CollectionSyncService reads mount ownership (PlayerState.IsMountUnlocked) and token counts (InventoryManager) from game memory and posts to the new collection sync endpoint. "Sync Collections" appears in the ... overflow menu in the Character sync tray.',
      },
    ],
    internal: true,
  },
  {
    version: '1.26.0',
    date: '2026-06-21T20:00:00Z',
    title: 'Collections redesigned as source/duty farm cards',
    highlights: [
      'Collections now shows one card per duty (mount + music + minions in one place)',
      'Category chips hide when empty, Minions tab now has curated trial content',
    ],
    items: [
      {
        category: 'feature',
        title: 'Source/duty farm cards replace flat reward rows',
        description:
          'Collections & Farms groups all rewards from the same extreme/savage/ultimate into one card — mount, music, minion, and weapons appear together instead of as separate disconnected rows. Cards have colored left borders (amber=Extreme, red=Savage, blue=Ultimate) and expand to show participants, token exchange info, and a Copy Farm Plan button for Discord.',
        pr: 141,
        prTitle: 'feat(collections): Collections Center, Suggested Farms & Dawntrail plugin sync',
        commits: [{ hash: 'bf4c8dc', message: 'feat(collections): redesign catalog as source/duty farm cards' }],
      },
      {
        category: 'improvement',
        title: 'Category chips now show counts and hide when 0',
        description:
          'The Mounts/Music/Minions/Weapons/Rare filter chips only appear when there is at least one farm in that category. Selecting a chip narrows the visible cards without destroying the grouping. Search and source-type (Extreme/Savage/Ultimate) + expansion filters also apply.',
      },
      {
        category: 'fix',
        title: 'Minions tab no longer empty — curated trial minions added',
        description:
          'Four trial minions (Wind-up Ultros, Poogie, Seikret Fledgling, Vigorwasp) are now seeded as curated catalog entries so the Minions chip always has content even before the FFXIV Collect sync runs.',
      },
    ],
  },
  {
    version: '1.26.0',
    date: '2026-06-21T18:00:00Z',
    title: 'FFXIV Collect background sync for mounts, minions, orchestrion',
    items: [
      {
        category: 'improvement',
        title: 'Catalog auto-syncs from FFXIV Collect on first server start',
        description: 'Background task runs 5 seconds after startup and imports mounts, minions, and orchestrion from FFXIV Collect if not already synced. Fixes pagination bug (count vs total), source duty name extraction, and owned-percent parsing. Curated internal rows always take precedence via Python-level deduplication.',
      },
    ],
    internal: true,
  },
  {
    version: '1.26.0',
    date: '2026-06-21T12:00:00Z',
    title: 'Full orchestrion roll catalog — all expansions, no live fetch',
    items: [
      {
        category: 'fix',
        title: 'Music tab populated with 38 curated orchestrion rolls (HW–DT)',
        description: 'All orchestrion rolls farmable from extreme trials are now hardcoded in the curated catalog — no FFXIV Collect API call required. Data sourced from the FFXIV wiki covers every extreme from Heavensward through Dawntrail (38 rolls). Also corrects two previously wrong ShB entries: Castrum Marinum drops "The Black Wolf Stalks Again" (not "Rise") and Cloud Deck drops "In the Arms of War" (not "Black & White"). The background auto-sync that caused 5-minute startup hangs is removed.',
      },
    ],
    internal: true,
  },
  {
    version: '1.26.0',
    date: '2026-06-21T00:00:00Z',
    title: 'Collections catalog expanded — all expansions + Player Hub sync',
    items: [
      {
        category: 'fix',
        title: 'Collections catalog expanded to all expansions',
        description: 'Browse Catalog now shows mounts and ultimate weapons for Shadowbringers, Stormblood, Heavensward, and A Realm Reborn. Endwalker data corrected (mount names, totem names, and missing Endsinger entry). All catalog entries now carry a source_duty_key matching the internal trial ID so the Player Hub collections tab and group catalog stay in sync.',
      },
      {
        category: 'fix',
        title: 'Player Hub collection suggestions include group goal participation',
        description: 'When a static group tracks a Collection Goal and a member has logged participation, that farm now surfaces as a Player Hub collection suggestion — bridging group goal activity into the personal collections view.',
      },
    ],
    internal: true,
  },
  {
    version: '1.26.0',
    date: '2026-06-20T00:00:00Z',
    title: 'Collections & Farms Hub',
    items: [
      {
        category: 'feature',
        title: 'Collections & Farms Hub',
        description: 'Backend models, router, and store for collection goals with participant states (need/want/have/pass), drop log, priority modes, and participant summary counts on the goal list.',
      },
    ],
    internal: true,
  },
  {
    version: '1.26.0',
    date: '2026-06-19T10:00:00Z',
    title: 'Split Clear Planner, Loot Intelligence & Character Registry',
    highlights: [
      'Plan main/alt split runs with per-player Run A / Run B assignments and weekly clear tracking',
      'Loot drop recommendations rank candidates by character identity, weapon priority, and loot history',
    ],
    items: [
      {
        category: 'feature',
        title: 'Split Clear Planner for raid statics',
        description: 'Leads can enable a split-clear planning board under the Roster tab. Each member gets a row for their main and alt character, Run A / Run B assignments, loot target notes, and per-run weekly clear checkboxes. Weekly clear status is manually tracked; no lockout detection is performed.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'feature',
        title: 'Generate Draft split plan',
        description: 'The Split Clear Planner can generate a suggested draft from existing Lodestone data and weapon priorities with a confidence badge, per-player suggestions, and a change summary before applying. Dismissing the draft discards it without saving.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Split Clear Composer — redesigned planning flow',
        description: 'The split-clear board is a three-state composer: empty state with source previews, draft-review panel with Run A / Run B side-by-side panels, and a manage board.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Character-linked split assignment composer',
        description: 'Split Clear Planner reads linked Player Hub characters instead of requiring manual text entry. Each roster member\'s characters appear as selector chips; leads pick which goes into Run A and which into Run B.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Weighted draft scoring with per-player reasons',
        description: 'Draft generation uses a weighted scoring system and surfaces per-player reasons in a collapsible "Why these assignments?" panel.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'feature',
        title: 'Roster → Characters sub-tab',
        description: 'A new "Characters" sub-tab in the Roster segmented control. Leads can link Player Hub characters or add manual entries with main/alt/substitute roles and an optional job tag.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Split Planner uses registered character list',
        description: 'The draft generator prefers static character registrations (when available) over the full Player Hub profile when building character candidate lists.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Loot Log records the receiving character',
        description: 'When logging a drop or book purchase, a character picker appears for any player who has registered characters. The primary character is pre-selected; you can switch to any alt.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Priority view shows registered character context',
        description: 'Weapon Priority cards display the registered character name next to each entry when one is linked to that player and job. Character context is additive and degrades gracefully when no registration exists.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Team Summary "Mains only" filter',
        description: 'A new toggle in the Team Summary header filters the progress table to roster players whose registered role is "main". Hidden for statics without character registrations.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'feature',
        title: 'Loot drop recommendations in Log Loot',
        description: 'When logging a drop or weapon coffer, a ranked candidate list shows who should receive the item and why. Combines registered character identity, weapon priority rank, BiS need, and loot log history. Leads can always override.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Weapon coffers use existing weapon priority',
        description: 'The recommendation panel ranks weapon coffer candidates using the static\'s current weapon priority order. Priority rank #1 receives the highest bonus; players whose weapon is already received are deprioritised.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'fix',
        title: 'Backend resolves Player Hub character name when snapshotting loot',
        description: 'Loot log entries for Player Hub linked registrations now auto-resolve the character name from the linked PlayerCharacter record so the snapshot is always populated.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'fix',
        title: 'Recurring sessions display the next upcoming date',
        description: 'Session cards for recurring events now show the next scheduled occurrence rather than the original creation date.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'fix',
        title: 'Cancel a single occurrence without deleting the series',
        description: 'The delete button on recurring session cards opens a choice: "Cancel [date] only" or "Delete entire series." Cancelling one occurrence marks it as skipped while leaving all future occurrences intact.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Track whether a weapon was a direct drop or weapon coffer',
        description: 'The Quick Log Weapon modal now has a "Via weapon coffer" checkbox. The weapon priority card shows a Drop or Coffer badge next to each player who has already received their weapon this tier.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'improvement',
        title: 'Split Clear board auto-refreshes after linking characters',
        description: 'Returning to the Roster tab after linking characters on the Profile page (Sync Center) now silently re-fetches split-clear data so the character chips appear without a manual page refresh.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
      {
        category: 'feature',
        title: 'Dalamud plugin: Split Clear overlay',
        description: 'The in-game plugin shows a Split Clear overlay when you enter a savage raid with split-clear mode active. It displays your run assignment (Run A or Run B), your character and world for that run, your loot target, and your teammates in the same run. A "Mark Run Cleared" button updates the split-clear status for all players in your run at once.',
        pr: 140,
        prTitle: 'feat: Split Clear Planner, Loot Intelligence, Character Registry, and Plugin Overlay',
      },
    ],
  },
  {
    version: '1.25.0',
    date: '2026-06-18T00:00:00Z',
    title: 'Gear Sync, Scheduling, and Discord Delivery',
    highlights: [
      'Recurring raid schedules now power Discord events and reminders together',
      'Gear imports, BiS comparisons, and Player Hub sync are more reliable',
    ],
    items: [
      {
        category: 'feature',
        title: 'Recurring events: view and cancel individual occurrences',
        description: 'Recurring raid sessions now show a "View occurrences" calendar button that lists the next 4 weeks of upcoming dates. Leads can cancel individual occurrences without affecting the whole series, and restore them later.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'feature',
        title: 'Discord events and reminders share one raid schedule',
        description: 'Native Discord scheduled events and webhook reminders now derive from the same generated raid occurrence. Event edits, one-off cancellations, and recurring times stay aligned, while a failure in one Discord delivery path no longer blocks the other.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'feature',
        title: 'Discord Guild Events: official bot via install-claim flow',
        description: 'Discord Events now use a shared XIVRaidPlanner bot instead of per-static bot tokens. Leads connect their server in one click — generate a link code, invite the bot, run /xrp link <code> — no token management required. Upcoming occurrences can include their event banner and planner link, while the integrations panel shows connection status, permission health, and Sync/Disconnect actions.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'Stale app chunk recovery',
        description: 'Minor bug fix: browsers with an older cached app shell now reload once and show a clear update message instead of getting stuck on a generic dynamic import error after deployments.',
        pr: 136,
        prTitle: 'fix: recover stale chunks and stabilize scheduler availability',
      },
      {
        category: 'fix',
        title: 'Scheduler drag selection reliability',
        description: 'Scheduler drag-selection no longer misses slots when selecting another column while previous slot updates are still saving or animating. Cross-midnight preset views now map after-midnight slots to the next day so Prime raid time, Evening, and Full day stay consistent.',
        pr: 136,
        prTitle: 'fix: recover stale chunks and stabilize scheduler availability',
      },
      {
        category: 'fix',
        title: 'Windows dev startup resilience',
        description: 'The local development startup script now resolves Windows npm/pnpm command shims before launching the frontend server, preventing PowerShell from trying to execute a .ps1 shim as a Win32 application. The backend example env also documents optional Discord bot/interactions variables used by local Discord event testing.',
        pr: 136,
        prTitle: 'fix: recover stale chunks and stabilize scheduler availability',
      },
      {
        category: 'fix',
        title: 'Leads can now access group settings',
        description: 'The settings gear icon in the group header was previously only visible to the Owner. Leads can now open group settings to manage roster, tiers, invitations, and other options. The destructive "Delete Static" action remains restricted to the Owner only.',
        pr: 134,
        prTitle: 'hotfix: allow leads to access group settings',
      },
      {
        category: 'fix',
        title: 'Plugin collection sync now feeds Player Hub first',
        description: 'Mount and token syncs from the plugin now update Player Hub collection goals first, then mirror that same collection progress into Static Mount Farms for every static the player belongs to.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'Ultimate farm catalog token metadata completed',
        description: 'Added curated one-token exchange metadata for all Ultimate reward farms, including Dreadwyrm, Ultima, Colossus, Dragonsong, Omega, Oracle, and Mad Harlequin totems with their weapon set exchanges.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'BiS checks now handle swapped ring slots',
        description: 'Gear sync now treats the two ring slots as an interchangeable pair, so correct Tome/Raid rings equipped in the opposite order no longer show as BiS mismatches.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'XIVGear links now populate selected BiS sets',
        description: 'Pasted XIVGear sheet links now use the full URL import path and preserve the chosen set index, so linked BiS targets populate the intended gear check instead of silently using the wrong set.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'improvement',
        title: 'XIVGear sheet imports can show multiple set options',
        description: 'When a XIVGear sheet contains several sets, the BiS import flow now asks which set to link and shows labels with set name, job, GCD, and original set index.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'improvement',
        title: 'Static invite links can be permanent',
        description: 'Static leads can now create invite links that never expire. Existing 7-day invites still keep their normal expiration behavior, and revoked permanent invites remain disabled.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'Objectives panel moved to compact right-rail layout',
        description: 'The Objective Command Center no longer renders as large horizontal cards in the center column. Official Objectives, Active Farms, and Member Interest are now shown as compact rows in the right-side Goals & Objectives panel, keeping the Overview to one screen at 1080p.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'Notification badge and panel count stay in sync',
        description: 'The notification badge now reflects both server notifications and unread release notes, so the displayed count always matches what you see when the panel opens. The panel also fetches the latest server notifications each time it is opened, preventing stale counts mid-session.',
        pr: 133,
        prTitle: 'feat: v1.24.0 — Goals Alignment, Multi-BiS, Notification Center, Objective Command Center, Fit Scores, Application Review 2.0',
      },
      {
        category: 'fix',
        title: 'Anonymous activity preference now applies to activity log entries',
        description: 'Enabling "Anonymous Activity" in the user menu now correctly anonymizes your name in the static activity feed going forward. Previously the preference was stored but not applied when writing new entries, so your name would still appear regardless of the setting.',
        pr: 133,
        prTitle: 'feat: v1.24.0 — Goals Alignment, Multi-BiS, Notification Center, Objective Command Center, Fit Scores, Application Review 2.0',
      },
      {
        category: 'fix',
        title: 'Discord webhook failures now alert leads and surface delivery status inline',
        description: 'When a scheduled session or reminder fails to post to Discord, all group leads and the owner receive a notification with the HTTP error details. The Integrations settings panel now also shows the status code and error text from the most recent failed delivery beneath the webhook status chip.',
        pr: 133,
        prTitle: 'feat: v1.24.0 — Goals Alignment, Multi-BiS, Notification Center, Objective Command Center, Fit Scores, Application Review 2.0',
      },
      {
        category: 'fix',
        title: 'BiS presets automatically fetch gear data when added',
        description: 'Adding a preset from the "Add Preset" tab now immediately retrieves full gear slot data (item names, item level, materia) from XIVGear after the targets are created. The preset\'s purpose is also derived from its category (Savage, Ultimate, etc.) rather than always defaulting to Savage.',
        pr: 133,
        prTitle: 'feat: v1.24.0 — Goals Alignment, Multi-BiS, Notification Center, Objective Command Center, Fit Scores, Application Review 2.0',
      },
      {
        category: 'fix',
        title: 'Claiming a roster slot now auto-links your Player Hub BiS',
        description: 'When a player claims their slot in the static roster, BiS gear items and currently-equipped gear are now both automatically pulled from Player Hub. The BiS target is fetched from XIVGear or Etro if not already cached. The player\'s latest gear snapshot from Player Hub is used to populate the "currently wearing" comparison immediately — showing BiS matched, upgrade needed, or not detected without requiring a Lodestone sync or manual import. Leads assigning a member receive the same treatment. Everything can still be overridden manually.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: 'Player Hub syncs now propagate live to roster slots',
        description: 'When a player syncs in Player Hub (via plugin or Lodestone), all roster slots they hold are updated immediately. Gear data (equipped vs BiS comparison) propagates per-job. Character identity (name, world, avatar) propagates across all slots — so name changes, server transfers, and new avatar imports no longer require a re-claim or manual roster edit.',
        pr: 135,
        prTitle: 'feat: improve gear sync, scheduling, and Discord delivery',
      },
      {
        category: 'fix',
        title: '"This static" filter now correctly shows all group notifications',
        description: 'Vote notifications, webhook failure alerts, and other group-scoped messages were previously excluded from the "This static" notification filter because they rely on URL matching, which could fail if the URL format varied. Notifications are now tagged with their group ID at creation time and matched precisely — no more missing notifications in this view.',
        pr: 133,
        prTitle: 'feat: v1.24.0 — Goals Alignment, Multi-BiS, Notification Center, Objective Command Center, Fit Scores, Application Review 2.0',
      },
    ],
  },
  // ── v1.24.0 ──────────────────────────────────────────────────────────────
  {
    version: '1.24.0',
    date: '2026-06-15T00:00:00Z',
    title: 'Goals Alignment, Multi-BiS, and Recruitment Intelligence',
    highlights: ['Static Objectives & goal alignment', 'Personalized fit scores on Static Finder'],
    items: [
      // ── Goals Alignment V1.1 ────────────────────────────────────────────
      {
        category: 'feature',
        title: 'Static Objectives & Content Suggestions',
        description:
          'Leads can now define static objective goals (Savage BiS, Ultimate Clear, Mount Farm, etc.) with priority levels (Required, Preferred, Optional). Any member can propose content suggestions and the group votes on them; leads can promote a winning suggestion directly into a static objective goal.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'feature',
        title: 'Roster alignment badges per member',
        description:
          "The Members panel now shows a compact color-coded badge for each member indicating how well their public goals align with the static's objectives: green dots for aligned goals, yellow for partial, red for conflicts, and grey for missing data. Hovering shows a breakdown count.",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'feature',
        title: 'Goal alignment captured on join requests',
        description:
          "Applicant goal alignment is now captured at apply time and shown in the Recruitment Dossier. Leaders instantly see how well each applicant's public goals match the static's objectives — without the applicant needing to change anything.",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'feature',
        title: 'Declare matchable personal goals using static objective categories',
        description:
          'The goal creation flow now lets you choose between a private personal task (no matching) and a matchable personal objective that uses the same category taxonomy as static goals (Savage BiS, Ultimate Clear, etc.). Matchable goals are used for roster alignment, Static Finder, and join-request scoring.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'feature',
        title: 'Static Objectives widget on Overview',
        description:
          "The Overview page right column now shows a compact list of the static's active objective goals (category + priority). Owners and leads see a \"Manage goals →\" link; members see \"View goals →\".",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Overview Goals & Farms module unifies objectives, farms, and suggestions',
        description:
          'The three separate Overview widgets (Static Objectives, Collection Goals, Member Interest) are now one cohesive "Goals & Farms" card with sub-sections for official objectives, active reward farms, and open member suggestions.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Discovery page filters by objective category and hides goal conflicts',
        description:
          "Static listing cards now show the group's objective categories. Logged-in users with a public Player Hub profile can filter by objective category and optionally hide statics whose goals conflict with their own.",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Privacy-safe goal matching',
        description:
          'All goal alignment checks use only goals the player has marked public. Private goal text is never included in join-request snapshots or API responses.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Settings tabs reduced from 7 to 5',
        description:
          'Static Settings previously had 7 tabs that caused horizontal scroll on smaller screens. Discovery, Invitations, and Join Requests are now consolidated into a single Recruitment tab, and Goals is relabelled "Goals & Farms".',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Recruitment tab now has four focused sub-sections',
        description:
          'Recruitment splits into Overview (status cards, pending application CTA), Listing (the full Static Finder form), Requests (join request review), and Invitations — each independently scrollable.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Goals & Farms tab has four focused sub-sections',
        description:
          'Goals & Farms separates Official Objectives, Collection Goals (farms), and Content Suggestions into their own sub-sections under an Overview card that shows counts and CTAs at a glance.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'improvement',
        title: 'Collection Goals: Ultimate as a first-class content type',
        description:
          "Collection goals now separate what you're tracking (reward type) from where it comes from (content type). Ultimate is no longer bundled under Savage — create an Ultimate goal, pick from six preset duties (FRU, TOP, DSR, TEA, UwU, UCoB), and the creation flow is now a guided wizard.",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'fix',
        title: 'Applicants no longer see repeated permission errors on static pages',
        description:
          "Pending applicants visiting a discoverable static's Overview, Schedule, or Mount Farms pages no longer receive repeated 'You are not a member' toast errors. Member-only API calls are now skipped until the join request is accepted.",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'fix',
        title: 'Objectives panel no longer shows "Failed to fetch" during unrelated errors',
        description:
          "The Static Objectives panel in Settings previously shared a single error field with all other objective store operations. A failure in any operation would surface a raw error string. The objectives error is now tracked separately with a friendly 'Couldn't load objectives.' message and Retry button.",
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      // ── Notification Center ──────────────────────────────────────────────
      {
        category: 'feature',
        title: 'Notification Center',
        description:
          'Clicking the unread badge in the user menu now opens a Notification Center modal. See notification titles, bodies, and timestamps; click any notification with a link to navigate directly; mark individual notifications read or use "Mark all read" at the bottom.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'fix',
        title: 'Unread count now correctly reflects server read state',
        description:
          'The notification store was using camelCase field names that did not match the snake_case JSON the API returns, causing the unread count to always equal the total. Fields are now correctly mapped.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'fix',
        title: 'Suggestion vote notifications link to the correct location',
        description:
          'Notifications created when a member votes on a content suggestion previously used the static UUID and linked to Settings → Goals. They now use the share code and link to the Overview Goals & Farms module.',
        pr: 131,
        prTitle: 'feat(goals-v1.1): static objectives, content suggestions, voting, roster alignment, discovery filters',
      },
      {
        category: 'fix',
        title: 'Self-vote no longer creates a spurious notification',
        description:
          'Voting on your own content suggestion no longer triggers a notification to yourself. Duplicate vote-update notifications are also suppressed.',
        pr: 134,
        prTitle: 'fix(notifications): Notification Center polish',
      },
      {
        category: 'fix',
        title: 'Overview notification rail shows only current-static highlights',
        description:
          'The Overview rail now shows contextual static items (pending applications, upcoming sessions) rather than items from the global inbox.',
        pr: 134,
        prTitle: 'fix(notifications): Notification Center polish',
      },
      // ── Multi-BiS ───────────────────────────────────────────────────────
      {
        category: 'feature',
        title: 'Shared Multi-BiS target system',
        description:
          'BiS target sets are now shared across Player Hub and roster views via a unified backend table. Each player/job can hold multiple named targets (Savage, Farm, Speed, etc.); one is marked active at a time. A new BiS Target Manager modal replaces both the old Player Hub modal and the localStorage-only roster panel.',
        pr: 132,
        prTitle: 'feat(bis): Multi-BiS persistence, privacy, compare UI, roster migration',
      },
      {
        category: 'improvement',
        title: 'Multi-BiS: persistence, privacy, and expanded purposes',
        description:
          'BiS targets now persist to the backend exclusively — the old localStorage-only roster panel is retired. Targets support a "visible to members" toggle (private by default). Purpose options expanded to include Savage Prog, Savage Reclear, Week 1, Alt Job, and Parse. Job cards show a live compare status when both gear and a BiS target are present.',
        pr: 132,
        prTitle: 'feat(bis): Multi-BiS persistence, privacy, compare UI, roster migration',
      },
      {
        category: 'improvement',
        title: 'Sync tab restructured into five focused sections',
        description:
          'The Player Hub Sync tab now has five clearly separated sections: Sync Status, Sync Sources, Sync Coverage, Sync Log, and Privacy — replacing one long undifferentiated panel.',
        pr: 132,
        prTitle: 'feat(bis): Multi-BiS persistence, privacy, compare UI, roster migration',
      },
      {
        category: 'improvement',
        title: 'Jobs & Gear adds "Manage Sync" shortcut',
        description:
          '"Manage Sync" button in the Jobs & Gear header navigates directly to the Sync tab, making the connection between the two surfaces discoverable.',
        pr: 132,
        prTitle: 'feat(bis): Multi-BiS persistence, privacy, compare UI, roster migration',
      },
      {
        category: 'improvement',
        title: 'Activity feed uses cleaner labels',
        description:
          'Anonymous totem updates now read "A member updated collection progress", manual updates read "updated … progress", and the plugin aggregate reads "Shared mount data updated".',
        pr: 132,
        prTitle: 'feat(bis): Multi-BiS persistence, privacy, compare UI, roster migration',
      },
      {
        category: 'fix',
        title: 'Rate limiter test isolation fixed',
        description:
          'The shared in-memory rate limiter was causing order-dependent flakiness in the test suite. Fixed with a three-layer autouse fixture; tests that need real rate-limit behavior opt in explicitly.',
        pr: 132,
        prTitle: 'feat(bis): Multi-BiS persistence, privacy, compare UI, roster migration',
      },
      // ── Objective Command Center ─────────────────────────────────────────
      {
        category: 'feature',
        title: 'Objective Command Center on Overview',
        description:
          'Static leads now see a per-objective dashboard card on the Overview that links roster readiness, goal alignment (public goals only), BiS readiness (public targets only), linked collection goals, next scheduled session, and a suggested next action into one actionable summary.',
        pr: 133,
        prTitle: 'feat(overview): Objective Command Center',
      },
      // ── Static Finder Fit Score ──────────────────────────────────────────
      {
        category: 'feature',
        title: 'Static Finder shows personalized fit scores',
        description:
          'Authenticated users with a Player Hub profile now see a deterministic fit summary on each static listing card: goal alignment, job match, schedule overlap, comms compatibility, and BiS readiness. Private goals and BiS targets are never used.',
        pr: 135,
        prTitle: 'feat(discovery): Static Finder fit score',
      },
      {
        category: 'improvement',
        title: 'Static Finder adds fit-based filters',
        description:
          'New filter controls let players hide goal conflicts, require schedule overlap, and filter by language directly from the discovery page.',
        pr: 135,
        prTitle: 'feat(discovery): Static Finder fit score',
      },
      // ── Application Review 2.0 ───────────────────────────────────────────
      {
        category: 'improvement',
        title: 'Application review modal reorganized into clear sections',
        description:
          'The join request review modal now shows Applicant Snapshot, Job Fit, Gear & BiS (public only), Goal Alignment counts, Schedule & Comms, and a sticky Decision Panel — replacing one long unsectioned form.',
        pr: 136,
        prTitle: 'feat(recruitment): Application Review 2.0',
      },
      {
        category: 'improvement',
        title: 'Applications snapshot fit data at submission time',
        description:
          "When a player submits a join request, their public goals, public BiS target name, gear summary, and schedule overlap are snapshotted so leads see stable data even after the applicant's profile changes.",
        pr: 136,
        prTitle: 'feat(recruitment): Application Review 2.0',
      },
    ],
  },
  {
    version: '1.23.8',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'fix',
        title: 'Recent Activity no longer leaks plugin sync actor names',
        description:
          'Plugin-sourced mount and totem rows now show "A member obtained…" instead of the player\'s name, preventing personal plugin sync details from appearing on the Static Overview. Manual entries continue to show the actor name. The old ambiguous "Plugin synced N mounts" aggregate is replaced with "Shared mount data synced" (system-level, no actor count).',
      },
      {
        category: 'improvement',
        title: 'Activity privacy model: static vs personal separation',
        description:
          'Derived activity rows are now tagged with visibility (static/private) and actor display (named/anonymous/system). Static Overview only shows static-scoped rows. Plugin sync personal details carry visibility: private and are filtered out at the derivation layer before they can reach the UI.',
      },
      {
        category: 'improvement',
        title: 'Dossier modal entrance animation tightened',
        description:
          'JoinRequestReviewModal now uses scale 0.98 → 1.0 (was 0.96) with y 8px → 0 and a 180ms backdrop fade, giving the Recruitment Dossier a more polished entrance. Animation is disabled when prefers-reduced-motion is set.',
      },
      {
        category: 'improvement',
        title: 'Recent Activity and Collection Goals rows animate on insert',
        description:
          'New activity rows fade/slide in at 140ms when they appear. Collection goal rows use framer-motion layout animations for add/remove. All animations are skipped automatically under prefers-reduced-motion.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.7',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'feature',
        title: 'Collection Goals: group-level farm tracking with server-side persistence',
        description:
          'Leads and owners can now create, edit, and delete Collection Goals directly from the Static Overview. Supported types: mount, token/totem, minion, orchestrion roll, glamour, and custom reward. Token goals show a current/target counter. Goals persist to the database (owners and leads only; members are view-only, enforced server-side). Empty state guides users: "Track mounts, tokens, and rewards your group wants to farm." Raid progression is intentionally excluded to keep Collection Goals separate from tier work.',
      },
      {
        category: 'improvement',
        title: 'Schedule Farm carries duty context into CreateSessionModal',
        description:
          '"Schedule Farm" on the Static Overview now pre-fills the CreateSessionModal with the farm\'s duty name, content type, and member-need counts instead of just navigating to the Schedule tab empty-handed. The event-bus handoff preserves all farm context across the tab switch.',
      },
      {
        category: 'fix',
        title: 'Recent Activity populates on first Overview visit',
        description:
          'mount farm progress is now fetched on Overview mount so Recent Activity rows appear immediately — no longer requires visiting the Mount Farms tab first.',
      },
      {
        category: 'improvement',
        title: 'Preview application and Review Dossier now draw from the same data source',
        description:
          'A shared normalizeApplicationSnapshot() mapper is used by both the compact Command Brief preview and the Join Request Review Modal Dossier, ensuring the two views show consistent field values and copy.',
      },
      {
        category: 'improvement',
        title: 'Raid Prep rows are keyboard-accessible buttons',
        description:
          'Each player row in the Raid Prep section is now a focusable button that navigates to the Roster tab, with hover/focus states and proper aria-labels.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.6',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'improvement',
        title: 'Overview: Recent Activity, Best Next Farm, and Collection Goals',
        description:
          'Static Overview now surfaces mount farm activity. Recent Activity (center column) shows up to 5 derived rows from mount farm progress data — who obtained a mount, updated currency, or started tracking — without flooding Notifications. Best Next Farm (right column) shows the top scorer from the recommendation engine with a Schedule Farm CTA. Collection Goals copy updated to "No static collection goals yet" with a Create Static Goal CTA. Routine mount tracking events are separated from actionable notifications.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.5',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'fix',
        title: 'Static Overview V1 correctness pass',
        description:
          'Pending applications now appear in the notification rail (not suppressed by deduplication). Application teaser merged into Command Brief as an ivory/gold parchment inset — no longer a separate dark card. "Static Readiness" renamed to "Raid Prep" with compact per-member text rows (iLv · BiS · readiness). "Not rated" readiness label corrected to "Not self-rated". Application preview now shows the submitted readiness badge and consistent gear copy. Backend permission tests confirm lead can accept/decline and regular members are blocked via direct API.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.4',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'improvement',
        title: 'Static Overview dashboard redesigned',
        description:
          'The Overview tab now uses an asymmetric three-column layout with a Command Brief status bar, a dark-themed application teaser card, and a renamed Static Readiness section showing per-member iLv, BiS progress, and readiness state. Notification deduplication prevents the same application from appearing in both the notification rail and the featured teaser.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.3',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'fix',
        title: 'Discord session preview no longer posts twice',
        description:
          'The "Post latest session" button now uses deduplication: repeated posts edit the existing Discord message instead of creating duplicates. A loading state on the button prevents double-clicks.',
      },
      {
        category: 'improvement',
        title: 'Jobs & Gear card cleanup',
        description:
          'Plugin-synced job cards no longer show debug metadata. "Unknown" readiness is hidden when gear exists, "Below target" / "Missing gear" badges are now contextually accurate, and Ultimate weapon coffer rows in Collections show the duty name as the primary title.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.2',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'feature',
        title: 'Multi-job saved gearset sync',
        description:
          'The plugin now reads all saved gearsets from the game and uploads them in one batch. Each job with a saved gearset gets its own gear snapshot. Jobs without saved gearsets remain manual.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.1',
    date: '2026-06-11T00:00:00Z',
    items: [
      {
        category: 'fix',
        title: 'Gear sync freshness accuracy',
        description:
          'Plugin gear sync no longer updates the "synced at" timestamp when the gear payload is identical to existing data. A separate plugin heartbeat timestamp tracks connection status independently.',
      },
    ],
    internal: true,
  },
  {
    version: '1.23.0',
    date: '2026-06-08T08:00:00Z',
    title: 'Solo Player Hub & Join Requests',
    highlights: [
      'Your raider profile for statics, schedules, and applications',
      'Request to Join with profile-connected applications',
    ],
    items: [
      {
        category: 'feature',
        title: 'Schedule reminders and availability control',
        description:
          'Added reminder presets for at-start, 15-minute, 1-hour, 6-hour, 12-hour, and 24-hour reminders, Ultimate scheduling, and per-session availability tracking controls for fixed-session statics.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'improvement',
        title: 'Jobs & Gear sync polish',
        description:
          'Jobs & Gear now keeps gear attached to the matching job profile, hides full item lists until opened, and makes Plugin, Lodestone fallback, Manual, and Imported gear freshness clear.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'fix',
        title: 'Sync Center and Ultimate session drafts',
        description:
          'Sync Center now uses a plugin-first setup flow with fallbacks tucked into advanced options, and creating a session from Ultimate content now opens an Ultimate draft with the correct duty and neutral session copy.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Player Hub raider profile',
        description:
          'Player Hub is now organized around Overview, Sync, Jobs & Gear, Collections, Availability, Goals, and Share. Keep your raider profile current in one place for applications, schedules, roster links, farm recommendations, and future matching features.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Application snapshots from Player Hub',
        description:
          "Request to Join keeps a copy of your selected character, job, readiness, gear, availability summary, sharing state, and selected alt/flex job details when you apply. Private notes and goals stay private, while exact availability windows are included only when the applicant opts in.",
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Recruitment Dossier — parchment review modal',
        description:
          'Parchment-style recruitment dossier modal for reviewing applications. Shows character avatar, name, world, job, gear level, readiness, alt jobs, availability, Discord handle, and static fit matching with an authentic Grand Company aesthetic.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Add to Roster onboarding',
        description:
          'After accepting an applicant, leaders can add them to the roster with prefilled character data. Roster slot includes name, job, world, avatar, and Lodestone ID.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Character linking & gear sync',
        description:
          'Search and link your FFXIV character from Lodestone with gear preview. Refresh the currently equipped job from Lodestone fallback, or use plugin uploads for job-matched gear freshness.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Main & alt job tracking',
        description:
          'Track main, preferred alt, flex, emergency, and casual jobs with readiness status. Saved gear auto-links to matching job profiles.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Personal availability configuration',
        description:
          "Set per-day availability windows to share with statics. Availability is included in applications at the applicant's chosen detail level (summary or exact windows).",
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Goals & collections tracking',
        description:
          'Track FFXIV in-game goals — BiS targets, mounts, titles, and custom objectives. Collections tab shows mounts, minions, and ultimate weapon coffers.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Share & application preview',
        description:
          'Enable a shareable link to your profile. The application preview shows exactly what static leads see: job, gear level, availability, and readiness in a premium parchment dossier card.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
      {
        category: 'feature',
        title: 'Static home dashboard',
        description:
          'New Home tab for static groups: roster quick-stats (size, avg iLv, pending apps), next scheduled session, and a pending applications panel for leaders.',
        commits: [{ hash: '05a4b7b', message: 'feat: add solo player hub foundation' }],
      },
    ],
  },
  // ── Upstream entries (origin/main) ─────────────────────────────────────
  {
    version: '1.22.6',
    date: '2026-06-08T06:00:00Z',
    title: 'Release notes show pull requests',
    items: [
      {
        category: 'improvement',
        title: 'Release entries now link to their pull request, with a title',
        description:
          'Each release item now shows the pull request that introduced it — with the PR title next to the number — and keeps its commit links where available. Every past entry was backfilled, so the references are complete instead of showing a bare number.',
        pr: 128,
        prTitle: 'feat(release-notes): show PR titles + backfill PR links across all entries',
      },
    ],
  },
  {
    version: '1.22.5',
    date: '2026-06-08T04:00:00Z',
    title: 'Release notes commit links',
    items: [
      {
        category: 'fix',
        title: 'Fixed broken "pending" commit links on this page',
        description:
          'Some release entries showed a "pending" commit link that led to a 404 — a placeholder used while a change is still in review. Those now link to the pull request that introduced the change, and the page no longer shows dead links for entries that are still mid-review.',
        pr: 127,
        prTitle: 'fix(release-notes): fix broken commit links + adopt PR-link model',
      },
    ],
  },
  {
    version: '1.22.4',
    date: '2026-06-08T02:00:00Z',
    title: 'Player name editing fix',
    items: [
      {
        category: 'fix',
        title: 'Typing a space no longer drops you out of name editing',
        description:
          'When renaming a player, pressing the space bar used to deselect the field and stop the edit, making it impossible to enter names with spaces. Spaces (and every other key) now stay in the name box until you press Enter or click away.',
        pr: 125,
        prTitle: 'fix(player): keep focus when typing a space while editing a name',
      },
    ],
  },
  {
    version: '1.22.3',
    date: '2026-06-08T00:00:00Z',
    title: 'Documentation accuracy pass',
    items: [
      {
        category: 'improvement',
        title: 'Documentation refresh',
        description:
          'Audited the in-app guides (Quick Start, How-To, Gear Math, Privacy, Roadmap, API) and the developer docs against the current code. Reconciled the roadmap and status to reflect shipped features (scheduling, Lodestone sync, mount farms, plugin sign-in, static discovery), and corrected stale labels, the share-code length, priority-formula details, and gearing material costs.',
        pr: 123,
        prTitle: 'docs: comprehensive documentation audit & accuracy pass',
      },
    ],
    internal: true,
  },
  {
    version: '1.22.2',
    date: '2026-06-07T00:00:00Z',
    title: 'Discord Schedule Links',
    highlights: ['Production Discord planner links', 'Schedule reminder mention controls'],
    items: [
      {
        category: 'fix',
        title: 'Discord planner links',
        description:
          'Schedule announcements and reminders now link to the deployed planner instead of localhost, with session deep links so raid members land directly on the relevant Schedule entry.',
        pr: 119,
        prTitle: 'fix: harden Discord schedule links and mentions',
      },
      {
        category: 'improvement',
        title: 'Webhook mention targeting',
        description:
          'Schedule webhook settings now support no ping, @here, or a specific Discord role, with safer mention restrictions so reminders only notify the intended target.',
        pr: 119,
        prTitle: 'fix: harden Discord schedule links and mentions',
      },
    ],
  },
  {
    version: '1.22.1',
    date: '2026-06-06T00:00:00Z',
    title: 'Mount Farms Reliability Patch',
    highlights: ['Clearer Mount Farms errors', 'Curated farm catalog guardrails'],
    items: [
      {
        category: 'fix',
        title: 'Mount Farms loading reliability',
        description:
          'Improved Mount Farms error handling so deployment route mismatches no longer appear as a bare "Not Found" message. The tab now shows clearer guidance, includes a retry action, and logs safer diagnostics in development.',
        pr: 115,
        prTitle: 'fix: add Mount Farms route coverage and production error handling',
      },
      {
        category: 'fix',
        title: 'Mount Farms route guardrails',
        description:
          'Added backend route-registration coverage for Mount Farms static-group and plugin endpoints, plus frontend store tests for the exact static-group Mount Farms endpoint. This helps catch missing backend route artifacts before release.',
        pr: 115,
        prTitle: 'fix: add Mount Farms route coverage and production error handling',
      },
      {
        category: 'fix',
        title: 'Curated farm catalog guardrails',
        description:
          'Cleaned up invalid Dawntrail farm entries, added validation so bogus duties cannot reappear, and preserved the new rare reward / Ultimate weapon farm foundation without exposing unverified token data.',
        pr: 118,
        prTitle: 'fix: curate farm catalog and support rare reward farms',
      },
    ],
  },
  {
    version: '1.22.0',
    date: '2026-06-04T00:00:00Z',
    title: 'Mount Farm Tracker',
    highlights: ['Track mount farm progress for your static', 'Totem counting and farm recommendations'],
    items: [
      {
        category: 'feature',
        title: 'Mount Farm Tracker',
        description:
          'New "Mount Farms" tab in the static view. Track which Extreme trial mounts each member has, who wants which mount, and how many totems everyone has collected. Covers all expansions from ARR through Dawntrail.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
      {
        category: 'feature',
        title: 'Plugin automation',
        description:
          'Mount ownership and totem counts can be automatically synced from the Dalamud plugin. The plugin reads your unlocked mounts and inventory totem counts, then pushes them to the tracker. Manual corrections always remain available and are respected.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
      {
        category: 'feature',
        title: 'Farm recommendations',
        description:
          'A smart recommendation banner suggests the best mount to farm next based on how many members still need it, want it, or are close to buying it with totems.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
      {
        category: 'feature',
        title: 'Completion tracking',
        description:
          'Progress bars per expansion show how many trials your static has fully completed. Members who have enough totems to buy a mount are highlighted with a "can buy" badge. Source indicators show whether data came from plugin sync or manual entry.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
      {
        category: 'feature',
        title: 'Event categories and content linking',
        description:
          'Schedule sessions now support event categories (Raid, Farm, Reclear, Prog, Social) with color-coded badges on session cards. The "Schedule Farm" action from Mount Farms now pre-fills the category and duty name automatically.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
      {
        category: 'improvement',
        title: 'Session tile view and share button',
        description:
          'The Schedule tab now offers a tile/grid layout for viewing sessions on desktop, showing more events at a glance. Each session card has a share button that copies a formatted summary or uses Web Share API.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
      {
        category: 'improvement',
        title: 'Bundled plugin sync',
        description:
          'The `/xrp sync` command now syncs both gear and mount farms in one step. Use `/xrp gearsync` or `/xrp mountsync` for targeted syncs.',
        pr: 114,
        prTitle: 'feat: Mount Farm Tracker with plugin sync and schedule integration',
      },
    ],
  },
  {
    version: '1.21.2',
    date: '2026-06-04T00:00:00Z',
    title: 'Availability timetable redesign',
    highlights: ['Time range presets', 'Sticky headers & section dividers'],
    items: [
      {
        category: 'improvement',
        title: 'Time range presets',
        description:
          'The availability grid now offers three preset views: Prime Raid Time (6 PM – 2 AM), Evening (4 PM – midnight), and Full Day (all 24 hours). Prime raid time is the default — no more scrolling past morning hours to mark your evening availability.',
        pr: 112,
        prTitle: 'feat(schedule): redesign availability timetable UX',
      },
      {
        category: 'improvement',
        title: 'Sticky headers & section dividers',
        description:
          'Weekday/date column headers stick to the top while scrolling through the full-day view. Time-of-day section dividers (Morning, Afternoon, Evening, Late Night) provide visual anchoring. The prime preset shows an "After Midnight (+1 day)" divider at the midnight crossing.',
        pr: 112,
        prTitle: 'feat(schedule): redesign availability timetable UX',
      },
      {
        category: 'improvement',
        title: 'Hidden slots indicator',
        description:
          'When using a filtered preset, a warning badge shows how many of your selected slots are in hidden hours — one click to expand to full day.',
        pr: 112,
        prTitle: 'feat(schedule): redesign availability timetable UX',
      },
    ],
  },
  {
    version: '1.21.1',
    date: '2026-06-03T23:00:00Z',
    title: 'Design system lint cleanup',
    items: [
      {
        category: 'improvement',
        title: 'Suppress raw button lint warnings',
        description:
          'Added eslint-disable comments to 56 files that intentionally use raw <button> elements (toggles, selectors, context menus, etc.) where the Button/IconButton primitives do not fit. Zero lint warnings remain.',
        pr: 110,
        prTitle: 'chore(frontend): suppress raw button design-system lint warnings',
      },
    ],
    internal: true,
  },
  {
    version: '1.21.0',
    date: '2026-06-01T12:00:00Z',
    title: 'Find a Static',
    highlights: ['Static Finder recruitment board', 'Request to join & applicant inbox'],
    items: [
      {
        category: 'feature',
        title: 'Find a Static — recruitment board',
        description:
          'A new /discover page lets players search and browse statics recruiting for current and upcoming tiers. Search by name or description, filter by role, job, data center, server, intensity, status, timezone, and language. Sort by recently updated, most members, or name. Filters sync to the URL for shareable links.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'feature',
        title: 'Listing setup with live preview',
        description:
          'Owners and leads can configure their recruitment listing from the new Listing tab in static settings. A status banner shows whether the listing is live, and a preview card at the bottom shows exactly what players will see. All fields use dropdowns and chips.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'feature',
        title: '"Suggest from static" assisted setup',
        description:
          'Click "Suggest from static" to auto-fill empty listing fields from your schedule sessions, availability templates, and roster data. Only empty fields are filled — existing values are never overwritten.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'improvement',
        title: 'Listing cards with copy link and expandable details',
        description:
          'Each listing card shows recruitment status, location, schedule, needed roles/jobs, and a contact blurb. Long descriptions expand inline. Copy a direct link to any static with the copy button. Request-to-join is coming in a future update.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'improvement',
        title: 'Structured contact info for listings',
        description:
          'Owners can now add a Discord tag, server invite link, Lodestone/community URL, or freeform contact instructions to their listing. Contact info shows prominently on listing cards so recruits know exactly how to reach you.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'improvement',
        title: 'Cozier listing cards and clearer setup',
        description:
          'Listing cards now have clear sections for Raid Nights, Looking For, and About. The settings form is organized into labeled sections with warmer copy. Filters are split into two rows so dropdowns no longer overlap. Privacy reassurance is more prominent throughout.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'improvement',
        title: 'Privacy-safe listings',
        description:
          'Member count is now hidden by default — owners opt in with a toggle. Contact URLs are validated (https only). Description and contact fields have a clear "this is public" warning. Unsafe URL protocols (javascript:, data:) are blocked.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'feature',
        title: 'Request to join from Static Finder',
        description:
          'Players browsing the recruitment board can send a join request directly from discovery cards or when viewing a discoverable static. Includes role/job interest, a short message, and availability note.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'feature',
        title: 'Join request inbox for leads',
        description:
          'Owners and leads can review incoming applications in the new Requests tab under static settings. Accept to add as member, or decline. A pending count badge shows unread requests.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
      {
        category: 'improvement',
        title: 'Privacy-safe applicant handling',
        description:
          'Applicants can now provide a temporary Discord handle so the lead can reach them. The handle — along with the message and availability note — is automatically deleted once the request is accepted, declined, or cancelled. No Discord account data from login is ever shared with leads.',
        pr: 99,
        prTitle: 'feat(1.21.0): Static Finder, public recruitment board with privacy-safe listings',
      },
    ],
  },
  {
    version: '1.20.1',
    date: '2026-06-03T16:00:00Z',
    title: 'Gear Sync Safety & Tomestone Refresh',
    highlights: ['Auto-sync safety gates', 'Manual sync overwrite confirmation'],
    items: [
      {
        category: 'improvement',
        title: 'Safer automatic gear sync',
        description:
          'Auto-sync now applies conservative safety gates before writing gear. It skips sync when the upstream active job doesn\'t match the player\'s registered job, when the upstream item level is lower than saved gear, when the upstream payload is incomplete, when the provider identity doesn\'t match the linked character, and it never clears stored gear just because an upstream slot is missing. This prevents auto-sync from destroying Ultimate BiS sets, manually curated gear, or overwriting good data with stale provider snapshots.',
        pr: 109,
        prTitle: 'fix(gear-sync): v1.20.1 — auto-sync safety gates & Tomestone refresh',
      },
      {
        category: 'improvement',
        title: 'Manual sync overwrite confirmation',
        description:
          'Manually syncing gear now shows a warning and requires confirmation before applying when risky conditions are detected — wrong job, lower item level, incomplete gear, or server/name mismatch. Safe syncs proceed without interruption.',
        pr: 109,
        prTitle: 'fix(gear-sync): v1.20.1 — auto-sync safety gates & Tomestone refresh',
      },
      {
        category: 'improvement',
        title: 'Force refresh & Tomestone link',
        description:
          'Force Refresh now bypasses the local preview cache so you always get the latest data Tomestone has. Tomestone\'s upstream refresh requires a browser visit, so if data looks stale the app links you directly to the character\'s Tomestone page to click Refresh there. Full Tomestone API integration for automatic refresh is in progress.',
        pr: 109,
        prTitle: 'fix(gear-sync): v1.20.1 — auto-sync safety gates & Tomestone refresh',
      },
    ],
  },
  {
    version: '1.20.0',
    date: '2026-06-03T12:00:00Z',
    title: 'Plugin browser sign-in',
    highlights: ['One-click plugin authentication', 'No more API key copy/paste'],
    items: [
      {
        category: 'feature',
        title: 'Sign in to the Dalamud plugin from your browser',
        description:
          'The XIV Raid Planner Dalamud plugin can now authenticate via a one-click browser flow. Click "Sign in with browser" in the plugin\'s config window, approve on the web app, and the plugin receives an API key automatically — no more copying and pasting xrp_ tokens. Manual key entry remains available under Advanced for custom or self-hosted servers.',
        pr: 89,
        prTitle: 'Plugin browser sign-in (loopback OAuth + PKCE)',
      },
    ],
  },
  {
    version: '1.19.3',
    date: '2026-05-31T18:00:00Z',
    title: 'Mobile UI Polish and CI Reliability',
    highlights: ['Mobile controls stay on-screen', 'Fork PR automation skips safely'],
    items: [
      {
        category: 'fix',
        title: 'Dropdown menus no longer overflow on mobile',
        description:
          'Job picker, static switcher, and tier selector dropdowns are now clamped to viewport width so they stay on-screen at 360–430px.',
        pr: 98,
        prTitle: '[Fix and CICD] Mobile Polish and CI/CD .md fixes',
        commits: [{ hash: 'dee3a1d', message: 'fix(mobile): prevent dropdown overflow, sticky modal footer, tighter grids', date: '2026-05-31T18:00:00Z' }],
      },
      {
        category: 'fix',
        title: 'Session modal buttons always reachable',
        description:
          'Create/Edit Session modal now uses a sticky footer so Save and Cancel buttons stay visible even when the form content is long.',
        pr: 98,
        prTitle: '[Fix and CICD] Mobile Polish and CI/CD .md fixes',
        commits: [{ hash: 'dee3a1d', message: 'fix(mobile): prevent dropdown overflow, sticky modal footer, tighter grids', date: '2026-05-31T18:00:00Z' }],
      },
      {
        category: 'fix',
        title: 'Release notes wrap correctly on mobile',
        description:
          'Long release titles, descriptions, badges, dates, and expanded commit details now wrap inside the card instead of overflowing on phone widths.',
        pr: 98,
        prTitle: '[Fix and CICD] Mobile Polish and CI/CD .md fixes',
        commits: [{ hash: '6b605d9', message: 'fix(release-notes): prevent mobile overflow', date: '2026-05-31T18:00:00Z' }],
      },
      {
        category: 'improvement',
        title: 'Tighter availability grid on small screens',
        description:
          'Reduced column minimums in the availability grid so less horizontal scrolling is needed on phones.',
        pr: 98,
        prTitle: '[Fix and CICD] Mobile Polish and CI/CD .md fixes',
        commits: [{ hash: 'dee3a1d', message: 'fix(mobile): prevent dropdown overflow, sticky modal footer, tighter grids', date: '2026-05-31T18:00:00Z' }],
      },
      {
        category: 'improvement',
        title: 'Fork PR automation skips safely',
        description:
          'PR automation and release-note reminder workflows now document and enforce fork-safe guards so read-only fork tokens do not fail CI.',
        pr: 98,
        prTitle: '[Fix and CICD] Mobile Polish and CI/CD .md fixes',
        commits: [{ hash: '4192132', message: 'fix(ci): skip fork-PR workflows, add v1.19.3 internal release note', date: '2026-05-31T18:00:00Z' }],
      },
      {
        category: 'fix',
        title: 'Player card header no longer overflows on mobile',
        description:
          'Long player names wrap naturally at a smaller font size, badges (MT/OT, position) wrap via flex-wrap, and right-side metrics stay pinned.',
        commits: [{ hash: '7445c9d', message: 'fix(mobile): player card header responsive layout', date: '2026-06-01T08:00:00Z' }],
      },
      {
        category: 'improvement',
        title: 'Two-row mobile header',
        description:
          'The static name drops to its own full-width row below the logo on mobile instead of competing for space with icons.',
        commits: [{ hash: '74acb18', message: 'fix(mobile): two-row header layout', date: '2026-06-01T08:00:00Z' }],
      },
      {
        category: 'improvement',
        title: 'Contributor and agent checklist guidance',
        description:
          'AGENTS.md, CLAUDE.md, and the pull request template now call out release note requirements, fork PR guard checks, and pre-PR audit commands.',
        pr: 98,
        prTitle: '[Fix and CICD] Mobile Polish and CI/CD .md fixes',
        commits: [{ hash: '43d89f2', message: 'docs: add contributor/agent PR rules and PR template', date: '2026-05-31T18:00:00Z' }],
      },
    ],
  },
  {
    version: '1.19.2',
    date: '2026-05-31T12:00:00Z',
    title: 'Typical Week Availability',
    highlights: ['Recurring schedule templates', 'Best permanent raid window finder'],
    items: [
      {
        category: 'feature',
        title: 'Typical week availability grid',
        description:
          'Members can now mark their standing weekly schedule — "I\'m always free on Saturday evenings" — separate from specific-week availability. A "Typical week" toggle in the Availability tab switches the grid to weekday columns instead of dates.',
        pr: 94,
        prTitle: 'feat(schedule): recurring availability templates and best-window finder',
      },
      {
        category: 'feature',
        title: 'Best recurring raid window recommendations',
        description:
          'In Typical week mode, the top panel shows the three best permanent raid windows based on the static\'s combined weekly templates. Clicking "Create recurring session" pre-fills a weekly-recurring session on the right weekday.',
        pr: 94,
        prTitle: 'feat(schedule): recurring availability templates and best-window finder',
      },
      {
        category: 'fix',
        title: 'Availability grid shows full 24-hour range',
        description:
          'The grid was incorrectly capped at 12:00 PM, hiding all morning slots.',
        pr: 94,
        prTitle: 'feat(schedule): recurring availability templates and best-window finder',
      },
    ],
  },
  {
    version: '1.19.1',
    date: '2026-05-31T12:00:00Z',
    title: 'Availability Grid Fix',
    highlights: ['Full 24-hour availability grid'],
    items: [
      {
        category: 'fix',
        title: 'Availability grid now shows all hours',
        description:
          'The availability grid was incorrectly capped at 12:00 PM, hiding all morning slots. It now shows the full 24-hour range.',
        pr: 93,
        prTitle: 'fix(schedule): show full 24-hour range in availability grid',
        commits: [{ hash: '9342852', message: 'fix(schedule): show full 24-hour range in availability grid', date: '2026-05-31T12:00:00Z' }],
      },
    ],
  },
  {
    version: '1.19.0',
    date: '2026-05-29T12:00:00Z',
    title: 'Tomestone Sync & BiS Comparison',
    highlights: ['Equipped gear shown alongside BiS', 'Lodestone avatar on player cards'],
    items: [
      {
        category: 'feature',
        title: 'Tomestone sync — equipped gear display',
        description:
          'After a Lodestone sync, each gear slot tooltip now shows both the BiS target and what the player currently has equipped, pulled from the Tomestone API.',
        commits: [{ hash: '2b56895', message: 'feat(pr3): Tomestone sync — equipped gear, avatar, tooltip redesign', date: '2026-05-29T12:00:00Z' }],
      },
      {
        category: 'feature',
        title: 'BiS comparison badges on gear tooltips',
        description:
          'Hover any gear slot to instantly see one of four states: "BiS matched ✓", "Upgrade needed", "Not currently detected", or "No BiS target configured". Item level diff vs BiS is shown inline.',
        commits: [{ hash: '2b56895', message: 'feat(pr3): Tomestone sync — equipped gear, avatar, tooltip redesign', date: '2026-05-29T12:00:00Z' }],
      },
      {
        category: 'feature',
        title: 'Lodestone avatar on player cards',
        description:
          'Player cards now show the character\'s Lodestone avatar after a successful sync.',
        commits: [{ hash: '2b56895', message: 'feat(pr3): Tomestone sync — equipped gear, avatar, tooltip redesign', date: '2026-05-29T12:00:00Z' }],
      },
      {
        category: 'feature',
        title: 'Discord webhook announcements for raid sessions',
        description:
          'Creating, updating, or deleting a raid session — and every RSVP change — now fires a real Discord announcement when a webhook is configured. A "Post latest session" button lets leads push the next upcoming session manually.',
        commits: [{ hash: 'ff0c759', message: 'feat(schedule): wire Discord webhook to session lifecycle', date: '2026-05-30T12:00:00Z' }],
      },
      {
        category: 'improvement',
        title: 'Recurring session creation from availability',
        description:
          'Clicking "Create session" from an availability recommendation now pre-fills the correct future date (not a past week) and automatically sets the session as weekly-recurring on the right weekday.',
        commits: [{ hash: 'ff0c759', message: 'feat(schedule): wire Discord webhook to session lifecycle', date: '2026-05-30T12:00:00Z' }],
      },
    ],
  },
  {
    version: '1.18.0',
    date: '2026-05-27T12:00:00Z',
    title: 'Raid Schedule & Availability',
    highlights: ['Schedule tab with RSVPs', 'When2Meet-style availability grid'],
    items: [
      {
        category: 'feature',
        title: 'Raid session scheduling',
        description:
          "New Schedule tab where leads can post one-off or recurring raid sessions. Times are stored in the static's timezone and auto-convert to each member's local time, and everyone can RSVP as available, tentative, or unavailable.",
        pr: 83,
        prTitle: 'Add schedule availability and tighten dev auth gating',
        commits: [{ hash: '81a5c8b', message: 'Add schedule availability and tighten dev auth gating' }],
      },
      {
        category: 'feature',
        title: 'Availability heat map',
        description:
          "A When2Meet-style grid lets members paint when they're free across the coming week. Overlapping slots are highlighted so the static can spot the strongest raid windows at a glance.",
        pr: 83,
        prTitle: 'Add schedule availability and tighten dev auth gating',
        commits: [{ hash: '81a5c8b', message: 'Add schedule availability and tighten dev auth gating' }],
      },
      {
        category: 'fix',
        title: 'Member sessions hydrate on load',
        description:
          'Fixed a case where a logged-in member could fail to load after a refresh, which blocked member-only edit and save actions until re-login.',
        pr: 83,
        prTitle: 'Add schedule availability and tighten dev auth gating',
        commits: [{ hash: '81a5c8b', message: 'Add schedule availability and tighten dev auth gating' }],
      },
    ],
  },
  {
    version: '1.17.0',
    date: '2026-03-19T12:00:00Z',
    title: 'Loot Log Restructure',
    highlights: ['Tab rename: Loot → Priority', 'All Weeks loot view'],
    items: [
      {
        category: 'improvement',
        title: 'Tab rename: Loot → Priority, Log → Loot Log',
        description: 'Clearer tab names that match their actual function. "Priority" shows loot rankings, "Loot Log" is where you track drops.',
        pr: 81,
        prTitle: 'Loot Log restructure, All Weeks view, materials in Who Needs It',
        commits: [{ hash: 'fb93dd3', message: 'feat: restructure Loot/Log tabs with rename, All Weeks view, and multi-entry badges' }],
      },
      {
        category: 'feature',
        title: 'All Weeks loot view',
        description: 'New "All Weeks" sub-view in the Loot Log tab shows every loot and material entry across all weeks in a filterable, sortable table with smart search.',
        pr: 81,
        prTitle: 'Loot Log restructure, All Weeks view, materials in Who Needs It',
        commits: [{ hash: 'fb93dd3', message: 'feat: restructure Loot/Log tabs with rename, All Weeks view, and multi-entry badges' }],
      },
      {
        category: 'improvement',
        title: 'Sub-view rename: Week → Grid, History → List',
        description: 'Layout toggle labels now match what they display — a spreadsheet grid or a chronological list.',
        pr: 81,
        prTitle: 'Loot Log restructure, All Weeks view, materials in Who Needs It',
        commits: [{ hash: 'fb93dd3', message: 'feat: restructure Loot/Log tabs with rename, All Weeks view, and multi-entry badges' }],
      },
      {
        category: 'feature',
        title: 'Multi-entry grid badges',
        description: 'Grid cells with multiple loot entries (e.g., raid drop + book purchase) now show a ×N badge. Click the badge to see all entries for that slot.',
        pr: 81,
        prTitle: 'Loot Log restructure, All Weeks view, materials in Who Needs It',
        commits: [{ hash: 'fb93dd3', message: 'feat: restructure Loot/Log tabs with rename, All Weeks view, and multi-entry badges' }],
      },
      {
        category: 'improvement',
        title: 'URL backward compatibility',
        description: '?tab=loot still works (maps to Priority tab). ?tab=priority added as new canonical URL.',
        pr: 81,
        prTitle: 'Loot Log restructure, All Weeks view, materials in Who Needs It',
        commits: [{ hash: 'fb93dd3', message: 'feat: restructure Loot/Log tabs with rename, All Weeks view, and multi-entry badges' }],
      },
    ],
  },
  {
    version: '1.16.0',
    date: '2026-03-19T08:00:00Z',
    title: 'Analytics & Error Reporting',
    highlights: ['Admin analytics dashboard', 'Automatic error tracking'],
    items: [
      {
        category: 'feature',
        title: 'Admin analytics dashboard',
        description: 'Redesigned admin area with sidebar navigation, KPI cards, growth charts, top users/statics tables, and feature usage analytics',
        pr: 76,
        prTitle: 'Add analytics, usage tracking, and error reporting',
        commits: [{ hash: 'e1cb8fd', message: 'feat: add admin dashboard shell with sidebar, overview page, and Recharts charts' }],
      },
      {
        category: 'feature',
        title: 'Automatic error reporting',
        description: 'Frontend and backend errors are now captured automatically with grouped error log, severity filtering, and mark-as-reviewed workflow',
        pr: 76,
        prTitle: 'Add analytics, usage tracking, and error reporting',
        commits: [{ hash: '4a40d1e', message: 'feat: add usage analytics and error log admin pages' }],
      },
      {
        category: 'feature',
        title: 'Usage analytics tracking',
        description: 'Tracks feature usage across the app including tab switches, BiS imports, loot logging, wizard usage, and more',
        pr: 76,
        prTitle: 'Add analytics, usage tracking, and error reporting',
        commits: [{ hash: '279a8ca', message: 'feat: add analytics tracking points across frontend' }],
      },
      {
        category: 'feature',
        title: 'Discord error alerts',
        description: 'Critical and recurring errors trigger Discord webhook notifications for proactive monitoring',
        pr: 76,
        prTitle: 'Add analytics, usage tracking, and error reporting',
        commits: [{ hash: 'cc4e6e7', message: 'feat: add Discord webhook alerts and analytics data retention task' }],
      },
      {
        category: 'improvement',
        title: 'Data retention',
        description: 'Raw analytics events older than 90 days are automatically aggregated into daily rollups to keep the database lean',
        pr: 76,
        prTitle: 'Add analytics, usage tracking, and error reporting',
        commits: [{ hash: 'cc4e6e7', message: 'feat: add Discord webhook alerts and analytics data retention task' }],
      },
    ],
  },
  {
    version: '1.15.1',
    date: '2026-03-19T06:00:00Z',
    title: 'Gear Slot Highlighting',
    highlights: ['Alt+click highlights specific gear row'],
    items: [
      {
        category: 'improvement',
        title: 'Gear slot row highlight',
        description: 'Alt+clicking a log entry now highlights the specific gear slot row on the player card instead of the entire card',
        pr: 75,
        prTitle: 'feat: gear slot row highlight + weapon nav fixes',
        commits: [{ hash: '6dd8d11', message: 'feat: highlight gear slot row instead of whole card on alt+click' }],
      },
      {
        category: 'fix',
        title: 'Weapon navigation accuracy',
        description: 'Alt+clicking the weapon row now navigates to the main weapon drop, not extra/alt weapons from Weapon Priorities',
        pr: 75,
        prTitle: 'feat: gear slot row highlight + weapon nav fixes',
        commits: [{ hash: '27bd846', message: 'fix: prefer main weapon over extra/alt when navigating from gear slot' }],
      },
      {
        category: 'fix',
        title: 'Consistent weapon display',
        description: 'All weapon log entries now show the job icon and abbreviation, including historical entries',
        pr: 75,
        prTitle: 'feat: gear slot row highlight + weapon nav fixes',
        commits: [{ hash: 'b7b48cd', message: 'fix: show job icon on all weapon log entries' }],
      },
    ],
  },
  {
    version: '1.15.0',
    date: '2026-03-19T04:00:00Z',
    title: 'UI Polish',
    highlights: ['Exo 2 display font', 'Smooth page transitions and animations'],
    items: [
      {
        category: 'improvement',
        title: 'Typography upgrade',
        description: 'Exo 2 display font for headings and titles, Inter for body text',
        pr: 74,
        prTitle: 'feat: frontend UI upgrade — typography, motion, polish',
        commits: [{ hash: 'f164cbb', message: 'feat: UI upgrade phases 1-2 — typography, depth, and motion system' }],
      },
      {
        category: 'improvement',
        title: 'Motion system',
        description: 'Smooth page transitions, staggered grid reveals, shimmer skeleton loading, and toast enter/exit animations',
        details:
          'Built on framer-motion with reusable animation presets. All animations respect prefers-reduced-motion. Framer-motion split into its own bundle chunk for optimal loading.',
        commits: [
          { hash: 'f164cbb', message: 'feat: UI upgrade phases 1-2 — typography, depth, and motion system' },
          { hash: '52d8944', message: 'feat: phase 4 — loading and toast polish' },
        ],
      },
      {
        category: 'improvement',
        title: 'Landing page refresh',
        description: 'Hero gradient atmosphere, staggered entrance animation, feature card icons, and tier timeline visualization',
        pr: 74,
        prTitle: 'feat: frontend UI upgrade — typography, motion, polish',
        commits: [{ hash: 'a36a82c', message: 'feat: phase 3 — landing page transformation' }],
      },
      {
        category: 'improvement',
        title: 'Visual depth',
        description: 'Card hover glow effects, progress ring glow at 75%+ completion, and shadow-xl on modals',
        pr: 74,
        prTitle: 'feat: frontend UI upgrade — typography, motion, polish',
        commits: [{ hash: 'e00dca8', message: 'feat: phase 5 — surface atmosphere and card polish' }],
      },
      {
        category: 'fix',
        title: 'Dark Reader compatibility',
        description: 'Added darkreader-lock meta tag to prevent the Dark Reader extension from conflicting with the built-in theme system',
        pr: 74,
        prTitle: 'feat: frontend UI upgrade — typography, motion, polish',
        commits: [{ hash: 'ce6db1d', message: 'fix: prevent Dark Reader from overriding app theme' }],
      },
      {
        category: 'fix',
        title: 'Skeleton design system compliance',
        description: 'Fixed 9 hardcoded bg-slate-* colors in skeleton components with semantic design tokens',
        pr: 74,
        prTitle: 'feat: frontend UI upgrade — typography, motion, polish',
        commits: [{ hash: 'f164cbb', message: 'feat: UI upgrade phases 1-2 — typography, depth, and motion system' }],
      },
      {
        category: 'improvement',
        title: 'Bundle size monitoring',
        description: 'Added size-limit for tracking JS and CSS bundle sizes during development',
        pr: 74,
        prTitle: 'feat: frontend UI upgrade — typography, motion, polish',
        commits: [{ hash: '19ed38b', message: 'feat: phase 6 — bundle size monitoring' }],
      },
    ],
  },
  {
    version: '1.14.0',
    date: '2026-03-01T08:00:00Z',
    title: 'Plugin API',
    highlights: ['API key auth for Dalamud plugin', 'Server-side loot priority'],
    items: [
      {
        category: 'feature',
        title: 'API key authentication',
        description: 'Generate API keys to connect the Dalamud plugin to your static',
        details:
          'Create and manage API keys from your user menu. Keys use the xrp_ prefix, are hashed with SHA-256, and can be revoked at any time. Manage keys under Settings > API Keys.',
        pr: 70,
        prTitle: 'feat: API key auth and server-side priority for Dalamud plugin',
        commits: [{ hash: 'f0581b0', message: 'feat: add API key auth system and server-side priority endpoint' }],
      },
      {
        category: 'feature',
        title: 'Server-side loot priority',
        description: 'Loot priority calculations are now available via API for the in-game overlay',
        details:
          'The priority algorithm has been ported server-side so the Dalamud plugin can display accurate priority rankings in-game without needing the web app open.',
        pr: 70,
        prTitle: 'feat: API key auth and server-side priority for Dalamud plugin',
        commits: [{ hash: 'fb253ce', message: 'test: add tests for API key system and priority calculator' }],
      },
      {
        category: 'improvement',
        title: 'Ring slot normalization',
        description: 'Loot log ring entries correctly map to ring1/ring2 gear slots',
        pr: 70,
        prTitle: 'feat: API key auth and server-side priority for Dalamud plugin',
        commits: [{ hash: '9a9ce72', message: 'fix: handle ring slot name mismatch between loot log and gear' }],
      },
    ],
  },
  {
    version: '1.13.0',
    date: '2026-02-23T08:00:00Z',
    title: 'Light Mode',
    highlights: ['Light mode theme with day/night toggle'],
    items: [
      {
        category: 'feature',
        title: 'Light mode theme',
        description: 'Switch between dark and light themes via the toggle in your user menu',
        details:
          'Full light mode support with carefully tuned colors for readability. The app respects your OS preference by default, and your choice persists across sessions. All surfaces, text, badges, glows, and role colors adapt automatically.',
        pr: 68,
        prTitle: 'feat: add light mode theme with floating day/night toggle',
        commits: [{ hash: '0234686', message: 'feat: add light mode theme with floating day/night toggle' }],
      },
    ],
  },
  {
    version: '1.12.0',
    date: '2026-01-30T22:00:00Z',
    title: 'Flexible Priority Settings',
    highlights: ['Priority modes for different group styles', 'Per-job and per-player priority adjustments'],
    items: [
      {
        category: 'feature',
        title: 'Priority mode selection',
        description: 'Choose how loot priority is calculated and displayed for your static',
        details:
          'Three modes available: Automatic (system calculates and highlights top priority - default), Manual (show priority scores but no highlighting), and Disabled (equal priority for all players - great for groups that rotate loot equally). All existing statics default to Automatic mode, so your current priority behavior is unchanged. To switch modes, go to Group Settings → Priority.',
        pr: 66,
        prTitle: 'feat: verbose loot priority control and streamlined week/floor drop wizards',
        commits: [{ hash: 'bd5c0d7', message: 'feat: add flexible priority settings for loot distribution' }],
      },
      {
        category: 'feature',
        title: 'Job priority modifiers',
        description: 'Fine-tune priority for specific jobs in your static',
        details:
          'Add per-job adjustments from -100 to +100 in Group Settings → Priority → Advanced Options. For example, give +20 priority to PCT if they need extra gear focus, or -15 to tanks if healers should get priority.',
        pr: 66,
        prTitle: 'feat: verbose loot priority control and streamlined week/floor drop wizards',
        commits: [{ hash: 'bd5c0d7', message: 'feat: add flexible priority settings for loot distribution' }],
      },
      {
        category: 'feature',
        title: 'Per-player priority adjustments',
        description: 'Adjust individual player priority for catch-up or balancing',
        details:
          'Right-click any player card and select "Adjust Priority" to set a modifier from -100 to +100. Useful when a new member joins mid-tier and needs catch-up priority, or to balance out a player who got lucky early.',
        pr: 66,
        prTitle: 'feat: verbose loot priority control and streamlined week/floor drop wizards',
        commits: [{ hash: 'bd5c0d7', message: 'feat: add flexible priority settings for loot distribution' }],
      },
      {
        category: 'feature',
        title: 'Enhanced fairness scoring (opt-in)',
        description: 'Add drought bonuses and balance penalties based on loot history',
        details:
          'Enable in Group Settings → Priority → Advanced Options. Players who haven\'t received drops recently get a "drought bonus" while players with more than average drops get a small penalty. Helps ensure more even distribution over time.',
        pr: 66,
        prTitle: 'feat: verbose loot priority control and streamlined week/floor drop wizards',
        commits: [{ hash: 'bd5c0d7', message: 'feat: add flexible priority settings for loot distribution' }],
      },
      {
        category: 'improvement',
        title: 'Priority breakdown tooltips',
        description: 'Hover over priority scores to see exactly how they\'re calculated',
        details:
          'The tooltip now shows role priority, gear need, job modifiers, player modifiers, and any enhanced scoring adjustments. Makes it easy to understand why one player has higher priority than another.',
        pr: 66,
        prTitle: 'feat: verbose loot priority control and streamlined week/floor drop wizards',
        commits: [{ hash: 'bd5c0d7', message: 'feat: add flexible priority settings for loot distribution' }],
      },
    ],
  },
  {
    version: '1.11.1',
    date: '2026-01-28T12:00:00Z',
    title: 'Privacy Enhancement',
    highlights: ['Removed email collection from Discord login'],
    items: [
      {
        category: 'improvement',
        title: 'Removed email collection from Discord OAuth',
        description: 'Discord login no longer requests or stores your email address',
        details:
          'I reviewed my data practices and found that email addresses were being collected during Discord login but never used by any feature. This update removes email from the OAuth scope entirely - Discord will no longer ask for email permission when you log in. Any previously stored email data has been purged from the database. This change improves privacy with no impact on functionality.',
        pr: 64,
        prTitle: 'fix: remove email collection from Discord OAuth',
        commits: [{ hash: '428c7a3', message: 'fix: remove email collection from Discord OAuth' }],
      },
    ],
  },
  {
    version: '1.11.0',
    date: '2026-01-25T18:30:00Z',
    title: 'Group Settings & Material Logging',
    highlights: ['Hide setup banners option', 'Auto-augment gear when logging materials'],
    items: [
      {
        category: 'feature',
        title: 'Hide setup banners in group settings',
        description: 'New toggles to hide "Unclaimed" and "No BiS configured" banners on player cards',
        details:
          'Group settings now include two new toggles: "Hide Unclaimed Banners" suppresses the ownership prompts on unclaimed player cards, and "Hide BiS Banners" suppresses the BiS import prompts. Useful for statics that prefer a cleaner card appearance.',
        pr: 62,
        prTitle: 'feat: Add hide setup banners settings and material logging enhancements',
        commits: [{ hash: '879f036', message: 'feat: add hide setup banners settings and material logging enhancements' }],
      },
      {
        category: 'feature',
        title: 'Auto-augment gear when logging materials',
        description: 'Material logging modals now offer to automatically mark gear as augmented',
        details:
          'When logging twine, glaze, solvent, or universal tomestone, a checkbox lets you simultaneously mark the corresponding gear slot as augmented. The system tracks which slot was augmented for each material entry, enabling precise undo on deletion. Note: A one-time data migration will sync existing material entries with gear status using heuristics for entries logged before this feature.',
        pr: 62,
        prTitle: 'feat: Add hide setup banners settings and material logging enhancements',
        commits: [{ hash: '879f036', message: 'feat: add hide setup banners settings and material logging enhancements' }],
      },
      {
        category: 'feature',
        title: 'Alt+Click navigation to material entries',
        description: 'Alt+Click on tome gear slots to jump to the corresponding material entry',
        details:
          'Alt+Click on any tome gear slot icon navigates to the Log tab and highlights the material entry that augmented that slot. Also available via context menu "Jump to Material Entry".',
        pr: 62,
        prTitle: 'feat: Add hide setup banners settings and material logging enhancements',
        commits: [{ hash: '879f036', message: 'feat: add hide setup banners settings and material logging enhancements' }],
      },
      {
        category: 'fix',
        title: 'Universal Tomestone priority calculation',
        description: 'Fixed priority showing for players who already have the tome weapon',
        details:
          'Universal Tomestone priority now correctly shows for players pursuing the tome weapon who don\'t have it yet, rather than incorrectly showing for players who already have it.',
        pr: 62,
        prTitle: 'feat: Add hide setup banners settings and material logging enhancements',
        commits: [{ hash: '879f036', message: 'feat: add hide setup banners settings and material logging enhancements' }],
      },
      {
        category: 'fix',
        title: 'BiS import index for multi-set XIVGear sheets',
        description: 'Fixed preset selection importing wrong set when XIVGear sheet has separators',
        details:
          'BiS import now uses original XIVGear array indices instead of filtered indices, fixing an issue where presets with separators (like DNC, WHM, BLM, PCT, SMN) would import the wrong gear set.',
        pr: 62,
        prTitle: 'feat: Add hide setup banners settings and material logging enhancements',
        commits: [{ hash: '34e081c', message: 'fix: correct BiS preset index mismatch for multi-set XIVGear sheets' }],
      },
    ],
  },
  {
    version: '1.10.2',
    date: '2026-01-25T04:00:00Z',
    title: 'Mobile UX Polish',
    highlights: ['Improved mobile layouts', 'Better touch targets'],
    items: [
      {
        category: 'improvement',
        title: 'Mobile layout improvements',
        description: 'Better scroll containment, filter alignment, and touch-friendly buttons across Log and Loot tabs',
        details:
          'Log tab now has proper scroll containment with the week selector spanning full width. Loot tab filter bars are aligned consistently between Gear Priority and Weapon Priority tabs. Loot log entries now use icon buttons for Copy URL, Edit, and Delete actions.',
        pr: 60,
        prTitle: 'feat: Mobile UX Optimization',
        commits: [{ hash: '5bcb066', message: 'fix: mobile UX polish - scroll containment, filter alignment, icon buttons' }],
      },
      {
        category: 'improvement',
        title: 'Dashboard side padding',
        description: 'Increased side padding on the dashboard for better breathing room on all screen sizes',
      },
    ],
  },
  {
    version: '1.10.1',
    date: '2026-01-24T21:00:00Z',
    title: 'Multi-Set BiS Link Fix',
    highlights: ['BiS badge links to correct set', 'Fixed for DNC, WHM, BLM, PCT, SMN'],
    items: [
      {
        category: 'fix',
        title: 'BiS badge links to correct set for multi-set XIVGear presets',
        description:
          'Fixed an issue where the BiS badge would link to the wrong set when using XIVGear presets with multiple gear sets (e.g., DNC 7.4 Baseline vs 7.4 BiS)',
        details:
          'Jobs affected: DNC, WHM, BLM, PCT, SMN. When these jobs import BiS from presets with multiple sets, the system now correctly remembers which set was selected. Re-importing will use the same set, and the BiS badge will link directly to it.',
        pr: 59,
        prTitle: 'fix: store setIndex in shortlink bisLinks for multi-set XIVGear sheets',
        commits: [{ hash: '3f7403f', message: 'fix: store setIndex in shortlink bisLinks for multi-set XIVGear sheets' }],
      },
    ],
  },
  {
    version: '1.10.0',
    date: '2026-01-24T17:00:00Z',
    title: 'Materia in Gear Tooltips',
    highlights: ['View materia melds in gear tooltips', 'No need to visit BiS links'],
    items: [
      {
        category: 'feature',
        title: 'Materia display in gear tooltips',
        description: 'View materia melds directly in gear slot tooltips without visiting your BiS link',
        details:
          'Gear tooltips now show melded materia with stat values (e.g., "54 DET"). Hover over materia for full details including the materia name and exact stat bonus. Materia data is imported automatically when you import a BiS from XIVGear or Etro.',
        pr: 58,
        prTitle: 'feat: add materia display to gear tooltips (L-003)',
        commits: [{ hash: '13103b6', message: 'feat: add materia display to gear tooltips (L-003)' }],
      },
      {
        category: 'improvement',
        title: 'High-resolution materia icons',
        description: 'Materia icons now use higher resolution images for better clarity',
        pr: 58,
        prTitle: 'feat: add materia display to gear tooltips (L-003)',
        commits: [{ hash: '13103b6', message: 'feat: add materia display to gear tooltips (L-003)' }],
      },
    ],
  },
  {
    version: '1.9.2',
    date: '2026-01-24T15:30:00Z',
    title: 'Member Permissions & Edit Books',
    highlights: ['Members can only edit their own cards', 'Edit Books shortcut for members'],
    items: [
      {
        category: 'fix',
        title: 'Member permissions fix',
        description: 'Members can now only edit name, position, and tank role on their own player cards',
        details:
          'Fixed a bug where members could edit other players\' name, position, and tank role. Now properly enforces that members can only edit their own claimed player card. Owners, leads, and admins retain full editing access to all cards.',
        pr: 57,
        prTitle: 'fix: member permissions and add Edit Books feature',
        commits: [{ hash: 'fb13b60', message: 'fix: member permissions and add Edit Books feature' }],
      },
      {
        category: 'feature',
        title: 'Edit Books context menu',
        description: 'Quick access to edit your book counts from the player card context menu',
        details:
          'Members now see an "Edit Books" option in their player card context menu. Clicking it navigates to the Log tab and highlights their row in the Books panel. Members can edit only their own book cells and view their own book history. Owners and leads see this option on all player cards.',
        pr: 57,
        prTitle: 'fix: member permissions and add Edit Books feature',
        commits: [{ hash: '7fc96a8', message: 'fix: show Edit Books menu for owners/leads/admins on any card' }],
      },
      {
        category: 'improvement',
        title: 'Mark Floor Cleared hidden from members',
        description: 'The "Mark Floor Cleared" button is now only visible to owners and leads',
        details:
          'Members no longer see the "Mark Floor Cleared" button in the Books panel, since awarding books to the party is a lead/owner responsibility. Members can still edit their own individual book counts.',
      },
    ],
  },
  {
    version: '1.9.1',
    date: '2026-01-20T17:00:00Z',
    title: 'Error Modal Overlay',
    highlights: ['Errors display as dismissible modal', 'One-click bug reporting'],
    items: [
      {
        category: 'improvement',
        title: 'Error modal overlay',
        description: 'Errors now display as a dismissible modal overlay instead of redirecting to a full-page error',
        details:
          'When an error occurs while viewing a static, you now see a modal overlay instead of losing your current view. The modal includes the error message, technical details (URL, timestamp, stack trace), a copy button for bug reports, and a direct link to the Discord #bug-reports channel. Dismiss with X button or Esc key. Full-page errors are only shown for initial load failures when no content exists.',
        pr: 54,
        prTitle: 'feat: show errors as dismissible modal overlay',
        commits: [{ hash: 'a4a8525', message: 'feat: show errors as dismissible modal overlay instead of full page redirect' }],
      },
    ],
  },
  {
    version: '1.9.0',
    date: '2026-01-20T08:00:00Z',
    title: 'BiS Support for Crafted and Base Tome Gear',
    highlights: ['BiS support for crafted and base tome gear', 'One-click fix for miscategorized slots'],
    items: [
      {
        category: 'feature',
        title: 'BiS source auto-detection and fix',
        description: 'Automatically detects and offers to fix miscategorized BiS sources for crafted and base tome gear',
        details:
          'When BiS is imported with crafted gear (e.g., Rinascita, Claro) or unaugmented tome gear (e.g., Bygone Brass), the system now detects if the BiS source is incorrectly set. A warning banner appears with "Update BiS Source" to fix all slots at once, or use individual fix buttons on each row. Fixes preserve your gear progress and item metadata.',
        pr: 52,
        prTitle: 'feat: add confirmation dialogs for BiS source changes',
        commits: [{ hash: '08f8bce', message: 'feat: add BiS source auto-detection for crafted and base tome gear' }],
      },
      {
        category: 'feature',
        title: 'BiS source change confirmation',
        description: 'Shows confirmation when changing BiS source on slots with imported item data',
        details:
          'When you change the BiS source (Raid/Tome/Crafted) on a slot that has imported item data, a confirmation dialog now appears showing a visual comparison of your current gear icon and name versus the new source. Full item tooltip available on hover. Helps prevent accidental loss of imported BiS configurations.',
        pr: 52,
        prTitle: 'feat: add confirmation dialogs for BiS source changes',
        commits: [{ hash: '8bcd8b4', message: 'feat: add confirmation dialogs for BiS source changes' }],
      },
      {
        category: 'improvement',
        title: 'Gear progress reset on source change',
        description: 'Changing BiS source now properly resets all gear progress and metadata',
        details:
          'When changing BiS source, hasItem, isAugmented, and all item metadata are now reset. Switching to Tome starts unchecked. This ensures accurate tracking when you change your BiS target.',
        pr: 52,
        prTitle: 'feat: add confirmation dialogs for BiS source changes',
        commits: [{ hash: '8bcd8b4', message: 'feat: add confirmation dialogs for BiS source changes' }],
      },
      {
        category: 'improvement',
        title: 'ConfirmModal header prop',
        description: 'ConfirmModal now supports custom header content above the warning box',
        pr: 52,
        prTitle: 'feat: add confirmation dialogs for BiS source changes',
        commits: [{ hash: '8bcd8b4', message: 'feat: add confirmation dialogs for BiS source changes' }],
      },
    ],
  },
  {
    version: '1.8.5',
    date: '2026-01-20T02:15:00Z',
    title: 'Discord Workflow Path Fix',
    highlights: ['Fixed version detection from scripts directory'],
    items: [
      {
        category: 'fix',
        title: 'Version detection working directory',
        description:
          'Fixed git diff path resolution when Discord changelog script runs from scripts/ directory. Now uses absolute path via git rev-parse.',
        commits: [{ hash: '55122f4', message: 'fix: use absolute path in didVersionChange for workflow compatibility' }],
      },
    ],
  },
  {
    version: '1.8.4',
    date: '2026-01-20T00:41:13Z',
    title: 'Discord Version Detection Fix',
    highlights: ['Fixed release announcement detection'],
    items: [
      {
        category: 'fix',
        title: 'Discord release announcement detection',
        description: 'Now triggers on any releaseNotes.ts change',
        details:
          'Simplified version detection to trigger a release announcement whenever releaseNotes.ts is modified, rather than specifically checking for CURRENT_VERSION line changes. This is more reliable and less error-prone.',
        pr: 50,
        prTitle: 'fix(discord): improve version change detection reliability',
        commits: [{ hash: 'fbe6b03', message: 'fix(discord): improve version change detection reliability' }],
      },
    ],
  },
  {
    version: '1.8.3',
    date: '2026-01-20T00:27:08Z',
    title: 'Discord Changelog Improvements',
    highlights: ['Release-only embeds', 'Dominant category colors'],
    items: [
      {
        category: 'improvement',
        title: 'Release-only Discord embeds',
        description: 'Version releases now post a single clean embed',
        details:
          'When a new version is released, only the release announcement embed is posted to Discord. Previously, both a release embed and a commit embed were posted, cluttering the changelog channel.',
        pr: 49,
        prTitle: 'fix(discord): post release-only embeds and use dominant category color',
        commits: [{ hash: '8f38e0d', message: 'fix(discord): post release-only embeds and use dominant category color' }],
      },
      {
        category: 'improvement',
        title: 'Dominant category embed colors',
        description: 'Discord embed borders reflect the most common change type',
        details:
          'The left border color on Discord release embeds now reflects the dominant category. A release with 8 fixes and 3 features shows red (fix color). Previously used priority order where any release with features always showed green.',
        pr: 49,
        prTitle: 'fix(discord): post release-only embeds and use dominant category color',
        commits: [{ hash: '8f38e0d', message: 'fix(discord): post release-only embeds and use dominant category color' }],
      },
    ],
  },
  {
    version: '1.8.2',
    date: '2026-01-19T23:51:47Z',
    title: 'UI Consistency Sprint',
    highlights: ['Unified loading spinners', 'Consistent border radius'],
    items: [
      {
        category: 'improvement',
        title: 'Unified Spinner Component',
        description: 'Consistent loading indicators across all pages',
        details:
          'All loading spinners now use a unified Spinner component with consistent sizing (sm/md/lg/xl/2xl) and styling. Button loading states also use the same component.',
        pr: 48,
        prTitle: 'feat: UI consistency sprint - spinners, border radius, error patterns',
        commits: [{ hash: '7da0bd5', message: 'feat: UI consistency sprint - spinners, border radius, error patterns' }],
      },
      {
        category: 'improvement',
        title: 'Standardized Border Radius',
        description: 'Consistent rounded corners throughout the UI',
        details:
          'Eliminated mixed border radius values. Now uses a clear scale: rounded (4px) for tooltips, rounded-lg (8px) for cards/buttons/containers, rounded-xl (12px) for feature sections.',
        pr: 48,
        prTitle: 'feat: UI consistency sprint - spinners, border radius, error patterns',
        commits: [{ hash: '7da0bd5', message: 'feat: UI consistency sprint - spinners, border radius, error patterns' }],
      },
      {
        category: 'improvement',
        title: 'ErrorBox Component',
        description: 'Simple inline error display for modals and panels',
        details:
          'New ErrorBox component for contextual errors. Pattern: ErrorMessage (dismissible/retryable), ErrorBox (simple inline), InlineError (form validation), toast (transient).',
        pr: 48,
        prTitle: 'feat: UI consistency sprint - spinners, border radius, error patterns',
        commits: [{ hash: '7da0bd5', message: 'feat: UI consistency sprint - spinners, border radius, error patterns' }],
      },
      {
        category: 'fix',
        title: 'Dashboard Toggle Size',
        description: 'Grid/list toggle now matches adjacent button sizes',
        pr: 48,
        prTitle: 'feat: UI consistency sprint - spinners, border radius, error patterns',
        commits: [{ hash: '541ed19', message: 'fix: dashboard toggle size and user menu focus ring' }],
      },
    ],
  },
  {
    version: '1.8.1',
    date: '2026-01-18T18:27:33Z',
    title: 'Security Hardening Sprint',
    highlights: ['CSRF protection', 'OAuth hardening'],
    items: [
      {
        category: 'improvement',
        title: 'CSRF Protection',
        description: 'Double-submit cookie pattern for all state-changing requests',
        details:
          'All POST, PUT, DELETE requests now require a CSRF token to prevent cross-site request forgery attacks. The token is automatically handled by the frontend API client.',
        pr: 38,
        prTitle: 'feat: security hardening sprint',
        commits: [{ hash: 'da40d4d', message: 'feat: security hardening sprint (#38)' }],
      },
      {
        category: 'improvement',
        title: 'OAuth State Hardening',
        description: 'Client fingerprint binding prevents session fixation',
        details:
          'OAuth state tokens are now bound to client fingerprints, preventing session fixation attacks where an attacker could trick a user into authenticating to the attacker\'s account.',
        pr: 38,
        prTitle: 'feat: security hardening sprint',
        commits: [{ hash: 'da40d4d', message: 'feat: security hardening sprint (#38)' }],
      },
      {
        category: 'improvement',
        title: 'SSRF Protection',
        description: 'Redirect rejection on all external API calls',
        details:
          'All external HTTP requests (BiS imports from XIVGear, Etro, etc.) now reject redirects to prevent server-side request forgery attacks that could access internal services.',
        pr: 33,
        prTitle: 'fix(security): Session 4 - CSP header and SSRF prevention',
        commits: [{ hash: '2262f5c', message: 'fix(security): Session 4 - CSP header and SSRF prevention (#33)' }],
      },
      {
        category: 'improvement',
        title: 'Request Size Limits',
        description: '10MB limit prevents DoS attacks',
        details:
          'All API requests are now limited to 10MB to prevent denial-of-service attacks through oversized payloads.',
        pr: 38,
        prTitle: 'feat: security hardening sprint',
        commits: [{ hash: 'da40d4d', message: 'feat: security hardening sprint (#38)' }],
      },
      {
        category: 'improvement',
        title: 'Request ID Tracking',
        description: 'UUID correlation for all requests',
        details:
          'Every API request now receives a unique request ID for correlation in logs. Makes debugging and security auditing much easier.',
        pr: 38,
        prTitle: 'feat: security hardening sprint',
        commits: [{ hash: 'da40d4d', message: 'feat: security hardening sprint (#38)' }],
      },
      {
        category: 'improvement',
        title: 'JWT Algorithm Restriction',
        description: 'Type-safe HS256/384/512 only',
        details:
          'JWT token verification is now restricted to HMAC algorithms only (HS256, HS384, HS512), preventing algorithm confusion attacks.',
        pr: 31,
        prTitle: 'fix: Phase 1 Critical Issues - Auth Hardening & Admin Performance',
        commits: [{ hash: '4db4624', message: 'fix: Phase 1 Critical Issues - Auth Hardening & Admin Performance (#31)' }],
      },
      {
        category: 'improvement',
        title: 'Security Event Logging',
        description: 'Permission denials and admin access logged',
        details:
          'Security-relevant events like permission denials and admin access are now logged for audit purposes.',
        pr: 38,
        prTitle: 'feat: security hardening sprint',
        commits: [{ hash: 'da40d4d', message: 'feat: security hardening sprint (#38)' }],
      },
      {
        category: 'fix',
        title: 'Database Constraints',
        description: 'CHECK constraints on week_number columns',
        details:
          'Added CHECK constraints to ensure week_number values are always positive integers, preventing invalid data from being stored.',
        pr: 38,
        prTitle: 'feat: security hardening sprint',
        commits: [{ hash: 'da40d4d', message: 'feat: security hardening sprint (#38)' }],
      },
    ],
  },
  {
    version: '1.8.0',
    date: '2026-01-16T11:32:44Z',
    title: 'Loot Priority UX & Score Tooltips',
    highlights: ['Weapon priority tie styling redesign', 'Priority score breakdown tooltips'],
    items: [
      {
        category: 'feature',
        title: 'Weapon priority connector line styling',
        description: 'Redesigned tie group visualization with collapsible sections',
        details:
          'Tied weapon priority entries now display with a connector line (dots + vertical line) design. Tie sections are collapsible - click the chevron to expand/collapse. After rolling for winner, the winner\'s job icon and name appear inline in the header for quick visibility without expanding.',
      },
      {
        category: 'feature',
        title: 'Priority score breakdown tooltips',
        description: 'Hover over any priority score to see the full calculation breakdown',
        details:
          'Both Gear Priority and Weapon Priority scores now show tooltips on hover with the full breakdown. Gear scores show: Role Priority, Gear Needed (weighted), Loot Adjustment. Weapon scores show: Main Job Bonus, Role Priority, List Position. Enhanced scores also display No Drops Bonus and Fair Share Adjustment when active.',
      },
      {
        category: 'improvement',
        title: 'Gear slot icons in priority panels',
        description: 'Gear Priority and Who Needs It panels display slot icons',
        details:
          'Each gear slot in the Gear Priority and Who Needs It panels now shows the corresponding gear slot icon (same icons used in player cards without imported BiS). Icons are locally stored with multiple color variants available.',
      },
      {
        category: 'improvement',
        title: 'Icon Gallery developer tool',
        description: 'Visual reference page for all custom icons',
        details:
          'New /icon-gallery.html page shows all gear slot icons (10 color variants), upgrade material icons (original + silhouettes), and job icons. Includes XIVAPI URLs and regeneration commands for icon processing.',
      },
      {
        category: 'improvement',
        title: 'BiS import modal improvements',
        description: 'Better UX for importing gear sets',
        details:
          'BiS import modal now defaults to the first preset in the list. Select component highlights selected items more clearly. Gear tooltips always show on hover for quick reference.',
        commits: [
          { hash: '6e5ca21', message: 'feat: BiS modal UX improvements and gear tooltips' },
          { hash: '940af1d', message: 'feat: default BiS import preset to first item in list' },
        ],
      },
      {
        category: 'fix',
        title: 'Select highlight styling',
        description: 'Fixed Select component to show proper highlight on selected items',
        details:
          'The Select dropdown now properly highlights the currently selected item with the accent color, making it clearer which option is active.',
        pr: 27,
        prTitle: 'feat: Setup Wizard, PlayerSetupBanner, and UX improvements',
        commits: [{ hash: 'c746be3', message: 'fix: Select highlight styling and player reassignment state sync' }],
      },
      {
        category: 'fix',
        title: 'Player reassignment state sync',
        description: 'Fixed state synchronization when reassigning players',
        details:
          'When reassigning a player to a different user, the UI state now properly syncs to reflect the change immediately without requiring a refresh.',
        pr: 27,
        prTitle: 'feat: Setup Wizard, PlayerSetupBanner, and UX improvements',
        commits: [{ hash: 'c746be3', message: 'fix: Select highlight styling and player reassignment state sync' }],
      },
      {
        category: 'fix',
        title: 'Healer slot label updates',
        description: 'Healer position labels now correctly reflect selected job type',
        details:
          'When selecting a job in healer slots, the label now updates to show the specific healer type (Pure Healer/Shield Healer) based on the selected job rather than the template position.',
        commits: [
          { hash: '72d6528', message: 'fix: show specific healer type in slot label for all positions' },
          { hash: 'd3bcd19', message: 'fix: update slot label when healer type differs from position' },
          { hash: '690c8df', message: 'fix: update healer quick-select buttons based on selected job type' },
        ],
      },
      {
        category: 'fix',
        title: 'Modal backdrop rendering',
        description: 'Removed backdrop blur from modals to prevent rendering artifacts',
        details:
          'Modal backdrops no longer use backdrop-blur CSS which was causing visual artifacts on some systems. The overlay effect now uses opacity alone for consistent rendering.',
        pr: 27,
        prTitle: 'feat: Setup Wizard, PlayerSetupBanner, and UX improvements',
        commits: [{ hash: '01e6d4d', message: 'fix: remove backdrop blur from Modal to prevent rendering artifacts' }],
      },
    ],
  },
  {
    version: '1.7.1',
    date: '2026-01-15T22:56:32Z',
    title: 'Session Stability',
    highlights: ['Fixed session timeouts', 'Improved token refresh'],
    items: [
      {
        category: 'fix',
        title: 'Session timeout after 15 minutes',
        description: 'Fixed 401 errors that occurred after ~15 minutes of active use',
        details:
          'The access token expires every 15 minutes and should automatically refresh. However, when multiple API calls failed simultaneously, each tried to refresh independently, hitting rate limits and causing errors. Now uses a singleton pattern where all failing requests share a single refresh, preventing rate limit issues.',
        pr: 30,
        prTitle: 'fix: session expiry auth handling and UI improvements',
        commits: [{ hash: 'a611b64', message: 'fix: session expiry auth handling and UI improvements (#30)' }],
      },
      {
        category: 'improvement',
        title: 'Admin pages use standard API client',
        description: 'Admin Dashboard and View As now use the shared API wrapper',
        details:
          'Previously, admin pages used raw fetch() calls that bypassed automatic token refresh. Now they use the standard API client with automatic 401 handling, retry logic, and proper error types.',
        pr: 24,
        prTitle: 'fix: use api wrapper for automatic token refresh in admin pages',
        commits: [{ hash: 'e4080bb', message: 'fix: use api wrapper for automatic token refresh in admin pages (#24)' }],
      },
    ],
  },
  {
    version: '1.7.0',
    date: '2026-01-11T19:05:13Z',
    title: 'Admin Assignment & Polish',
    highlights: ['Assign players to users', 'Role-colored badges'],
    items: [
      {
        category: 'feature',
        title: 'Admin player assignment',
        description: 'Owners and admins can assign Discord users to player cards',
        details:
          'Right-click a player card and select "Assign Player" to link a Discord user. Choose from existing members or enter a user ID manually. The assigned user can then edit their own player card. If the user isn\'t already a member, they\'ll be added with Member role automatically.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'feature',
        title: 'Role-colored player badges',
        description: 'Linked users show their membership role with colored badges',
        details:
          'Player cards now display the linked user\'s role with color-coded badges: Owner (teal), Lead (purple), Member (blue), and Linked-only (amber for users linked but not members). Makes it easy to see who has what permissions at a glance.',
        pr: 22,
        prTitle: 'feat(admin): navigation-based admin mode + player badge colors',
        commits: [{ hash: '94850ad', message: 'feat(admin): navigation-based admin mode + player badge colors (#22)' }],
      },
      {
        category: 'feature',
        title: 'Double-click confirm pattern',
        description: 'Dangerous actions require click-to-arm, click-to-confirm',
        details:
          'Destructive actions like revoking invitations or clearing history now use a double-click confirmation pattern. First click arms the button (shows "Confirm?"), second click executes. Auto-resets after 3 seconds or when you click away.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'improvement',
        title: 'Modal header icons',
        description: 'All modals now have contextual icons in their headers',
        details:
          'Modals display relevant icons next to their titles for better visual context. Danger modals show trash/reset icons in red/warning colors, action modals show contextual icons like package for loot or gem for materials.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'improvement',
        title: 'Job icons in recipient dropdowns',
        description: 'Loot recipient selectors show job icons',
        details:
          'When selecting a loot recipient, you now see job icons next to player names, making it easier to identify the correct player especially when multiple players have similar names.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'improvement',
        title: 'Static Settings polish',
        description: 'Tab icons and proper danger button styling',
        details:
          'The Static Settings modal now displays icons on each tab and uses proper danger button styling for destructive actions like deleting a static or leaving a group.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'fix',
        title: 'Race condition handling',
        description: 'Membership creation handles concurrent requests gracefully',
        details:
          'When two requests try to create the same membership simultaneously, the system now handles this gracefully by returning the existing membership instead of throwing an error. Prevents "already a member" errors during rapid operations.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'fix',
        title: 'Input validation for user IDs',
        description: 'Discord ID and UUID format validation in assignment modal',
        details:
          'The manual user ID input now validates the format before submission. Accepts Discord IDs (17-19 digit snowflakes) or UUIDs. Shows inline error message for invalid formats.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
      {
        category: 'improvement',
        title: 'Comprehensive test coverage',
        description: '23 new backend tests for player assignment',
        details:
          'Added comprehensive test coverage for the admin player assignment feature, including permission checks, edge cases, race conditions, and integration tests. Backend now has 160 tests total.',
        pr: 23,
        prTitle: 'v1.0.8: Admin Player Assignment & Modal Polish',
        commits: [{ hash: '69384d7', message: 'v1.0.8: Admin Player Assignment & Modal Polish (#23)' }],
      },
    ],
  },
  {
    version: '1.6.0',
    date: '2026-01-11T10:04:21Z',
    title: 'Audit Complete',
    highlights: ['Skeleton loaders', 'Reusable hooks'],
    items: [
      {
        category: 'feature',
        title: 'Skeleton loading states',
        description: 'Loading placeholders for Dashboard static cards',
        details:
          'Dashboard now shows skeleton placeholders while loading your statics instead of a blank screen. Both grid and list views have dedicated skeleton components that match the final layout, improving perceived performance.',
        pr: 21,
        prTitle: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011)',
        commits: [{ hash: 'f66f59c', message: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011) (#21)' }],
      },
      {
        category: 'feature',
        title: 'useModal hook',
        description: 'Reusable modal state management',
        details:
          'New useModal and useModalWithData hooks eliminate boilerplate for modal open/close state. useModalWithData also handles passing data to the modal when opening it.',
        pr: 21,
        prTitle: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011)',
        commits: [{ hash: 'f66f59c', message: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011) (#21)' }],
      },
      {
        category: 'feature',
        title: 'useDebounce hook',
        description: 'Debounce utilities for values and callbacks',
        details:
          'New useDebounce hook for debouncing values (useful for search inputs) and useDebouncedCallback for debouncing function calls. Prevents excessive API calls and re-renders during rapid input.',
        pr: 21,
        prTitle: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011)',
        commits: [{ hash: 'f66f59c', message: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011) (#21)' }],
      },
      {
        category: 'feature',
        title: 'ErrorMessage component',
        description: 'Error display with retry button',
        details:
          'New ErrorMessage component displays errors consistently with an optional retry button. InlineError variant for compact inline display. Both support custom styling and messaging.',
        pr: 21,
        prTitle: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011)',
        commits: [{ hash: 'f66f59c', message: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011) (#21)' }],
      },
      {
        category: 'improvement',
        title: 'Button component variants',
        description: 'Added success and link button variants',
        details:
          'Button component now has 7 variants: primary, secondary, danger, warning, success, ghost, and link. All variants support loading states, disabled states, and icon placement.',
        pr: 21,
        prTitle: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011)',
        commits: [{ hash: 'f66f59c', message: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011) (#21)' }],
      },
      {
        category: 'improvement',
        title: 'Audit resolution',
        description: 'All actionable audit items resolved',
        details:
          'Completed all P0-P2 audit items from v1.0.1-v1.0.6 audits. Only R-002 (props drilling) remains intentionally deferred as hooks adequately mitigate the issue.',
        commits: [
          { hash: 'f66f59c', message: 'feat: Complete audit cleanup tasks (U-001, D-001, R-008, U-004, U-011) (#21)' },
          { hash: 'd10870b', message: 'perf: Add React.memo to list items to prevent unnecessary re-renders (MEDIUM-002) (#20)' },
          { hash: '39b13c1', message: 'refactor: Split SectionedLogView component (HIGH-008) (#19)' },
        ],
      },
    ],
  },
  {
    version: '1.5.1',
    date: '2026-01-11T03:23:27Z',
    title: 'Security Hardening',
    highlights: ['httpOnly cookie auth', 'XSS protection'],
    items: [
      {
        category: 'improvement',
        title: 'httpOnly cookie authentication',
        description: 'Tokens now stored in secure httpOnly cookies instead of localStorage',
        details:
          'Authentication tokens are now stored in httpOnly cookies that JavaScript cannot access. This protects against XSS attacks that could steal tokens from localStorage. Cookies are automatically sent with requests via credentials: include.',
        pr: 18,
        prTitle: 'security: migrate JWT tokens to httpOnly cookies',
        commits: [{ hash: 'c992e6e', message: 'security: migrate JWT tokens to httpOnly cookies (#18)' }],
      },
      {
        category: 'improvement',
        title: 'SameSite cookie protection',
        description: 'Cookies set with SameSite=Lax to prevent CSRF attacks',
        details:
          'All authentication cookies use SameSite=Lax attribute, preventing cross-site request forgery attacks. Cookies are only sent with same-site requests or top-level navigation.',
        pr: 18,
        prTitle: 'security: migrate JWT tokens to httpOnly cookies',
        commits: [{ hash: 'c992e6e', message: 'security: migrate JWT tokens to httpOnly cookies (#18)' }],
      },
      {
        category: 'improvement',
        title: 'Secure flag for production',
        description: 'Cookies only sent over HTTPS in production',
        details:
          'Authentication cookies in production are marked with the Secure flag, ensuring they are only transmitted over encrypted HTTPS connections.',
        pr: 18,
        prTitle: 'security: migrate JWT tokens to httpOnly cookies',
        commits: [{ hash: 'c992e6e', message: 'security: migrate JWT tokens to httpOnly cookies (#18)' }],
      },
      {
        category: 'improvement',
        title: 'Protected logout endpoint',
        description: 'Logout requires authentication to prevent CSRF logout attacks',
        details:
          'The logout endpoint now requires a valid access token. This prevents malicious sites from forcing users to logout via cross-site requests.',
        pr: 18,
        prTitle: 'security: migrate JWT tokens to httpOnly cookies',
        commits: [{ hash: 'da9e2d5', message: 'security: protect logout endpoint from CSRF by requiring authentication' }],
      },
      {
        category: 'fix',
        title: 'Token refresh on logout',
        description: 'Logout now works even with expired access tokens',
        details:
          'If your access token has expired when you click logout, the app now automatically refreshes it first to ensure cookies are properly cleared on the server.',
        pr: 18,
        prTitle: 'security: migrate JWT tokens to httpOnly cookies',
        commits: [{ hash: 'd57d175', message: 'fix: address cookie security issues in logout' }],
      },
      {
        category: 'fix',
        title: 'Auth state persistence',
        description: 'Fixed stale authentication state after cookie expiry',
        details:
          'The app no longer persists isAuthenticated to localStorage, preventing cases where the UI showed you as logged in after cookies expired. Auth state is now verified with the backend on app load.',
        pr: 18,
        prTitle: 'security: migrate JWT tokens to httpOnly cookies',
        commits: [{ hash: 'c992e6e', message: 'security: migrate JWT tokens to httpOnly cookies (#18)' }],
      },
    ],
  },
  {
    version: '1.5.0',
    date: '2026-01-10T18:28:06Z',
    title: 'Shortcuts & Polish',
    highlights: ['Redesigned shortcuts', 'Shortcut hints in menus'],
    items: [
      {
        category: 'improvement',
        title: 'Redesigned keyboard shortcuts',
        description: 'Browser-friendly shortcuts that never conflict with browser defaults',
        details:
          'Management shortcuts changed from Ctrl+P/T/R to Alt+Shift+P/N/R/S to avoid conflicts with browser Print, New Tab, and Refresh. Week navigation now uses Alt+Arrow instead of Ctrl+Arrow. All shortcuts now work reliably across Chrome, Firefox, and Safari.',
        pr: 22,
        prTitle: 'feat(admin): navigation-based admin mode + player badge colors',
        commits: [{ hash: 'c908dca', message: 'feat: Overhaul keyboard shortcuts system' }],
      },
      {
        category: 'feature',
        title: 'Shortcut hints in settings menu',
        description: 'Keyboard shortcuts shown in the gear icon dropdown menu',
        details:
          'The settings gear menu now displays keyboard shortcuts next to each action (Add Player, New Tier, etc.). Makes shortcuts more discoverable without opening the help modal.',
        pr: 22,
        prTitle: 'feat(admin): navigation-based admin mode + player badge colors',
        commits: [{ hash: 'c908dca', message: 'feat: Overhaul keyboard shortcuts system' }],
      },
      {
        category: 'improvement',
        title: 'Readable shortcut notation',
        description: 'Shortcuts shown as Ctrl+S instead of symbols like ⌃S',
        details:
          'All keyboard shortcuts throughout the app now use word notation (Ctrl+, Alt+, Shift+) instead of Mac-style symbols. More readable for all users regardless of platform.',
        pr: 22,
        prTitle: 'feat(admin): navigation-based admin mode + player badge colors',
        commits: [{ hash: 'c908dca', message: 'feat: Overhaul keyboard shortcuts system' }],
      },
      {
        category: 'feature',
        title: 'Tips carousel in header',
        description: 'Rotating tips and tricks shown in the header bar',
        details:
          'A subtle tips carousel in the header shows helpful hints that cycle every 15 seconds. Tips are context-aware based on your current tab. Click to cycle faster, or dismiss permanently.',
        pr: 22,
        prTitle: 'feat(admin): navigation-based admin mode + player badge colors',
        commits: [{ hash: 'c908dca', message: 'feat: Overhaul keyboard shortcuts system' }],
      },
      {
        category: 'fix',
        title: 'V key works on Weapon Priorities',
        description: 'Expand/collapse all now works on the Loot tab weapon priorities',
        details:
          'Pressing V on the Loot tab now properly toggles expand/collapse on the Weapon Priorities view. Previously only worked on Players and Log tabs.',
        pr: 22,
        prTitle: 'feat(admin): navigation-based admin mode + player badge colors',
        commits: [{ hash: 'c908dca', message: 'feat: Overhaul keyboard shortcuts system' }],
      },
      {
        category: 'fix',
        title: 'Week navigation keyboard shortcut',
        description: 'Alt+Arrow now properly navigates weeks on Log tab',
        details:
          'Fixed the week navigation keyboard shortcuts on the Log tab. Alt+Left goes to previous week, Alt+Right to next week. Previously used Ctrl+Arrow which conflicted with browser cursor navigation.',
        commits: [
          { hash: 'c908dca', message: 'feat: Overhaul keyboard shortcuts system' },
          { hash: 'dbe36ec', message: 'fix: Resolve duplicate View As banners, focus ring artifacts, and Shift+S navigation' },
        ],
      },
    ],
  },
  {
    version: '1.4.0',
    date: '2026-01-10T23:52:39Z',
    title: 'Design System & UX',
    highlights: ['Cross-week navigation', 'Enhanced shortcuts'],
    items: [
      {
        category: 'feature',
        title: 'Cross-week loot navigation',
        description: 'Jump to loot entries in any week from player cards',
        details:
          'Clicking "Go to loot entry" from a player card now automatically switches to the correct week and highlights the entry. Previously required manually selecting the week first.',
        pr: 15,
        prTitle: 'Design System V2 Migration - Complete Semantic Token Implementation',
        commits: [{ hash: 'c32f6b7', message: 'Design System V2 Migration - Complete Semantic Token Implementation (#15)' }],
      },
      {
        category: 'feature',
        title: 'Enhanced keyboard shortcuts',
        description: 'New shortcuts for logging and navigation',
        details:
          'Alt+L opens Log Loot modal, Alt+M opens Log Material modal, Alt+B opens Mark Floor Cleared. Shift+S navigates to My Statics. Shift+? shows keyboard shortcuts help. All shortcuts shown in menus and tooltips.',
        pr: 16,
        prTitle: 'refactor(GroupView): extract hooks and components for better maintainability',
        commits: [{ hash: 'fd5ea3e', message: 'refactor(GroupView): extract hooks and components for better maintainability (#16)' }],
      },
      {
        category: 'feature',
        title: 'Shift+Click to copy links',
        description: 'Quick link copying from player cards and loot entries',
        details:
          'Shift+Click on player cards or loot entries in the grid view to instantly copy a shareable link. Faster than right-click > Copy URL for power users.',
        pr: 16,
        prTitle: 'refactor(GroupView): extract hooks and components for better maintainability',
        commits: [{ hash: 'fd5ea3e', message: 'refactor(GroupView): extract hooks and components for better maintainability (#16)' }],
      },
      {
        category: 'feature',
        title: 'Keyboard Shortcuts in User menu',
        description: 'Quick access to shortcuts help from user dropdown',
        details:
          'New "Keyboard Shortcuts" item in the user dropdown menu with "?" hotkey hint. Opens the same help modal as pressing Shift+?.',
        pr: 16,
        prTitle: 'refactor(GroupView): extract hooks and components for better maintainability',
        commits: [{ hash: 'fd5ea3e', message: 'refactor(GroupView): extract hooks and components for better maintainability (#16)' }],
      },
      {
        category: 'improvement',
        title: 'Hotkey hints in UI',
        description: 'Keyboard shortcuts shown in tooltips and menus',
        details:
          'Action buttons (Log Loot, Log Material, Mark Floor Cleared) now show their hotkey in tooltips. My Statics menu item shows Shift+S hint. Improved discoverability for power users.',
        pr: 16,
        prTitle: 'refactor(GroupView): extract hooks and components for better maintainability',
        commits: [{ hash: 'fd5ea3e', message: 'refactor(GroupView): extract hooks and components for better maintainability (#16)' }],
      },
      {
        category: 'improvement',
        title: 'GearTable UI improvements',
        description: 'Cleaner gear table with better visual hierarchy',
        details:
          'Removed cramped Item name column for better small-screen support. CurrentSource column hidden by default (available in code for future use). BiS source toggle converted to compact button.',
        pr: 15,
        prTitle: 'Design System V2 Migration - Complete Semantic Token Implementation',
        commits: [{ hash: 'c32f6b7', message: 'Design System V2 Migration - Complete Semantic Token Implementation (#15)' }],
      },
      {
        category: 'improvement',
        title: 'BiS Import modal enhancements',
        description: 'Job and gear icons in import modal',
        details:
          'BiS Import modal now shows job icons in preset list and gear slot icons when previewing imported sets. Easier to verify you\'re importing the right configuration.',
        pr: 15,
        prTitle: 'Design System V2 Migration - Complete Semantic Token Implementation',
        commits: [{ hash: 'c32f6b7', message: 'Design System V2 Migration - Complete Semantic Token Implementation (#15)' }],
      },
      {
        category: 'fix',
        title: 'Week switching visual bug',
        description: 'Loot entries now appear immediately when navigating across weeks',
        details:
          'Fixed bug where loot entries wouldn\'t appear after jumping to a different week via player card navigation. Required refresh or manual week toggle before. Now updates instantly.',
        pr: 16,
        prTitle: 'refactor(GroupView): extract hooks and components for better maintainability',
        commits: [{ hash: 'fd5ea3e', message: 'refactor(GroupView): extract hooks and components for better maintainability (#16)' }],
      },
      {
        category: 'fix',
        title: 'Job change confirmation',
        description: 'Proper confirmation when changing player job',
        details:
          'Changing a player\'s job now shows a confirmation dialog warning about gear reset. Player card highlights briefly after job change to confirm the update.',
        pr: 15,
        prTitle: 'Design System V2 Migration - Complete Semantic Token Implementation',
        commits: [{ hash: 'c32f6b7', message: 'Design System V2 Migration - Complete Semantic Token Implementation (#15)' }],
      },
    ],
  },
  {
    version: '1.3.0',
    date: '2026-01-09T23:53:42Z',
    title: 'Keyboard Shortcuts',
    highlights: ['Keyboard shortcuts', 'Documentation updates'],
    items: [
      {
        category: 'feature',
        title: 'Keyboard shortcuts',
        description: 'Quick navigation and controls for power users',
        details:
          'Press ? to see all available shortcuts. Use 1-4 to switch tabs (Players/Loot/Log/Summary), v and g to toggle view modes on the Players tab, and Escape to close modals. All modals now close with Escape key.',
        pr: 14,
        prTitle: 'Update status documentation to reflect completed items',
        commits: [{ hash: '8e949e5', message: 'Add keyboard shortcuts for common actions' }],
      },
      {
        category: 'improvement',
        title: 'Updated documentation',
        description: 'Comprehensive status document updates and user guides',
        details:
          'Updated CONSOLIDATED_STATUS.md to reflect completed items from previous releases. Added keyboard shortcuts documentation to Member Guide and developer docs.',
        pr: 14,
        prTitle: 'Update status documentation to reflect completed items',
        commits: [{ hash: '6795b62', message: 'Update status docs: mark completed items from previous PRs' }],
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2026-01-09T23:06:02Z',
    title: 'UX Improvements',
    highlights: ['Grid view for loot logging', 'Material editing & sub filtering'],
    items: [
      {
        category: 'feature',
        title: 'Weekly Loot Grid view',
        description: 'Spreadsheet-style grid for viewing and logging weekly loot',
        details:
          'New grid view in the Log tab shows loot distribution across players by floor. Click cells to log items, right-click for context menus. Includes loot count summary bar with fairness indicators and floor-colored headers.',
        commits: [
          { hash: '99b8fb8', message: 'Add context menus, subs toggle, and floor selector alignment' },
          { hash: '4222d36', message: 'UX improvements phase 2 - quick wins' },
        ],
      },
      {
        category: 'feature',
        title: 'Unified floor selectors',
        description: 'Consistent colored floor tabs across all panels',
        details:
          'Floor selectors in Gear Priorities, Who Needs It, and Log By Floor views now all use the same floor-colored button tab style. Improved visual consistency and accessibility with aria-pressed attributes.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '1944057', message: 'Implement four UX improvements' }],
      },
      {
        category: 'feature',
        title: 'Smart tab navigation',
        description: 'Automatic tab selection when switching statics',
        details:
          'When switching to a static with no players, automatically shows the Players tab. When switching to a static with players, preserves your current tab selection. Prevents confusion when navigating between statics.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '1944057', message: 'Implement four UX improvements' }],
      },
      {
        category: 'feature',
        title: 'Dashboard context menus',
        description: 'Right-click static cards for quick actions',
        details:
          'Static group cards on the Dashboard now have context menus with quick access to Open, Rename, Copy Share Code, and Delete (for owners). Streamlines common management tasks.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '1944057', message: 'Implement four UX improvements' }],
      },
      {
        category: 'feature',
        title: 'Release Notes navigation',
        description: 'Collapsible version sections with scroll-synced nav',
        details:
          'Release Notes page redesigned with collapsible version sections and a sticky navigation panel. Click version numbers to jump to that release. Auto-expands sections when scrolling or navigating via URL hash.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '1944057', message: 'Implement four UX improvements' }],
      },
      {
        category: 'improvement',
        title: 'Subs toggle styling',
        description: 'Substitute players toggle matches G1/G2 style',
        details:
          'The Subs toggle button now has the same icon and accent color style as G1/G2 toggles. Works independently from group view toggles - you can show subs without enabling G1/G2 split.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '15a7d36', message: 'Fix UX issues from manual testing' }],
      },
      {
        category: 'improvement',
        title: 'Admin Dashboard improvements',
        description: 'Better column headers and view-as functionality',
        details:
          'Column sort icons now always rendered to prevent layout shift when sorting. Added reserved space for action icons in the Actions column.',
        commits: [
          { hash: '4dee7da', message: 'Address PR #11 feedback and add admin UX improvements' },
          { hash: '15a7d36', message: 'Fix UX issues from manual testing' },
        ],
      },
      {
        category: 'improvement',
        title: 'Accessibility enhancements',
        description: 'Keyboard navigation and screen reader support',
        details:
          'Grid cells now have proper keyboard navigation with role="button", tabIndex, and Enter/Space handlers. Floor selector buttons have aria-pressed. Version navigation has aria-labels. Subs toggle has aria-label.',
        commits: [
          { hash: '24e00c1', message: 'Address PR feedback: accessibility attrs for grid cells, event listener cleanup' },
          { hash: '6bcaf91', message: 'Address PR feedback: consistent setPageMode, aria-labels for toggles and nav' },
          { hash: 'd565ee9', message: 'Address PR feedback: canEdit check, aria-pressed, status updates' },
        ],
      },
      {
        category: 'fix',
        title: 'Grid context menu permissions',
        description: 'Edit/Delete options now respect canEdit permission',
        details:
          'Fixed security bug where grid context menu showed Edit/Delete options to users without edit permission. Now properly checks canEdit before displaying these options.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: 'd565ee9', message: 'Address PR feedback: canEdit check, aria-pressed, status updates' }],
      },
      {
        category: 'fix',
        title: 'Loot edit gear sync',
        description: 'Editing loot recipient now updates both player cards',
        details:
          'When editing a loot entry and changing the recipient, the old recipient\'s gear checkbox is now properly unchecked and the new recipient\'s is checked. Previously only worked for new entries.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '15a7d36', message: 'Fix UX issues from manual testing' }],
      },
      {
        category: 'fix',
        title: 'Grid URL highlight',
        description: 'Deep links to loot entries now highlight in grid view',
        details:
          'URLs with ?entry=123 parameter now properly highlight the corresponding cell in grid view with a pulse animation. Previously only worked in list view.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '15a7d36', message: 'Fix UX issues from manual testing' }],
      },
      {
        category: 'fix',
        title: 'Layout shift fixes',
        description: 'Prevented UI jumping when switching views',
        details:
          'Fixed layout shift when switching between By Floor and Timeline views in Log tab. Floor filter now uses invisible class instead of conditional rendering.',
        pr: 10,
        prTitle: 'UX Improvements Phase 1 & 2',
        commits: [{ hash: '15a7d36', message: 'Fix UX issues from manual testing' }],
      },
      {
        category: 'feature',
        title: 'Material log editing',
        description: 'Edit existing material entries from Log tab',
        details:
          'Click existing material cells in grid view or use context menu in list view to edit material log entries. Supports changing recipient, week, and notes.',
        pr: 13,
        prTitle: 'Fix admin system bugs: banner display, permissions, sorting',
        commits: [{ hash: '7804947', message: 'Fix admin system bugs: banner display, permissions, sorting' }],
      },
      {
        category: 'feature',
        title: 'Substitute player filtering',
        description: 'Subs excluded from priority calculations by default',
        details:
          'Substitute players are now excluded from Loot Priority tab, Summary tab, and Mark Floor Cleared modal. Loot logging modals have an "Include Subs" checkbox to optionally include substitutes in recipient lists.',
        pr: 13,
        prTitle: 'Fix admin system bugs: banner display, permissions, sorting',
        commits: [{ hash: '7804947', message: 'Fix admin system bugs: banner display, permissions, sorting' }],
      },
      {
        category: 'fix',
        title: 'Admin banner display',
        description: 'Fixed admin access banner not appearing',
        details:
          'Admin users now correctly see the amber "Admin Access" banner when viewing statics they don\'t belong to. The isAdminAccess flag is now properly returned from all API endpoints.',
        pr: 13,
        prTitle: 'Fix admin system bugs: banner display, permissions, sorting',
        commits: [{ hash: '7804947', message: 'Fix admin system bugs: banner display, permissions, sorting' }],
      },
      {
        category: 'fix',
        title: 'Admin dashboard sorting',
        description: 'Fixed sorting by member count, tier count, and owner',
        details:
          'Sorting in Admin Dashboard now works correctly for computed columns (member count, tier count) and owner information using optimized subqueries.',
        pr: 13,
        prTitle: 'Fix admin system bugs: banner display, permissions, sorting',
        commits: [{ hash: '7804947', message: 'Fix admin system bugs: banner display, permissions, sorting' }],
      },
      {
        category: 'fix',
        title: 'iLv calculation accuracy',
        description: 'Fixed inflated averages for unconfigured gear',
        details:
          'Players with few gear slots configured no longer show inflated iLv. Unknown/unconfigured slots now use crafted gear baseline (770) instead of being excluded from the average.',
        pr: 13,
        prTitle: 'Fix admin system bugs: banner display, permissions, sorting',
        commits: [{ hash: '7804947', message: 'Fix admin system bugs: banner display, permissions, sorting' }],
      },
      {
        category: 'fix',
        title: 'Mark Floor Cleared state reset',
        description: 'Modal now resets properly when reopened',
        details:
          'Fixed bug where Mark Floor Cleared modal retained previous selections. Modal state now properly resets when opened.',
        pr: 13,
        prTitle: 'Fix admin system bugs: banner display, permissions, sorting',
        commits: [{ hash: '7804947', message: 'Fix admin system bugs: banner display, permissions, sorting' }],
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-01-09T11:35:01Z',
    title: 'Performance & Reliability',
    highlights: ['Bulk group duplication', '228 automated tests'],
    items: [
      {
        category: 'feature',
        title: 'Bulk group duplication',
        description: 'Duplicate static groups with a single API call',
        details:
          'New bulk duplication endpoint replaces 40+ individual API calls with a single transaction. Includes options to copy tiers and players, with proper reset of tracking data and ownership.',
        commits: [
          { hash: '0ba99c7', message: 'Combined audit improvements: performance, testing, and utilities' },
        ],
      },
      {
        category: 'feature',
        title: 'Frontend utilities',
        description: 'New error handler, logger, and event bus utilities',
        details:
          'Centralized error parsing with HTTP status messages, development-aware logging with scoping and timing, and pub/sub event bus for cross-component communication.',
        commits: [
          { hash: '0ba99c7', message: 'Combined audit improvements: performance, testing, and utilities' },
        ],
      },
      {
        category: 'feature',
        title: 'Skeleton loading components',
        description: 'Loading placeholder components for better perceived performance',
        details:
          'New skeleton components show loading states while data is being fetched, improving user experience during slow network conditions.',
      },
      {
        category: 'improvement',
        title: 'Database performance',
        description: 'Added 6 database indexes for faster queries',
        details:
          'New indexes on snapshot_players.position, loot entries, material entries, and page ledger entries. Improves query performance especially for large groups with extensive loot history.',
        commits: [
          { hash: '0ba99c7', message: 'Combined audit improvements: performance, testing, and utilities' },
        ],
      },
      {
        category: 'improvement',
        title: 'Zustand selector hooks',
        description: '11 new selector hooks for optimized component re-renders',
        details:
          'Specialized selector hooks like useTierPlayers, usePlayersByGroup, and useCurrentTierMeta prevent unnecessary re-renders by only subscribing to relevant state slices.',
        commits: [
          { hash: '0ba99c7', message: 'Combined audit improvements: performance, testing, and utilities' },
        ],
      },
      {
        category: 'improvement',
        title: 'Bundle optimization',
        description: 'Vite manual chunks for faster loading',
        details:
          'Split vendor bundles into react-vendor, state management, drag-and-drop, Radix UI, and icons. Improves caching and reduces initial load time.',
      },
      {
        category: 'improvement',
        title: 'Production config validation',
        description: 'Automatic validation of production environment settings',
        details:
          'Backend now validates JWT secret strength, debug mode, SQLite rejection for production, and warns about missing CORS configuration. Prevents common deployment mistakes.',
      },
      {
        category: 'improvement',
        title: 'Comprehensive test suite',
        description: '238 automated tests across backend and frontend',
        details:
          'Backend: 96 tests covering auth, config validation, group duplication, tier activation, and API response validation. Frontend: 142 tests for error handling, logging, event bus, and Zustand selectors.',
        commits: [
          { hash: '0df6fa9', message: 'Add comprehensive integration tests for PR #9' },
        ],
      },
      {
        category: 'fix',
        title: 'Tier activation logic',
        description: 'Fixed bug where re-activating an active tier could cause issues',
        details:
          'Changed tier deactivation from SELECT+loop to bulk UPDATE statement. Now properly handles edge cases like re-activating already active tiers and ensures only one tier is active per group.',
        commits: [
          { hash: '037caba', message: 'Fix tier activation bug and update test dates' },
          { hash: '050dfb4', message: 'Fix useShallow import and tier duplication is_active handling' },
        ],
      },
      {
        category: 'fix',
        title: 'Auth store circular dependency',
        description: 'Fixed initialization error on app load',
        details:
          'Resolved circular dependency between authStore and api modules by extracting API_BASE_URL to a separate config module. Prevents "Cannot access before initialization" errors.',
        commits: [
          { hash: 'b1b8b39', message: 'Fix circular dependency between authStore and api' },
        ],
      },
      {
        category: 'fix',
        title: 'Group duplication improvements',
        description: 'Fixed settings deep copy and active tier handling',
        details:
          'Group settings are now properly deep copied to prevent shared references. Only one tier remains active after duplication, even if source had multiple active tiers.',
        commits: [
          { hash: '360ecf2', message: 'Address final PR feedback' },
        ],
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-01-09T06:19:03Z',
    title: 'Documentation & Polish',
    highlights: ['Comprehensive documentation', 'Deep linking & Copy URL'],
    items: [
      {
        category: 'feature',
        title: 'Documentation hub',
        description: 'New /docs section with guides for leads and members',
        details:
          'Complete documentation system with role-based guides (Leads vs Members), common tasks reference, and technical documentation. Includes Getting Started guides, API reference, loot math explanations, and design system documentation.',
        link: { href: '/docs', label: 'View Documentation' },
        pr: 8,
        prTitle: 'Fix three major issues: auth persistence, universal tomestone, weapon priority',
        commits: [{ hash: 'c9f1672', message: 'Add comprehensive documentation system' }],
      },
      {
        category: 'feature',
        title: 'Roadmap & Status page',
        description: 'Development plan and current state visibility',
        details:
          'New page showing completed phases, planned features, and known issues. Helps users understand what features exist and what\'s coming next.',
        link: { href: '/docs/roadmap', label: 'View Roadmap' },
        pr: 8,
        prTitle: 'Fix three major issues: auth persistence, universal tomestone, weapon priority',
        commits: [{ hash: '0bda88a', message: 'Add Roadmap & Status documentation page' }],
      },
      {
        category: 'feature',
        title: 'API reference & cookbook',
        description: 'Full API documentation with Python and curl examples',
        details:
          'Interactive API documentation covering all endpoints: authentication, static groups, tier snapshots, players, loot logging, and BiS import. Includes a cookbook with copy-paste examples for common workflows.',
        link: { href: '/docs/api', label: 'View API Docs' },
      },
      {
        category: 'feature',
        title: 'Loot math documentation',
        description: 'Detailed explanations of priority calculations and formulas',
        details:
          'Deep dive into how priority scores are calculated, including role-based weighting, slot value weights, weapon priority system, and the book/page economy.',
        link: { href: '/docs/loot-math', label: 'View Loot Math' },
      },
      {
        category: 'feature',
        title: 'Release notes system',
        description: 'Track updates with version history and new release notifications',
        details:
          'New release banner appears when updates are deployed. Dismissible by clicking X or viewing release notes. Version history page shows all releases with categorized changes.',
        link: { href: '/docs/release-notes', label: 'View Release Notes' },
      },
      {
        category: 'feature',
        title: 'Deep linking & shareable URLs',
        description: 'Share links to specific tabs, views, players, and loot entries',
        details:
          'URLs now capture your current view state. Share a link to jump directly to a specific tab, floor, sort order, or even highlight a specific player card or loot entry. Parameters include: tab, subtab, floor, view, groups, sort, logLayout, logView, weaponFilter, player, and entry.',
        commits: [
          { hash: 'deb7919', message: 'Add extended deep linking and Copy URL features' },
          { hash: '24c4b66', message: 'Add URL deep linking for tabs and documentation anchors' },
        ],
      },
      {
        category: 'feature',
        title: 'Copy URL for players and loot entries',
        description: 'Right-click player cards or hover loot entries to copy shareable links',
        details:
          'New "Copy URL" option in player card context menu and on loot entry hover. When someone follows the link, the item briefly highlights with a teal glow animation to draw attention.',
        pr: 8,
        prTitle: 'Fix three major issues: auth persistence, universal tomestone, weapon priority',
        commits: [{ hash: 'deb7919', message: 'Add extended deep linking and Copy URL features' }],
      },
      {
        category: 'improvement',
        title: 'Auto-expand weapon priority on ties',
        description: 'Weapon priority section now auto-expands when there are rolling ties',
        details:
          'When multiple players are tied for weapon priority, the weapon priority section automatically expands to show the tie-breaker information.',
        image: '/images/release-notes/weapon-priorities.gif',
        pr: 8,
        prTitle: 'Fix three major issues: auth persistence, universal tomestone, weapon priority',
        commits: [{ hash: 'fe1cb55', message: 'Auto-expand weapon priority section when rolling ties' }],
      },
      {
        category: 'fix',
        title: 'Weapon job tracking in loot log',
        description: 'Fixed weapon logging to properly track job assignments',
        details:
          'Weapon drops now correctly record which job the weapon was assigned to. This affects both the loot log history and weapon priority calculations.',
        image: '/images/release-notes/weapon-type.png',
        commits: [
          { hash: 'a3c454b', message: 'Fix weapon job tracking in loot log and priority updates' },
          { hash: '24acf84', message: 'Improve weapon logging with job tracking and extra loot tagging' },
        ],
      },
      {
        category: 'fix',
        title: 'Universal tomestone integration',
        description: 'Fixed TypeScript errors for universal tomestone tracking',
        image: '/images/release-notes/universal-tomestone.gif',
        pr: 8,
        prTitle: 'Fix three major issues: auth persistence, universal tomestone, weapon priority',
        commits: [{ hash: '7a43c87', message: 'Fix TypeScript errors for Universal Tomestone integration' }],
      },
      {
        category: 'fix',
        title: 'Auth persistence improvements',
        description: 'Better handling of login state across sessions',
        details:
          'Fixed issues where users would be logged out unexpectedly. Improved token refresh handling and session persistence.',
        pr: 8,
        prTitle: 'Fix three major issues: auth persistence, universal tomestone, weapon priority',
        commits: [{ hash: '6054c9f', message: 'Fix auth persistence and session handling' }],
      },
    ],
  },
  {
    version: '0.9.0',
    date: '2026-01-05T01:30:50Z',
    title: 'Design System v2 & Accessibility',
    highlights: ['WCAG compliance', 'Improved components'],
    items: [
      {
        category: 'feature',
        title: 'Design System v2',
        description: 'Major component library update with improved accessibility',
        details:
          'Comprehensive update to the design system including new tokens, icons, forms, menus, navigation, and scroll-lock fixes. Improved contrast ratios and keyboard navigation.',
        link: { href: '/docs/design-system', label: 'View Design System' },
        commits: [
          { hash: 'd5f8f8d', message: 'Design System v2 + UX Improvements' },
          { hash: 'd08c5e1', message: 'Design System v2.2.0: Menus, navigation, and scroll-lock fixes' },
          { hash: '293681d', message: 'Design System v2.1.0: Tokens, icons, forms, and accessibility fixes' },
        ],
      },
      {
        category: 'improvement',
        title: 'WCAG accessibility updates',
        description: 'Improved color contrast, keyboard navigation, and screen reader support',
        details:
          'Updated Radix Select components, improved tooltip layouts, fixed scroll-lock issues for better accessibility compliance.',
        commits: [
          { hash: '587b095', message: 'Design System WCAG updates: Radix Select, tooltips layout, scroll-lock fixes' },
          { hash: 'aec35db', message: 'Fix Radix Select scroll-lock breaking sticky nav' },
        ],
      },
      {
        category: 'improvement',
        title: 'Sidebar navigation',
        description: 'Added collapsible navigation panel to documentation pages',
        details:
          'Documentation pages now have a sticky sidebar with grouped navigation. All sections are collapsible and support scroll tracking.',
        commits: [
          { hash: '82be733', message: 'Add sidebar navigation to DesignSystem page' },
          { hash: '17a305e', message: 'Grouped navigation and Nav Panel section' },
        ],
      },
      {
        category: 'fix',
        title: 'Scroll tracking improvements',
        description: 'Fixed navigation highlighting to use "most recently scrolled past" algorithm',
        commits: [
          { hash: 'b914b38', message: 'Improve nav scroll tracking with better algorithm' },
          { hash: 'c1c5fe6', message: 'Fix nav click race condition with scroll lock pattern' },
        ],
      },
    ],
  },
  {
    version: '0.8.0',
    date: '2026-01-03T20:08:30Z',
    title: 'UX Enhancements',
    highlights: ['Player card redesign', 'Weekly loot grid'],
    items: [
      {
        category: 'feature',
        title: 'Weekly Loot Grid view',
        description: 'Visual grid showing who got what loot each week',
        details:
          'New grid view displaying loot distribution across the raid group by week. Click on cells to quickly log loot.',
        commits: [{ hash: '542760f', message: 'Add Weekly Loot Grid view' }],
      },
      {
        category: 'feature',
        title: 'Weapon priority job selector',
        description: 'Redesigned modal with selection order badges',
        details:
          'Weapon priority modal redesigned with a single panel layout and popup job selector. Shows numbered badges indicating selection order.',
        commits: [
          { hash: '3978085', message: 'Redesign Weapon Priority modal: single panel with popup job selector' },
          { hash: '16d79c0', message: 'Add selection order badges to weapon priority job selector' },
        ],
      },
      {
        category: 'improvement',
        title: 'Player card header redesign',
        description: 'Progress bar showing BiS completion percentage',
        details:
          'Player cards now show a visual progress bar in the header indicating BiS completion. Average item level displayed alongside.',
        commits: [{ hash: '61670c0', message: 'Redesign player card header with progress bar' }],
      },
      {
        category: 'improvement',
        title: 'Checkbox and loot sync',
        description: 'Checking gear boxes now prompts to log loot entry',
        details:
          'When you check a gear slot as obtained, you\'re prompted to log the corresponding loot entry. Keeps gear tracking and loot history in sync.',
        commits: [{ hash: '5af0dd4', message: 'Checkbox to loot entry sync with confirmation prompts' }],
      },
      {
        category: 'improvement',
        title: 'Confirmation modals',
        description: 'Added confirmation dialogs for destructive actions',
        commits: [{ hash: '12b0351', message: 'UX improvements: confirmation modals, expanded lists, and grid presets' }],
      },
      {
        category: 'fix',
        title: 'iLv calculation accuracy',
        description: 'Fixed item level calculations for tome gear augmentation states',
        commits: [{ hash: '4f3f762', message: 'Fix iLv calculation accuracy and checkbox behavior' }],
      },
    ],
  },
  {
    version: '0.7.0',
    date: '2026-01-02T23:03:29Z',
    title: 'Parity Implementation',
    highlights: ['Gear categories', 'iLv tracking'],
    items: [
      {
        category: 'feature',
        title: 'Gear source categories',
        description: '9 categories for tracking current equipment source',
        details:
          'Track where your current gear came from: Savage, Tome (upgraded), Tome (base), Catchup, Crafted, Relic, Prep, Normal, or Unknown. Helps understand gear progression.',
        pr: 5,
        prTitle: 'Parity Implementation: Gear Categories, iLv Tracking, and Adjustments',
        commits: [{ hash: 'ec257d0', message: 'Parity Implementation: Gear Categories, iLv Tracking, and Adjustments' }],
      },
      {
        category: 'feature',
        title: 'Item level tracking',
        description: 'Average iLv calculated and displayed per player',
        details:
          'Each player card now shows their average item level based on currently equipped gear. Calculated from gear source categories and tier configuration.',
        pr: 5,
        prTitle: 'Parity Implementation: Gear Categories, iLv Tracking, and Adjustments',
        commits: [{ hash: '50d00d1', message: 'Parity Phases 2-4: Frontend types, iLv tracking, adjustments' }],
      },
      {
        category: 'feature',
        title: 'Mid-tier roster adjustments',
        description: 'Loot and page adjustments for players joining mid-tier',
        details:
          'New adjustment fields allow fair priority calculations for players who join after the tier has started. Positive adjustments count extra drops, negative ignore drops.',
        pr: 5,
        prTitle: 'Parity Implementation: Gear Categories, iLv Tracking, and Adjustments',
        commits: [{ hash: 'f332a5c', message: 'Add parity adjustment fields' }],
      },
      {
        category: 'fix',
        title: 'BiS import currentSource inference',
        description: 'Fixed gear source detection when importing BiS sets',
        pr: 5,
        prTitle: 'Parity Implementation: Gear Categories, iLv Tracking, and Adjustments',
        commits: [{ hash: '55196e3', message: 'Fix BiS import currentSource inference' }],
      },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-01-02T02:34:34Z',
    title: 'Loot Tracking Redesign',
    highlights: ['Week selector', 'Unified overview'],
    items: [
      {
        category: 'feature',
        title: 'Week selector',
        description: 'Navigate loot history by raid week',
        details:
          'New week selector lets you browse loot history week by week. See what dropped each week and who received items.',
        commits: [
          { hash: 'b9ae0fb', message: 'Week Selector Enhancement' },
          { hash: '599e280', message: 'Fix week selector in quick log modals' },
        ],
      },
      {
        category: 'feature',
        title: 'Unified week overview',
        description: 'Single view showing all loot activity for a week',
        details:
          'Consolidated view combining loot drops, book earnings, and material usage for each week.',
        pr: 4,
        prTitle: 'Loot Tracking System Redesign (Phases 2-5)',
        commits: [{ hash: '249b005', message: 'Unified Week Overview UI' }],
      },
      {
        category: 'feature',
        title: 'Weapon priority quick-log',
        description: 'Log weapon drops directly from priority panel',
        details:
          'Added Log button to weapon priority entries for quick access to logging weapons without navigating away.',
        commits: [
          { hash: '1ee37f1', message: 'Weapon Priority Quick-Log' },
          { hash: '04c4587', message: 'Add Log button to all weapon priority entries' },
        ],
      },
      {
        category: 'improvement',
        title: 'Summary tab redesign',
        description: 'Cleaner layout with better information hierarchy',
        pr: 4,
        prTitle: 'Loot Tracking System Redesign (Phases 2-5)',
        commits: [{ hash: '9ca9095', message: 'Summary Tab Redesign' }],
      },
      {
        category: 'improvement',
        title: 'Sectioned log layout',
        description: 'Log tab reorganized with Week/All Time toggle',
        pr: 4,
        prTitle: 'Loot Tracking System Redesign (Phases 2-5)',
        commits: [{ hash: 'cd96bcc', message: 'Log tab redesign: sectioned layout with Week/All Time toggle' }],
      },
      {
        category: 'fix',
        title: 'Auto-set week start date',
        description: 'First loot entry automatically sets the tier start date',
        commits: [{ hash: '78f8ee5', message: 'Auto-set week_start_date on first loot entry' }],
      },
    ],
  },
  {
    version: '0.5.0',
    date: '2025-12-28T16:38:52Z',
    title: 'BiS Import System',
    highlights: ['XIVGear integration', 'Item hover cards'],
    items: [
      {
        category: 'feature',
        title: 'BiS import from XIVGear',
        description: 'Import your BiS set directly from XIVGear.app',
        details:
          'Paste a XIVGear URL to automatically import your BiS configuration. Supports all jobs and automatically detects gear sources.',
        commits: [{ hash: '01b1b0b', message: 'BiS import from XIVGear' }],
      },
      {
        category: 'feature',
        title: 'BiS presets',
        description: 'Pre-configured BiS sets for all 21 combat jobs',
        details:
          'Quick-select from curated BiS presets for each job. Filtered by tier and includes GCD-specific options.',
        commits: [
          { hash: '20ec083', message: 'BiS presets with GCD, auto-filter by tier' },
          { hash: '04e33e3', message: 'Add BiS presets for all 21 combat jobs with descriptions' },
        ],
      },
      {
        category: 'feature',
        title: 'Item icons with hover cards',
        description: 'Gear slots show item icons with detailed hover information',
        details:
          'Hover over any gear slot to see the item name, icon, and stats. Icons are fetched from game data and cached.',
        commits: [
          { hash: '404b716', message: 'Item icons with hover cards' },
          { hash: '8e28955', message: 'BiS presets dropdown and in-game gear slot names' },
        ],
      },
      {
        category: 'fix',
        title: 'BiS icon persistence',
        description: 'Fixed item icons not persisting after refresh',
        commits: [{ hash: '41af3b4', message: 'Fix BiS icon persistence and improve DnD/cursor UX' }],
      },
    ],
  },
  {
    version: '0.4.0',
    date: '2025-12-28T04:48:02Z',
    title: 'Design & Branding',
    highlights: ['Teal Glow theme', 'Drag-and-drop'],
    items: [
      {
        category: 'feature',
        title: 'Teal Glow design system',
        description: 'New dark theme with teal accent colors',
        details:
          'Complete visual redesign with a professional dark theme. Teal (#14b8a6) accent color throughout with role-specific colors for tank, healer, and DPS.',
        commits: [{ hash: '4173d34', message: 'Implement Teal Glow design system' }],
      },
      {
        category: 'feature',
        title: 'Drag-and-drop reordering',
        description: 'Rearrange players and groups with drag-and-drop',
        details:
          'Drag players to reorder within a group or swap between groups. Supports insert-between mode and visual drop indicators.',
        commits: [
          { hash: 'ae5e682', message: 'Redesign drag-and-drop with clean architecture' },
          { hash: 'a3f2a99', message: 'Add insert-between mode for drag-and-drop' },
          { hash: 'bc29d64', message: 'Improve drag-and-drop UX with swap indicator' },
        ],
      },
      {
        category: 'feature',
        title: 'Sort presets',
        description: 'Quick sort options: Role, Priority, Custom order',
        details:
          'Sort the raid roster by role (tanks, healers, DPS), by loot priority score, or maintain a custom order with drag-and-drop.',
        commits: [{ hash: '3afa7c6', message: 'Add drag-and-drop reordering, sort presets, group view' }],
      },
      {
        category: 'improvement',
        title: 'Cross-group drag',
        description: 'Drag players between G1 and G2, positions auto-swap',
        details:
          'Dragging a player to the other group automatically swaps their position (T1↔T2, H1↔H2, etc.).',
        commits: [
          { hash: '5b98c72', message: 'Fix cross-group swap to update both cards positions' },
          { hash: '780b085', message: 'Wide layout, header consolidation, cross-group drag' },
        ],
      },
      {
        category: 'improvement',
        title: 'New branding',
        description: 'Updated logo and home page hero',
        commits: [
          { hash: '57ee0df', message: 'Update branding and home page hero' },
          { hash: '0dc3b3a', message: 'UX improvements and new branding' },
        ],
      },
    ],
  },
  {
    version: '0.3.0',
    date: '2025-12-28T08:19:41Z',
    title: 'Teams & Invitations',
    highlights: ['Invitation system', 'Player ownership'],
    items: [
      {
        category: 'feature',
        title: 'Invitation system',
        description: 'Invite links with role, expiration, and max uses',
        details:
          'Generate invite links to add members to your static. Set the role they\'ll receive, expiration time, and maximum number of uses.',
        commits: [{ hash: '4848e3d', message: 'Add invitations system and player-user linking' }],
      },
      {
        category: 'feature',
        title: 'Player ownership',
        description: 'Members can claim and edit their own player card',
        details:
          'Use "Take Ownership" to link your Discord account to a player card. You can then edit your own gear without Lead permissions.',
        commits: [
          { hash: 'fd8552b', message: 'Add linked players section to Members panel' },
          { hash: 'bc6d024', message: 'Fix Take Ownership and update ownership icons' },
        ],
      },
      {
        category: 'feature',
        title: 'Tier snapshots',
        description: 'Separate rosters for each raid tier',
        details:
          'Keep your roster across raid tiers. Roll over from one tier to the next without losing your setup. Switch between tiers to view historical progress.',
        commits: [{ hash: 'b73f8a3', message: 'Add tier snapshots and roster system' }],
      },
      {
        category: 'feature',
        title: 'AAC Heavyweight tier',
        description: 'Added M5S-M8S tier configuration',
        commits: [{ hash: '2f2a924', message: 'Add AAC Heavyweight tier, reduce layout padding' }],
      },
      {
        category: 'improvement',
        title: 'Member role management',
        description: 'Owners and leads can change member roles',
        commits: [{ hash: 'ae2db72', message: 'Fix member role update endpoint to accept JSON body' }],
      },
    ],
  },
  {
    version: '0.2.0',
    date: '2025-12-27T18:33:42Z',
    title: 'Authentication & Groups',
    highlights: ['Discord login', 'Static groups'],
    items: [
      {
        category: 'feature',
        title: 'Discord OAuth authentication',
        description: 'Login with your Discord account',
        details:
          'Secure authentication using Discord OAuth. Your Discord username and avatar are used throughout the app.',
        commits: [{ hash: 'bac1bf0', message: 'Add Discord OAuth authentication foundation' }],
      },
      {
        category: 'feature',
        title: 'Static groups',
        description: 'Create and manage multiple statics',
        details:
          'Create static groups with unique share codes. Invite members, assign roles (Owner, Lead, Member), and manage multiple statics from one account.',
        commits: [
          { hash: '99d1681', message: 'Add static groups and memberships' },
          { hash: '19fef0b', message: 'Add frontend auth components' },
        ],
      },
      {
        category: 'feature',
        title: 'Share codes',
        description: 'Easy-to-share 8-character codes for each static',
        details:
          'Each static gets a unique share code. Share it with others to give them view access, or use invite links for member access.',
      },
      {
        category: 'feature',
        title: 'Role-based permissions',
        description: 'Owner, Lead, Member, and Viewer access levels',
        details:
          'Owners have full control. Leads can manage tiers and players. Members can edit their claimed players. Viewers have read-only access.',
      },
      {
        category: 'fix',
        title: 'JWT secret persistence',
        description: 'Fixed authentication tokens across deployments',
        commits: [{ hash: '394d713', message: 'Fix JWT secret persistence across deployments' }],
      },
    ],
  },
  {
    version: '0.1.0',
    date: '2025-12-23T00:31:38Z',
    title: 'Initial Release',
    highlights: ['Core features', 'Loot priority'],
    items: [
      {
        category: 'feature',
        title: 'Gear tracking',
        description: 'Track BiS progress for your entire static',
        details:
          'Mark gear slots as obtained and augmented. See completion percentage at a glance. Track both raid drops and tome gear.',
      },
      {
        category: 'feature',
        title: 'Loot priority system',
        description: 'Smart loot suggestions based on need and fairness',
        details:
          'Priority scores consider who needs the item, role priority for the slot, and past loot distribution. Helps make fair loot decisions.',
      },
      {
        category: 'feature',
        title: 'Weapon priority tracking',
        description: 'Track weapon needs across multiple jobs per player',
        details:
          'Players can set priority for weapons across their jobs. The system tracks who has received weapon drops and suggests fair distribution.',
      },
      {
        category: 'feature',
        title: 'Book/page tracking',
        description: 'Track book drops and spending for tome upgrades',
        details:
          'Log book drops from each floor. Track spending on tome upgrade materials. See who has books to spend and who needs more.',
      },
      {
        category: 'feature',
        title: 'FastAPI backend',
        description: 'RESTful API with SQLite/PostgreSQL support',
        commits: [{ hash: 'fc9d8c2', message: 'Add FastAPI backend with data persistence' }],
      },
      {
        category: 'feature',
        title: 'React frontend',
        description: 'Modern React app with TypeScript and Tailwind CSS',
        commits: [{ hash: '3e00a27', message: 'Add frontend with Phase 1 core features' }],
      },
    ],
  },
];

/**
 * Get the latest (most recent) *public* release.
 * Skips `internal` (dev-only) entries so the banner and any "latest release"
 * UI never surface a Discord-only note.
 */
export function getLatestRelease(releases: Release[] = RELEASES): Release | undefined {
  return releases.find((r) => !r.internal);
}

/**
 * Check if the current version is newer than the last-seen version
 */
export function isNewerVersion(current: string, lastSeen: string | null): boolean {
  if (!lastSeen) return true;
  return current !== lastSeen;
}
