// Adds an "Open Website" button next to the "Hello {name}" greeting
// on the admin homepage. Strapi has no injection zone there, so we
// watch the DOM and insert the button once the header has rendered.

// Set STRAPI_ADMIN_FRONTEND_URL in .env to change where the button points.
export const FRONTEND_URL =
  process.env.STRAPI_ADMIN_FRONTEND_URL || 'http://localhost:5173';

const BUTTON_ATTR = 'data-open-frontend';

const isHomePage = () => /\/admin\/?$/.test(window.location.pathname);

const createButton = () => {
  const a = document.createElement('a');
  a.setAttribute(BUTTON_ATTR, 'true');
  a.href = FRONTEND_URL;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.title = FRONTEND_URL;
  a.innerHTML = `
    <span>Open Website</span>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>`;
  Object.assign(a.style, {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginLeft: '16px',
    padding: '8px 16px',
    borderRadius: '4px',
    background: '#8035bd',
    color: '#ffffff',
    fontSize: '1.2rem',
    fontWeight: '600',
    lineHeight: '1.6rem',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    flexShrink: '0',
  });
  a.addEventListener('mouseenter', () => (a.style.background = '#66299a'));
  a.addEventListener('mouseleave', () => (a.style.background = '#8035bd'));
  return a;
};

const injectButton = () => {
  if (!isHomePage()) return;
  const heading = document.querySelector('main h1');
  if (!heading || !heading.parentElement) return;
  if (heading.parentElement.querySelector(`[${BUTTON_ATTR}]`)) return;
  heading.insertAdjacentElement('afterend', createButton());
};

export const setupOpenFrontendButton = () => {
  const observer = new MutationObserver(injectButton);
  observer.observe(document.body, { childList: true, subtree: true });
  injectButton();
};
