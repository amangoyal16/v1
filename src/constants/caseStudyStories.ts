// Data for the visual, chapter-based case study template
// (src/components/case-study). All copy and asset paths live here so new
// case studies only need a new entry.

import { emailLink } from '@/constants/info';

export type PanelTone = 'stone' | 'forest' | 'mint';

export type StoryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ThemedImage = {
  light: StoryImage;
  dark: StoryImage;
};

export type ThemeToken = {
  /** CSS variable name without the leading dashes, e.g. "bg-page". */
  name: string;
  light: string;
  dark: string;
};

/**
 * Which part of a large sheet to show in a 4:3 tile, as fractions of the
 * sheet: `x` is the left edge, `y` the vertical centre, `w` the width.
 */
export type SheetCrop = { x: number; y: number; w: number };

export type ComponentTile = {
  name: string;
  light: StoryImage;
  lightCrop: SheetCrop;
  dark?: StoryImage;
  darkCrop?: SheetCrop;
};

export type FlowStep = {
  label: string;
  image: StoryImage;
};

export type StoryStat = {
  value: number;
  caption: string;
  /** Set to true once the number has been checked with the client. */
  confirmed: boolean;
};

/**
 * A highlighted region on a screenshot. All values are percentages of the
 * image box so the marker stays aligned at every width.
 */
export type WayfindingMarker = {
  label: string;
  /** Accessible description read when the marker is focused. */
  description: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Which side of the ring the label sits on. */
  labelSide: 'right' | 'below';
};

/**
 * One column group in the stacked cells demo. In the "separate" state the
 * primary and secondary values are two columns; in the "stacked" state they
 * share one two-line cell.
 */
export type StackedColumn = {
  key: string;
  primary: string;
  secondary?: string;
  /** Column widths (px) in the separate state, wide enough to overflow. */
  primaryWidth: number;
  secondaryWidth?: number;
  /** Share of the row in the stacked state. */
  grow: number;
};

export type StackedRow = {
  id: string;
  cells: Record<string, { primary: string; secondary?: string }>;
  status: { label: string; tone: 'success' | 'warning' | 'danger' };
};

export type StoryVisual =
  | { type: 'screenWall'; tone: PanelTone; caption: string; rows: StoryImage[][] }
  | {
      type: 'tokenPlayground';
      tone: PanelTone;
      caption: string;
      tokens: ThemeToken[];
    }
  | {
      type: 'beforeAfter';
      tone: PanelTone;
      caption: string;
      before: StoryImage;
      after: StoryImage;
      beforeLabel: string;
      afterLabel: string;
    }
  | {
      type: 'componentWall';
      tone: PanelTone;
      caption: string;
      /** Optional second mono line under the caption. */
      note?: string;
      tiles: ComponentTile[];
    }
  | {
      type: 'wayfinding';
      tone: PanelTone;
      caption: string;
      image: StoryImage;
      markers: WayfindingMarker[];
    }
  | {
      type: 'stackedCells';
      tone: PanelTone;
      caption: string;
      /** Same token set as the playground; the light values are used. */
      tokens: ThemeToken[];
      beforeLabel: string;
      afterLabel: string;
      columns: StackedColumn[];
      rows: StackedRow[];
    }
  | {
      type: 'screen';
      tone: PanelTone;
      caption: string;
      image: StoryImage;
      /** Adds the 2x "Inspect" magnifier on fine pointers. */
      lens?: boolean;
    }
  | { type: 'flowStepper'; tone: PanelTone; caption: string; steps: FlowStep[] }
  | { type: 'phoneGroup'; tone: PanelTone; caption: string; phones: StoryImage[] }
  | { type: 'stats'; stats: StoryStat[] };

export type StoryChapter = {
  id: string;
  title: string;
  body: string;
  visuals: StoryVisual[];
};

export type CaseStudyStory = {
  slug: string;
  name: string;
  /** Used instead of `name` when `showClientName` is false. */
  anonymousName: string;
  showClientName: boolean;
  claim: string;
  meta: { label: string; value: string }[];
  hero: {
    tone: PanelTone;
    caption: string;
    image: ThemedImage;
  };
  chapters: StoryChapter[];
  next: { href: string; name: string };
  contact: { lead: string; linkText: string; href: string };
};

const dir = '/projects/midchains';

function img(
  file: string,
  width: number,
  height: number,
  alt: string
): StoryImage {
  return { src: `${dir}/${file}.webp`, width, height, alt };
}

// Admin screens are 2880 wide (2x) with the footer strip cropped off.
const ADMIN_W = 2880;
const ADMIN_H = 1936;

const screens = {
  portfolioLight: img(
    'otc-portfolio-light',
    ADMIN_W,
    2138,
    'Admin OTC portfolio in light theme: four KPI tiles, a bar chart of top balances, a holdings donut and a balances table.'
  ),
  portfolioDark: img(
    'otc-portfolio-dark',
    ADMIN_W,
    2138,
    'The same OTC portfolio screen in the dark theme.'
  ),
  kycListLight: img('kyc-list-light', ADMIN_W, ADMIN_H, 'Onboarding list of individual KYC applications, light theme.'),
  kycListDark: img('kyc-list-dark', ADMIN_W, ADMIN_H, 'Onboarding list of individual KYC applications, dark theme.'),
  amlReviewLight: img(
    'aml-check-review-light',
    ADMIN_W,
    1990,
    'Application review with document approvals and an AML screening history table.'
  ),
  amlReviewDark: img('aml-check-review-dark', ADMIN_W, 1990, 'Application review with AML screening history, dark theme.'),
  bulk1Light: img(
    'aml-bulk-1-selected-light',
    ADMIN_W,
    ADMIN_H,
    'Screening list with three clients selected and the Run AML check action enabled.'
  ),
  bulk2Light: img(
    'aml-bulk-2-confirm-light',
    ADMIN_W,
    ADMIN_H,
    'Confirmation modal listing the three selected clients and their current AML status.'
  ),
  bulk3Light: img(
    'aml-bulk-3-in-progress-light',
    ADMIN_W,
    ADMIN_H,
    'Screening list with a progress banner while the bulk AML run is in progress.'
  ),
  bulk1Dark: img('aml-bulk-1-selected-dark', ADMIN_W, ADMIN_H, 'Screening list with rows selected, dark theme.'),
  rfqLight: img(
    'otc-rfq-details-light',
    ADMIN_W,
    2120,
    'OTC RFQ screen: history filters and a dense RFQ details table with token pairs, sides, amounts and statuses.'
  ),
  rfqDark: img('otc-rfq-details-dark', ADMIN_W, 2120, 'OTC RFQ details table, dark theme.'),
  positionsLight: img(
    'otc-positions-light',
    ADMIN_W,
    2056,
    'OTC positions table with a filters panel and token icons.'
  ),
  highRiskLight: img('high-risk-clients-light', ADMIN_W, ADMIN_H, 'Compliance list of high risk clients, light theme.'),
  highRiskDark: img('high-risk-clients-dark', ADMIN_W, ADMIN_H, 'Compliance list of high risk clients, dark theme.'),
  drawerLight: img(
    'trader-review-drawer-light',
    ADMIN_W,
    2048,
    'Trader approvals queue with a review drawer open: client, new trader, documents, a two step approval trail and Reject or Approve.'
  ),
  walletLight: img('wallet-screening-light', ADMIN_W, ADMIN_H, 'Wallet screening list with risk score chips, light theme.'),
  walletDark: img('wallet-screening-dark', 1440, 968, 'Wallet screening list with risk score chips, dark theme.'),
  timelineLight: img(
    'approval-timeline-light',
    ADMIN_W,
    ADMIN_H,
    'Wallet screening with an approval timeline modal open.'
  ),
  settingsLight: img('settings-light', ADMIN_W, ADMIN_H, 'Admin settings: account information, timezone and version history.'),
  clientLight: img(
    'client-sign-in-light',
    1440,
    1024,
    'Client portal sign in with email and password, a second sign in option and a market ticker.'
  ),
  clientDark: img('client-sign-in-dark', 1440, 1024, 'Client portal sign in, dark theme.'),
  mobileModulesLight: img(
    'mobile-modules-light',
    804,
    1748,
    'Mobile admin app, Modules hub with the Requests module open, light theme.'
  ),
  mobileModulesDark: img('mobile-modules-dark', 804, 1748, 'Mobile Modules hub, dark theme.'),
  mobileSettingsLight: img('mobile-settings-light', 804, 1748, 'Mobile settings screen, light theme.'),
  mobileSettingsDark: img('mobile-settings-dark', 804, 1748, 'Mobile settings screen, dark theme.'),
  screeningCurrent: img(
    'screening-kyc-current',
    ADMIN_W,
    ADMIN_H,
    'Current Screening KYC table: one value per column, wider than the page, with a horizontal scroll bar.'
  ),
  screeningProposed: img(
    'screening-kyc-proposed',
    ADMIN_W,
    ADMIN_H,
    'Proposed Screening KYC table: name and ID, residency and nationality, and created and updated dates merged into shared columns, no horizontal scroll.'
  ),
};

function component(
  name: string,
  light: [number, number],
  lightCrop: SheetCrop,
  dark: [number, number] | null,
  darkCrop?: SheetCrop
): ComponentTile {
  const slug = name.toLowerCase();
  return {
    name,
    lightCrop,
    darkCrop,
    light: img(
      `component-${slug}-light`,
      light[0],
      light[1],
      `${name} component sheet, light theme, showing its variants and states.`
    ),
    dark: dark
      ? img(`component-${slug}-dark`, dark[0], dark[1], `${name} component, dark theme preview.`)
      : undefined,
  };
}

// Values read from Foundations / Colors and confirmed by sampling the swatches.
const midchainsTokens: ThemeToken[] = [
  { name: 'bg-page', light: '#F1EFEE', dark: '#101B14' },
  { name: 'bg-card', light: '#FFFFFF', dark: '#1B2920' },
  { name: 'border-default', light: '#E6E2E2', dark: '#385041' },
  { name: 'text-heading', light: '#162E1A', dark: '#FFFFFF' },
  { name: 'text-primary', light: '#1E1E1E', dark: '#FFFFFF' },
  { name: 'text-secondary', light: '#706E6E', dark: '#C5E1C9' },
  { name: 'brand-primary', light: '#54AF61', dark: '#54AF61' },
  { name: 'action-solid', light: '#2F7A3B', dark: '#6BBF77' },
  { name: 'action-on-solid', light: '#FFFFFF', dark: '#1E1E1E' },
  { name: 'status-success-fg', light: '#2F7A3B', dark: '#A5D6AC' },
  { name: 'status-success-bg', light: '#EAF5EC', dark: '#2C4233' },
  { name: 'status-danger-fg', light: '#D92D20', dark: '#F97066' },
  { name: 'status-danger-bg', light: '#FEF3F2', dark: '#3A2422' },
  { name: 'status-warning-fg', light: '#DC6803', dark: '#F0C780' },
  { name: 'status-warning-bg', light: '#FFFAEB', dark: '#3A3020' },
];

export const midchainsStory: CaseStudyStory = {
  slug: 'midchains',
  name: 'MidChains',
  anonymousName: 'Regulated OTC trading platform',
  showClientName: true,
  claim:
    'Sole designer on a regulated trading platform. Admin and client portals, web and mobile, on one design system.',
  meta: [
    { label: 'Role', value: 'Sole product designer' },
    { label: 'Scope', value: 'Admin and client portals, web and mobile, design system' },
    { label: 'Industry', value: 'Regulated digital assets, OTC trading' },
    { label: 'Timeline', value: 'Aug 2025 to present' },
  ],
  hero: {
    tone: 'forest',
    caption: 'OTC / Portfolio',
    image: { light: screens.portfolioLight, dark: screens.portfolioDark },
  },
  chapters: [
    {
      id: 'challenge',
      title: 'Challenge',
      body: 'On a regulated platform nothing stands alone. One button or one flow touches others across the admin portal, the client portal and mobile. As the only designer, with about ten developers building, I could not hold all of that in my head. The product had to become building blocks.',
      visuals: [
        {
          type: 'screenWall',
          tone: 'stone',
          caption: 'Admin, client, mobile',
          rows: [
            [
              screens.kycListLight,
              screens.rfqDark,
              screens.walletLight,
              screens.clientLight,
              screens.highRiskDark,
              screens.timelineLight,
            ],
            [
              screens.mobileModulesDark,
              screens.positionsLight,
              screens.amlReviewDark,
              screens.settingsLight,
              screens.mobileSettingsLight,
              screens.bulk1Dark,
            ],
            [
              screens.highRiskLight,
              screens.clientDark,
              screens.walletDark,
              screens.kycListDark,
              screens.bulk1Light,
            ],
          ],
        },
      ],
    },
    {
      id: 'system',
      title: 'System',
      body: 'I designed it from scratch: tokens, colour, themes and components for web and mobile, in one library. Every component is drawn to be easy to build and carries developer notes, so the Figma reference and the code stay in sync.',
      visuals: [
        {
          type: 'tokenPlayground',
          tone: 'mint',
          caption: 'Semantic tokens',
          tokens: midchainsTokens,
        },
        {
          type: 'componentWall',
          tone: 'stone',
          caption: 'Component library',
          note: 'Each component ships with developer notes.',
          tiles: [
            component('Button', [2428, 2148], { x: 0.04, y: 0.3, w: 0.5 }, [1150, 1022], { x: 0.02, y: 0.27, w: 0.5 }),
            component('Input', [2428, 1868], { x: 0.04, y: 0.32, w: 0.5 }, [1150, 822], { x: 0.02, y: 0.3, w: 0.5 }),
            component('Select', [2428, 2108], { x: 0.04, y: 0.3, w: 0.5 }, null),
            component('Modal', [2428, 2660], { x: 0.04, y: 0.3, w: 0.55 }, [1150, 1218], { x: 0.02, y: 0.25, w: 0.6 }),
            component('Alert', [2428, 1164], { x: 0.03, y: 0.55, w: 0.65 }, [1150, 470], { x: 0.02, y: 0.55, w: 0.65 }),
            component('Badge', [2428, 484], { x: 0.02, y: 0.55, w: 0.36 }, [1150, 130], { x: 0.01, y: 0.55, w: 0.4 }),
            component('Charts', [2706, 3492], { x: 0.02, y: 0.22, w: 0.58 }, null),
            component('Sidebar', [2428, 2332], { x: 0.0, y: 0.3, w: 0.42 }, [1150, 1054], { x: 0.01, y: 0.3, w: 0.45 }),
          ],
        },
      ],
    },
    {
      id: 'decisions',
      title: 'Decisions',
      body: 'Two things I pushed for. Navigation: the first version shipped fast and people got lost, so every screen got breadcrumbs and a clear way back. Tables: the timestamp column forced a sideways scroll, so I stacked date over time, then reused that two-line cell for users, networks and tokens.',
      visuals: [
        {
          type: 'wayfinding',
          tone: 'stone',
          caption: 'Wayfinding',
          image: screens.kycListLight,
          // Measured on kyc-list-light.webp (2880 x 1936).
          markers: [
            {
              label: 'Where am I',
              description: 'Breadcrumb: Onboarding, MCU, Individual',
              x: 24.6,
              y: 8.2,
              w: 15.5,
              h: 4.4,
              labelSide: 'right',
            },
            {
              label: 'Where can I go',
              description: 'Sidebar with the active item, Individual, under Onboarding and MCU',
              x: 9.5,
              y: 36.3,
              w: 13.4,
              h: 4.8,
              labelSide: 'right',
            },
          ],
        },
        {
          type: 'stackedCells',
          tone: 'mint',
          caption: 'Date over time. Same cell for users, networks and tokens.',
          tokens: midchainsTokens,
          beforeLabel: 'Separate columns',
          afterLabel: 'Stacked',
          columns: [
            { key: 'client', primary: 'Client', secondary: 'Client ID', primaryWidth: 150, secondaryWidth: 136, grow: 1.35 },
            { key: 'date', primary: 'Date', secondary: 'Time', primaryWidth: 118, secondaryWidth: 96, grow: 1 },
            { key: 'token', primary: 'Token', secondary: 'Network', primaryWidth: 88, secondaryWidth: 112, grow: 0.9 },
            { key: 'status', primary: 'Status', primaryWidth: 128, grow: 1 },
          ],
          rows: [
            {
              id: 'r1',
              cells: {
                client: { primary: 'Olivia Rhye', secondary: 'SCA-IND-2181' },
                date: { primary: '18-11-2026', secondary: '07:07:13' },
                token: { primary: 'BTC', secondary: 'Bitcoin' },
              },
              status: { label: 'Approved', tone: 'success' },
            },
            {
              id: 'r2',
              cells: {
                client: { primary: 'Phoenix Baker', secondary: 'SCA-IND-2189' },
                date: { primary: '16-11-2026', secondary: '11:46:53' },
                token: { primary: 'ETH', secondary: 'Ethereum' },
              },
              status: { label: 'Pending', tone: 'warning' },
            },
            {
              id: 'r3',
              cells: {
                client: { primary: 'Lana Steiner', secondary: 'SCA-IND-2186' },
                date: { primary: '13-11-2026', secondary: '12:16:10' },
                token: { primary: 'USDT', secondary: 'Tron' },
              },
              status: { label: 'Failed', tone: 'danger' },
            },
            {
              id: 'r4',
              cells: {
                client: { primary: 'Demi Wilkinson', secondary: 'SCA-IND-2182' },
                date: { primary: '12-11-2026', secondary: '06:34:35' },
                token: { primary: 'USDT', secondary: 'Ethereum' },
              },
              status: { label: 'Approved', tone: 'success' },
            },
          ],
        },
        {
          type: 'beforeAfter',
          tone: 'stone',
          caption: 'The same change on a real screen.',
          before: screens.screeningCurrent,
          after: screens.screeningProposed,
          beforeLabel: 'Current',
          afterLabel: 'Proposed',
        },
        {
          type: 'screen',
          tone: 'stone',
          caption: 'OTC / RFQ details',
          image: screens.rfqLight,
          lens: true,
        },
        {
          type: 'flowStepper',
          tone: 'mint',
          caption: 'Bulk AML run',
          steps: [
            { label: 'Selected', image: screens.bulk1Light },
            { label: 'Confirm', image: screens.bulk2Light },
            { label: 'In progress', image: screens.bulk3Light },
          ],
        },
        {
          type: 'screen',
          tone: 'stone',
          caption: 'Compliance / Trader review',
          image: screens.drawerLight,
        },
        {
          type: 'screen',
          tone: 'stone',
          caption: 'Onboarding / Application review',
          image: screens.amlReviewLight,
        },
        {
          type: 'phoneGroup',
          tone: 'forest',
          caption: 'Mobile / Modules, settings',
          phones: [
            screens.mobileModulesLight,
            screens.mobileModulesDark,
            screens.mobileSettingsLight,
            screens.mobileSettingsDark,
          ],
        },
        {
          type: 'screen',
          tone: 'mint',
          caption: 'Client portal / Sign in',
          image: screens.clientLight,
        },
      ],
    },
    {
      id: 'outcome',
      title: 'Outcome',
      body: 'The rebrand of all four surfaces, and the Figma library behind them, took about a week. Dense compliance screens now read the same way everywhere, so the team moves between them without getting lost.',
      visuals: [
        {
          type: 'stats',
          stats: [
            { value: 1, caption: 'designer', confirmed: true },
            { value: 10, caption: 'developers building from it, roughly', confirmed: true },
            { value: 4, caption: 'surfaces: admin and client, web and mobile', confirmed: true },
            { value: 1, caption: 'week to rebrand all four', confirmed: true },
          ],
        },
      ],
    },
  ],
  next: { href: '/projects/searcheveryone', name: 'Search Everyone' },
  contact: {
    lead: 'Want the longer version?',
    linkText: 'Email me.',
    href: emailLink,
  },
};

