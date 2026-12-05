import sharedControls from '../../../../../shared/i18n/translations/en/controls'
export interface Recipe {
  id: string
  title: string
  navigationLabel: string
  description: string
  kind: 'news' | 'logos' | 'prices' | 'rows' | 'dynamic' | 'controls' | 'drag' | 'featured-menu'
  docsPath: string
  docsLabel: string
  note: string
  rows: readonly {
    label: string
    duration: number
    direction: import('@samline/ticker').TickerDirection
    featuredPosition?: import('@samline/ticker').TickerFeaturedPosition
    speed?: number
    autoplay?: boolean
    interactiveClones?: boolean
    pauseOnHover?: boolean
    navigation?: boolean
    resumeAfterDrag?: boolean
    inertia?: boolean
    rtl?: boolean
    responsive?: import('@samline/ticker').TickerResponsiveRule[]
    items: readonly {
      label: string
      featured?: boolean
      description?: string
      href?: string
      logo?: string
      value?: string
      change?: string
    }[]
  }[]
}
const news = [
  { label: 'Start with a working ticker', href: 'getting-started/' },
  { label: 'Make motion accessible', href: 'guides/accessibility/' },
  { label: 'Choose your configuration', href: 'reference/configuration/' },
]
export default {
  title: 'Ticker examples — Copy, paste, make it move',
  seoTitle: 'Examples',
  description:
    'Working Ticker recipes with complete HTML/CDN and npm examples. Try announcements, logos, sample prices, opposite rows, dynamic content and controls.',
  keywords: ['ticker examples', 'marquee examples', 'copy and paste HTML', 'vanilla JavaScript'],
  eyebrow: 'Examples',
  heading: 'Ticker',
  headingAccent: 'examples.',
  introduction:
    'Patterns to try, adjust and copy. Start with a live preview, then open the complete HTML / CDN or Package / ESM example below it.',
  instructions:
    'HTML / CDN opens directly as an index.html file with an internet connection; the CDN script exposes window.Ticker. For Package / ESM, install @samline/ticker and use the file in an HTML-entry bundler such as Vite. Both use the same ticker() API; a registry is optional.',
  accessibility:
    'Pause any preview to read at your own pace. Reduced motion and readable static content are built in.',
  possibilities:
    'These examples show a few possibilities. The next ideas are yours: combine the package’s capabilities with your own content, design and interactions to create the experience your project needs.',
  gettingStarted: 'New to Ticker? Start with installation',
  skill: 'Building with an AI agent? Download the Ticker skill',
  code: 'Open code · HTML / CDN or Package / ESM',
  format: 'Example format',
  navigation: 'Choose an example',
  exploreAction: 'Explore the examples',
  installAction: 'Get started',
  formats: [
    { id: 'cdn', label: sharedControls.integration.html },
    { id: 'npm', label: sharedControls.integration.package },
  ] as const,
  file: 'index.html',
  copy: 'Copy complete {format} example: {title}',
  add: 'Add an update',
  removeFirst: 'Remove first',
  removeLast: 'Remove last',
  removeSelected: 'Remove selected',
  removeAtPosition: 'Remove at position',
  positionLabel: 'Choose a position',
  featuredPositionLabel: 'Featured position',
  featuredAxisLabel: 'Motion axis',
  horizontal: 'Horizontal',
  vertical: 'Vertical',
  center: 'Center',
  top: 'Top',
  bottom: 'Bottom',
  selectedCategory: 'Selected category',
  featuredPartner: 'Featured partner',
  itemLabel: 'Choose an item',
  itemEmpty: 'No items left',
  removedStatus: 'Removed {item}. Visual copies refreshed.',
  added: 'New update {count}',
  addedStatus: 'Added update {count}. Visual copies refreshed.',
  speed: 'Loop duration (seconds)',
  direction: 'Direction',
  resumeAfterDrag: 'Resume after drag',
  inertia: 'Inertia',
  enabled: 'On',
  disabled: 'Off',
  left: 'Left',
  right: 'Right',
  up: 'Up',
  down: 'Down',
  noJs: 'Motion needs JavaScript. Scroll to read all the original content.',
  sourceNote:
    'Read or copy HTML, CSS and JavaScript as three files in the same folder. Use Complete file to copy one runnable index.html instead. Copied code uses the initial settings; preview changes are not included.',
  brandAttribution: 'Demo brand marks and attribution',
  attribution: {
    titleAccent: 'attribution',
    description:
      'Sources, licenses and brand guidelines for the illustrative icons used in Ticker demos.',
    introduction:
      'The demo icons come from Simple Icons {version}. They illustrate sample content and do not imply endorsement by any brand.',
    project: 'Simple Icons source collection',
    licenseNote:
      'The Simple Icons project is distributed under CC0 1.0. Individual icons may have separate licenses and brand guidelines; the project license does not grant trademark rights.',
    license: 'Download the bundled CC0 license (Markdown)',
    disclaimer: 'Download the bundled icon disclaimer (Markdown)',
    sources: 'Icon sources',
    sourcesNote:
      'These links are recorded in the bundled Simple Icons metadata. Check the source and brand guidelines before reusing a mark.',
    guidelines: '{brand} brand guidelines',
    back: 'Back to Ticker examples',
  },
  recipes: [
    {
      id: 'announcements',
      navigationLabel: 'Announcements',
      kind: 'news',
      title: 'News and updates',
      description:
        'Hover or focus a link to pause the strip, then follow it. Share releases, notices and useful links in a moving news strip. Visitors can follow the original links without tabbing through repeated copies.',
      docsPath: 'guides/accessibility/',
      docsLabel: 'Read about links and clone accessibility',
      note: 'Hover or focus a link to pause. The pause button works independently of pointer hover.',
      rows: [{ label: 'Ticker resources', duration: 28, direction: 'left', items: news }],
    },
    {
      id: 'brand-logos',
      navigationLabel: 'Brand logos',
      kind: 'logos',
      title: 'Partners and tools',
      description:
        'Give partners, sponsors or tools a place on your page. This example includes the SVGs in its copied code, ready to use with attribution.',
      docsPath: 'reference/styling/',
      docsLabel: 'Explore the styling and DOM contract',
      note: 'Brand marks are illustrative and do not imply endorsement. Keep their attribution when reusing them.',
      rows: [
        {
          label: 'Example technology marks',
          duration: 36,
          direction: 'left',
          items: [
            { label: 'Astro', logo: 'astro.svg' },
            { label: 'Vite', logo: 'vite.svg' },
            { label: 'GitHub', logo: 'github.svg' },
            { label: 'Figma', logo: 'figma.svg' },
          ],
        },
      ],
    },
    {
      id: 'sample-prices',
      navigationLabel: 'Prices & stats',
      kind: 'prices',
      title: 'Prices and metrics',
      description:
        'Display prices, scores or other changing numbers in a compact row. Plus and minus signs make the trend clear alongside color.',
      docsPath: 'reference/configuration/',
      docsLabel: 'Adjust timing and direction',
      note: 'Illustrative data only. These values do not update from a market feed.',
      rows: [
        {
          label: 'Illustrative market data',
          duration: 32,
          direction: 'right',
          items: [
            { label: 'ACME', value: '$128.40', change: '+2.4%' },
            { label: 'ORBIT', value: '$84.12', change: '−0.8%' },
            { label: 'LAYER', value: '$206.55', change: '+1.3%' },
            { label: 'NORTH', value: '$62.70', change: '+0.6%' },
          ],
        },
      ],
    },
    {
      id: 'opposite-rows',
      navigationLabel: 'Opposite rows',
      kind: 'rows',
      title: 'Two rows, two directions',
      description:
        'Press Pause animation under either row to stop only that row. Pair two strips moving in opposite directions, each at its own pace.',
      docsPath: 'guides/lifecycle/',
      docsLabel: 'Understand controller ownership and cleanup',
      note: 'Each row is a separate instance. They share content styling, not runtime state. The standalone example includes a combined pause control.',
      rows: [
        {
          label: 'Creative disciplines',
          duration: 26,
          direction: 'left',
          items: [
            { label: 'Design' },
            { label: 'Development' },
            { label: 'Motion' },
            { label: 'Accessibility' },
          ],
        },
        {
          label: 'Ways of working',
          duration: 38,
          direction: 'right',
          items: [
            { label: 'Build with care' },
            { label: 'Keep it readable' },
            { label: 'Ship something useful' },
          ],
        },
      ],
    },
    {
      id: 'dynamic-content',
      navigationLabel: 'Dynamic content',
      kind: 'dynamic',
      title: 'A feed that grows',
      description:
        'Press Add an update, Remove first or Remove last, or choose an item in Choose an item or a position in Choose a position and remove it. The feed keeps a constant 40 pixels per second; the original content and its visual copies stay in sync.',
      docsPath: 'guides/lifecycle/#update-versus-refresh',
      docsLabel: 'Learn when to update() or refresh()',
      note: 'Each item has a stable data-example-item key. Choose an item to remove it by that key, or choose its current position (1 is the first item; JavaScript indexes start at 0). The application edits originals and calls refresh() to synchronize copies. Pixel speed stays steady.',
      rows: [
        {
          label: 'Live example updates',
          duration: 28,
          speed: 40,
          direction: 'left',
          items: [
            { label: 'Project created' },
            { label: 'Design approved' },
            { label: 'Ready to ship' },
          ],
        },
      ],
    },
    {
      id: 'playback-controls',
      navigationLabel: 'Playback controls',
      kind: 'controls',
      title: 'Speed and direction',
      description:
        'Move Loop duration, then press Left or Right to change direction. A shorter loop moves faster; your content stays in place while the settings change.',
      docsPath: 'reference/api/update/',
      docsLabel: 'See the update() contract',
      note: 'A shorter duration moves faster. Focus inside the preview pauses motion so controls and content stay usable.',
      rows: [
        {
          label: 'Adjustable ticker',
          duration: 24,
          direction: 'left',
          items: [
            { label: 'Your content' },
            { label: 'Your direction' },
            { label: 'Your pace' },
            { label: 'One small library' },
          ],
        },
      ],
    },

    {
      id: 'manual-navigation',
      navigationLabel: 'Manual navigation',
      kind: 'news',
      title: 'Read at your own pace',
      description:
        'Start paused. Press Previous items or Next items, use the position rail or a pointer gesture to explore a repeating sequence. Press Play animation, then drag: playback resumes after release when hover and focus pauses clear. Smooth arrow steps and the rail preserve your current playback choice, including a manual pause.',
      docsPath: 'reference/api/controller/#manual-navigation',
      docsLabel: 'Read the manual navigation contract',
      note: 'Arrow buttons reveal one incoming element over 300 ms, including a partially hidden element, and respect reduced motion. Set itemsPerStep in the copied code to request more; motion stops before the first incoming element leaves the opposite edge. Rapid same-direction clicks add steps; reversing starts from the visible position. With playback enabled, resumeDelay: 1500 holds the destination for 1.5 seconds after movement; each new arrow command replaces the wait. Manual pause stays paused. This option requires 2.5.0. The rail represents one repeated sequence and wraps at its end. Drag horizontally; vertical page scrolling stays available.',
      rows: [
        {
          label: 'Manual news navigation',
          duration: 20,
          direction: 'left',
          autoplay: false,
          navigation: true,
          resumeAfterDrag: true,
          items: news,
        },
      ],
    },
    {
      id: 'vertical-news',
      navigationLabel: 'Vertical news',
      kind: 'news',
      title: 'Vertical news',
      description:
        'Press Up or Down to change direction. A scrolling resource feed with illustrated cards, useful links and descriptions. Each card keeps its own height while the column moves at 28 pixels per second.',
      docsPath: 'reference/configuration/#vertical-and-writing-direction',
      docsLabel: 'Configure vertical movement',
      note: 'Illustrative technology marks, not product announcements or endorsements. Choose Up or Down to change movement. Hover or focus a link to read. Previous and Next smoothly reveal one incoming card at a time; use the rail or drag to browse freely.',
      rows: [
        {
          label: 'Vertical ticker resources',
          duration: 20,
          speed: 28,
          direction: 'up',
          navigation: true,
          items: [
            {
              label: 'Astro: start with your own markup',
              description:
                'Initialize a ticker after the page mounts and keep its original links available.',
              logo: 'astro.svg',
              href: 'getting-started/',
            },
            {
              label: 'Vite: choose a steady reading pace',
              description:
                'Use pixel speed and viewport rules to keep a feed readable as its layout changes.',
              logo: 'vite.svg',
              href: 'reference/configuration/',
            },
            {
              label: 'GitHub: keep live content in sync',
              description:
                'Add items to the original source, refresh its copies and release the controller on cleanup.',
              logo: 'github.svg',
              href: 'guides/lifecycle/',
            },
            {
              label: 'Figma: make motion accessible',
              description:
                'Give keyboard users time to read with focus pause and respect reduced motion preferences.',
              logo: 'figma.svg',
              href: 'guides/accessibility/',
            },
          ],
        },
      ],
    },
    {
      id: 'constant-speed',
      navigationLabel: 'Constant speed',
      kind: 'rows',
      title: 'Duration and constant speed',
      description:
        'Compare a fixed 20-second cycle with a longer sequence moving at 40 pixels per second. Speed takes precedence over duration and survives content resizing.',
      docsPath: 'reference/configuration/#speed',
      docsLabel: 'Compare speed and duration',
      note: 'The first row uses duration. The second uses speed, so its duration follows the measured sequence length.',
      rows: [
        { label: 'Fixed duration', duration: 20, direction: 'left', items: news },
        {
          label: 'Constant pixel speed',
          duration: 20,
          speed: 40,
          direction: 'left',
          items: [...news, ...news],
        },
      ],
    },
    {
      id: 'rtl-content',
      navigationLabel: 'RTL content',
      kind: 'news',
      title: 'RTL content and logical movement',
      description:
        'Arabic and Hebrew text retain their writing order alongside numbers and Latin text. Automatic direction follows the inherited writing direction.',
      docsPath: 'reference/configuration/#vertical-and-writing-direction',
      docsLabel: 'Read the writing direction contract',
      note: 'Playback starts automatically. The preview has an explicit RTL region inside this LTR page. Previous and Next follow reading order; left and right remain physical animation directions.',
      rows: [
        {
          label: 'RTL mixed content',
          duration: 20,
          direction: 'auto',
          rtl: true,
          navigation: true,
          autoplay: true,
          items: [
            { label: 'العربية 123 ABC' },
            { label: 'עברית 456 XYZ' },
            { label: 'Release 2.1 — 789' },
          ],
        },
      ],
    },
    {
      id: 'responsive-options',
      navigationLabel: 'Responsive options',
      kind: 'news',
      title: 'Responsive motion',
      description:
        'Resize the viewport: the same content uses 45 pixels per second on desktop and 24 on narrow screens. Focus and explicit pause remain independent.',
      docsPath: 'reference/configuration/#responsive',
      docsLabel: 'Configure viewport rules',
      note: 'Below 48rem the viewport rule overrides speed. Leaving the rule restores the current base speed. Reduced motion still prevents autoplay.',
      rows: [
        {
          label: 'Responsive news',
          duration: 20,
          direction: 'left',
          speed: 45,
          responsive: [{ query: '(width < 48rem)', options: { speed: 24 } }],
          items: news,
        },
      ],
    },
    {
      id: 'drag-playback',
      navigationLabel: 'Drag and resume',
      kind: 'drag',
      title: 'Drag and choose what happens next',
      description:
        'Requires 2.6.0 or later. Drag the moving strip and flick it: it keeps gliding after release, then stops. Press Inertia to compare with a plain drag, and press Resume after drag to continue playback once the glide ends, or press it again to leave the strip paused.',
      docsPath: 'reference/api/controller/#manual-navigation',
      docsLabel: 'Read about drag playback',
      note: 'With the option on, release and move the pointer away to clear hover pause. With it off, press Play before trying another drag. Changing the option does not start playback or clear a manual pause.',
      rows: [
        {
          label: 'Drag playback demo',
          duration: 20,
          speed: 40,
          direction: 'left',
          navigation: true,
          resumeAfterDrag: true,
          inertia: true,
          items: [
            { label: 'Grab the strip' },
            { label: 'Drag to explore' },
            { label: 'Release to compare' },
            { label: 'Switch resume on or off' },
          ],
        },
      ],
    },
    {
      id: 'featured-menu',
      navigationLabel: 'Featured menu',
      kind: 'featured-menu',
      title: 'Keep the selected item visible',
      description:
        'Press a category button to select it; the selection stays visible while the other categories move behind it. Press Left, Center or Right to move it, press Horizontal or Vertical to switch axes, or drag the moving items.',
      docsPath: 'reference/configuration/#featured-items',
      docsLabel: 'Read the featured item contract',
      note: 'Requires version 2.4.0 or later. Every visible category button selects its original, including repeated copies. The selected category is fixed and never cloned. Drag the moving items; playback resumes after release. Hover does not pause this example; keyboard focus pauses it with a visible explanation. The fixed selection remains clickable. Category buttons update the content below without navigating away.',
      rows: [
        {
          label: 'Choose a category',
          interactiveClones: true,
          duration: 25,
          direction: 'left',
          featuredPosition: 'start',
          navigation: true,
          pauseOnHover: false,
          resumeAfterDrag: true,
          speed: 35,
          items: [
            {
              label: 'Overview',
              featured: true,
              description: 'Explore the collection and find the right starting point.',
            },
            {
              label: 'Components',
              description: 'Browse reusable building blocks for your next interface.',
            },
            {
              label: 'Integrations',
              description: 'Connect the tools and frameworks your project already uses.',
            },
            {
              label: 'Examples',
              description: 'Try complete recipes and adapt them to your own content.',
            },
            {
              label: 'Resources',
              description: 'Find reference material and practical implementation guides.',
            },
          ],
        },
      ],
    },
    {
      id: 'featured-logo',
      navigationLabel: 'Featured logo',
      kind: 'logos',
      title: 'A principal brand at the center',
      description:
        'Press Left, Center or Right to move the featured card, press Horizontal or Vertical to switch layout, or drag the surrounding logos. The other logos move behind the principal partner.',
      docsPath: 'reference/configuration/#featured-items',
      docsLabel: 'Configure a fixed original item',
      note: 'Requires version 2.4.0 or later. The principal card stays fixed while you drag the moving logos. Playback resumes after release. Hover does not pause this example; keyboard focus still pauses it with a visible explanation. Only the first marked original is featured. Brand marks are illustrative and do not imply endorsement.',
      rows: [
        {
          label: 'Featured technology mark',
          duration: 36,
          direction: 'left',
          featuredPosition: 'center',
          navigation: true,
          pauseOnHover: false,
          resumeAfterDrag: true,
          items: [
            { label: 'Astro', logo: 'astro.svg' },
            { label: 'Vite', logo: 'vite.svg', featured: true },
            { label: 'GitHub', logo: 'github.svg' },
            { label: 'Figma', logo: 'figma.svg' },
          ],
        },
      ],
    },
  ] satisfies Recipe[],
}
