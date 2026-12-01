// Adds "Open Website" and "Open Members Site" buttons next to the
// "Hello {name}" greeting on the admin homepage. Strapi has no injection
// zone there, so we watch the DOM and insert the buttons once the header
// has rendered.

// Override these in .env (then rebuild) to change where the buttons point.
export const FRONTEND_URL =
  process.env.STRAPI_ADMIN_FRONTEND_URL || 'http://localhost:5173';
export const MEMBERS_URL =
  process.env.STRAPI_ADMIN_MEMBERS_URL || 'https://members.samyuktadwps.org';

const BUTTONS = [
  { label: 'Open Website', href: FRONTEND_URL, variant: 'filled' },
  { label: 'Open Members Site', href: MEMBERS_URL, variant: 'light' },
];

// Theme colors (same as `theme` in app.js)
const PURPLE = '#8035bd'; // primary600
const PURPLE_DARK = '#66299a'; // primary700
const PURPLE_LIGHT = '#f3e8ff'; // primary100
const PURPLE_LIGHT_HOVER = '#e4d0fb'; // primary200
const WRAPPER_ATTR = 'data-open-frontend';

const isHomePage = () => /\/admin\/?$/.test(window.location.pathname);

const EXTERNAL_ICON = `
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>`;

const createButton = ({ label, href, variant }) => {
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.title = href;
  a.innerHTML = `<span>${label}</span>${EXTERNAL_ICON}`;

  const light = variant === 'light';
  const rest = light
    ? { background: PURPLE_LIGHT, borderColor: PURPLE, color: PURPLE_DARK }
    : { background: PURPLE, borderColor: PURPLE, color: '#ffffff' };
  const hover = light
    ? { background: PURPLE_LIGHT_HOVER, borderColor: PURPLE_DARK, color: PURPLE_DARK }
    : { background: PURPLE_DARK, borderColor: PURPLE_DARK, color: '#ffffff' };

  Object.assign(a.style, {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '7px 15px',
    border: '1px solid',
    borderRadius: '4px',
    fontSize: '1.2rem',
    fontWeight: '600',
    lineHeight: '1.6rem',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    ...rest,
  });
  a.addEventListener('mouseenter', () => Object.assign(a.style, hover));
  a.addEventListener('mouseleave', () => Object.assign(a.style, rest));
  return a;
};

const injectButtons = () => {
  if (!isHomePage()) return;
  const heading = document.querySelector('main h1');
  if (!heading || !heading.parentElement) return;
  if (heading.parentElement.querySelector(`[${WRAPPER_ATTR}]`)) return;

  const wrapper = document.createElement('div');
  wrapper.setAttribute(WRAPPER_ATTR, 'true');
  Object.assign(wrapper.style, {
    display: 'inline-flex',
    gap: '8px',
    marginLeft: '16px',
    flexShrink: '0',
  });
  BUTTONS.forEach((btn) => wrapper.appendChild(createButton(btn)));
  heading.insertAdjacentElement('afterend', wrapper);
};

export const setupOpenFrontendButton = () => {
  const observer = new MutationObserver(injectButtons);
  observer.observe(document.body, { childList: true, subtree: true });
  injectButtons();
};
