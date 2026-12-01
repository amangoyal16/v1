// Builds the published MidChains case study images from the raw exports.
// Usage: node scripts/prepare-midchains-assets.mjs
// Input:  public/projects/midchains/raw/*.png (git-ignored, never published)
// Output: public/projects/midchains/*.webp (quality 88, full pixel width)
//
// Admin screens carry a small internal disclaimer line in a footer strip at the
// very bottom. We crop that strip off. Screens where a full-height drawer runs
// to the bottom edge cannot be cropped without cutting the drawer's action
// bar, so for those we paint the disclaimer row with the surrounding colour.

import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = path.join(root, 'public/projects/midchains/raw');
const outDir = path.join(root, 'public/projects/midchains');

// Footer strip height at 1x (1440 wide). Scaled for 2x exports.
const FOOTER_STRIP_1X = 56;

/**
 * mode:
 *   'admin'  crop the footer strip
 *   'drawer' keep full height, paint over the disclaimer left of the drawer
 *   'plain'  no change (client portal, mobile, components)
 */
const assets = [
  // Hero
  ['admin-otc-portfolio-light.png', 'otc-portfolio-light', 'admin'],
  ['admin-otc-portfolio-dark.png', 'otc-portfolio-dark', 'admin'],

  // Wall of screens + solution
  ['admin-onboarding-mcu-kyc-list-light.png', 'kyc-list-light', 'admin'],
  ['admin-onboarding-mcu-kyc-list-dark.png', 'kyc-list-dark', 'admin'],
  ['admin-aml-check-review-light.png', 'aml-check-review-light', 'admin'],
  ['admin-aml-check-review-dark.png', 'aml-check-review-dark', 'admin'],
  ['admin-aml-bulk-run-1-selected-light.png', 'aml-bulk-1-selected-light', 'admin'],
  ['admin-aml-bulk-run-2-confirm-light.png', 'aml-bulk-2-confirm-light', 'admin'],
  ['admin-aml-bulk-run-3-in-progress-light.png', 'aml-bulk-3-in-progress-light', 'admin'],
  ['admin-aml-bulk-run-1-selected-dark.png', 'aml-bulk-1-selected-dark', 'admin'],
  ['admin-otc-rfq-details-light.png', 'otc-rfq-details-light', 'admin'],
  ['admin-otc-rfq-details-dark.png', 'otc-rfq-details-dark', 'admin'],
  ['admin-otc-positions-light.png', 'otc-positions-light', 'admin'],
  ['admin-compliance-high-risk-clients-light.png', 'high-risk-clients-light', 'admin'],
  ['admin-compliance-high-risk-clients-dark.png', 'high-risk-clients-dark', 'admin'],
  ['admin-compliance-trader-review-drawer-light.png', 'trader-review-drawer-light', 'drawer'],
  ['admin-compliance-wallet-screening-v2-light.png', 'wallet-screening-light', 'admin'],
  ['admin-compliance-wallet-screening-v2-dark-1x.png', 'wallet-screening-dark', 'admin'],
  ['admin-compliance-approval-timeline-modal-light.png', 'approval-timeline-light', 'admin'],
  ['admin-settings-light.png', 'settings-light', 'admin'],

  // Before / after
  ['comparison-screening-kyc-v1-current-light.png', 'screening-kyc-current', 'admin'],
  ['comparison-screening-kyc-v2-proposed-light.png', 'screening-kyc-proposed', 'admin'],

  // Components
  ['component-button-light.png', 'component-button-light', 'plain'],
  ['component-button-dark-preview-1x.png', 'component-button-dark', 'plain'],
  ['component-input-light.png', 'component-input-light', 'plain'],
  ['component-input-dark-preview-1x.png', 'component-input-dark', 'plain'],
  ['component-select-light.png', 'component-select-light', 'plain'],
  ['component-modal-light.png', 'component-modal-light', 'plain'],
  ['component-modal-dark-preview-1x.png', 'component-modal-dark', 'plain'],
  ['component-alert-light.png', 'component-alert-light', 'plain'],
  ['component-alert-dark-preview-1x.png', 'component-alert-dark', 'plain'],
  ['component-badge-light.png', 'component-badge-light', 'plain'],
  ['component-badge-dark-preview-1x.png', 'component-badge-dark', 'plain'],
  ['component-charts-light.png', 'component-charts-light', 'plain'],
  ['component-sidebar-light.png', 'component-sidebar-light', 'plain'],
  ['component-sidebar-dark-preview-1x.png', 'component-sidebar-dark', 'plain'],

  // Mobile
  ['mobile-modules-hub-requests-light.png', 'mobile-modules-light', 'plain'],
  ['mobile-modules-hub-requests-dark.png', 'mobile-modules-dark', 'plain'],
  ['mobile-settings-light.png', 'mobile-settings-light', 'plain'],
  ['mobile-settings-dark.png', 'mobile-settings-dark', 'plain'],

  // Client portal
  ['client-auth-1-1-light-1x.png', 'client-sign-in-light', 'plain'],
  ['client-auth-1-1-dark-1x.png', 'client-sign-in-dark', 'plain'],
];

async function processOne([file, name, mode]) {
  const input = path.join(rawDir, file);
  const meta = await sharp(input).metadata();
  const { width, height } = meta;
  const scale = width / 1440;
  let pipeline = sharp(input);
  let outHeight = height;

  if (mode === 'admin') {
    const strip = Math.round(FOOTER_STRIP_1X * scale);
    outHeight = height - strip;
    pipeline = pipeline.extract({ left: 0, top: 0, width, height: outHeight });
  }

  if (mode === 'drawer') {
    // The drawer starts at about 1019px (1x). Paint the disclaimer row left of it,
    // using the scrim colour sampled just left of where the text begins.
    const drawerLeft = Math.round(1019.5 * scale);
    const rowTop = height - Math.round(36 * scale);
    const patchLeft = Math.round(400 * scale);
    const { data } = await sharp(input)
      .extract({
        left: Math.round(390 * scale),
        top: height - Math.round(10 * scale),
        width: 1,
        height: 1,
      })
      .raw()
      .toBuffer({ resolveWithObject: true });
    const [r, g, b] = data;
    const patch = await sharp({
      create: {
        width: drawerLeft - patchLeft,
        height: height - rowTop,
        channels: 3,
        background: { r, g, b },
      },
    })
      .png()
      .toBuffer();
    pipeline = pipeline.composite([{ input: patch, left: patchLeft, top: rowTop }]);
  }

  const outPath = path.join(outDir, `${name}.webp`);
  await pipeline.webp({ quality: 88 }).toFile(outPath);
  const stat = await fs.stat(outPath);
  return { name, width, height: outHeight, kb: Math.round(stat.size / 1024) };
}

const results = [];
for (const asset of assets) {
  results.push(await processOne(asset));
}
console.table(results);
