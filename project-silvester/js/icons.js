const SVG_ATTRIBUTES =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

const ICONS = {
  locked: `<svg ${SVG_ATTRIBUTES}><rect x="5" y="10" width="14" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg>`,
  ready: `<svg ${SVG_ATTRIBUTES}><path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2.5-5.5.5 2 1.5 3 3 3.5C12.5 8 12 5.5 12 3Z"></path><path d="M10.5 16.5c0-1.3.7-2.2 1.5-3 .8.8 1.5 1.7 1.5 3a1.5 1.5 0 0 1-3 0Z"></path></svg>`,
  solved: `<svg ${SVG_ATTRIBUTES}><path d="m5 12 4 4L19 6"></path></svg>`,
  star: `<svg ${SVG_ATTRIBUTES}><path d="m12 3 2.6 5.5 6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.4 9.4l6-.9L12 3Z"></path></svg>`,
};

export function getStateIcon(state) {
  return ICONS[state] ?? ICONS.locked;
}

export function getStarIcon() {
  return ICONS.star;
}
