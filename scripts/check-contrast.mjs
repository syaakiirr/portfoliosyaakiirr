import assert from 'node:assert/strict';

function luminance(hex) {
  const rgb = hex.replace('#', '').match(/../g).map(v => parseInt(v, 16) / 255);
  const [r, g, b] = rgb.map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
}

const checks = [
  ['Body on paper', '#090a0b', '#f7fafb'],
  ['Muted body on paper', '#4d5860', '#f7fafb'],
  ['Inactive language', '#666d72', '#f7fafb'],
  ['Eyebrow on paper', '#596167', '#f7fafb'],
  ['Hover link on paper', '#007781', '#f7fafb'],
  ['Dark panel body', '#f7fafb', '#0e0f14'],
  ['Muted body on ink', '#b6c1c8', '#090a0b'],
  ['Project label', '#a5b2bb', '#090a0b'],
  ['Project image caption', '#b6c1c8', '#15191c'],
  ['Footer metadata', '#aab6be', '#090a0b'],
  ['Primary action', '#090a0b', '#02d2e3'],
  ['Accent on ink', '#02d2e3', '#090a0b'],
  ['Photo caption', '#424b51', '#f7fafb'],
];
for (const [label, foreground, background] of checks) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  const ratio = (values[0] + .05) / (values[1] + .05);
  assert.ok(ratio >= 4.5, `${label}: ${ratio.toFixed(2)} is below 4.5:1`);
  console.log(`PASS ${label}: ${ratio.toFixed(2)}:1`);
}
