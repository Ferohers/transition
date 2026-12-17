// The full sidebar stays available from Menu when there is room for one work pane.
import { n as React, l as jsx, t as useTranslation } from '../assets/index-ChdtDDPz.js';
import { o as Chip, aA as ProIcon } from '../assets/ui-CyUfM8WT.js';

const compact = matchMedia('(max-width: 1024px), (pointer: coarse) and (max-width: 1366px)');
const portrait = matchMedia('(orientation: portrait)');
const phonePortrait = matchMedia('(any-pointer: coarse) and (max-width: 680px) and (orientation: portrait)');
const subscribeCompact = notify => {
  compact.addEventListener('change', notify);
  return () => compact.removeEventListener('change', notify);
};
const subscribePortrait = notify => {
  portrait.addEventListener('change', notify);
  return () => portrait.removeEventListener('change', notify);
};
const subscribePhonePortrait = notify => {
  phonePortrait.addEventListener('change', notify);
  return () => phonePortrait.removeEventListener('change', notify);
};
export const useCompactOffice = () => React.useSyncExternalStore(subscribeCompact, () => compact.matches);
export const usePortraitOrientation = () => React.useSyncExternalStore(subscribePortrait, () => portrait.matches);
export const usePhonePortraitBlocked = () => React.useSyncExternalStore(subscribePhonePortrait, () => phonePortrait.matches);
export const officeShortcuts = ['home', 'tasks', 'inbox'];

/**
 * @param {{screen: string, menuOpen: boolean, onMenu: () => void,
 *   onSelect: (id: string) => void, openAskCount: number, menuId: string,
 *   menuRef: {current: HTMLButtonElement | null}}} props
 */
export function CompactNavigation({ screen, menuOpen, onMenu, onSelect, openAskCount, menuId, menuRef }) {
  const { t } = useTranslation();
  return jsx.jsxs('nav', { className: 'office-shortcuts', 'aria-label': t('pro.office.main'), children: [
    ...officeShortcuts.map(id => {
      const label = t('pro.nav.' + id);
      const notice = id === 'inbox' && openAskCount > 0;
      return jsx.jsxs('button', {
        type: 'button', 'data-screen': id,
        'aria-current': !menuOpen && screen === id ? 'page' : undefined,
        'aria-label': notice ? label + ' · ' + t('pro.inbox.askmeCount', { count: openAskCount }) : undefined,
        onClick: () => onSelect(id),
        children: [
          jsx.jsx('span', { className: 'shortcut-icon', 'data-notice': notice || undefined, children: jsx.jsx(ProIcon, { name: id, size: 18 }) }),
          label
        ]
      }, id);
    }),
    jsx.jsxs('button', {
      type: 'button', ref: menuRef, 'aria-expanded': menuOpen, 'aria-controls': menuId,
      'data-office-menu-toggle': true, 'data-menu-current': !officeShortcuts.includes(screen) || undefined, onClick: onMenu,
      children: [jsx.jsx(ProIcon, { name: menuOpen ? 'close' : 'menu', size: 18 }), t('pro.chrome.windowMenu')]
    })
  ] });
}

function RotatePhoneIcon({ size = 15 }) {
  return jsx.jsxs('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    children: [
      jsx.jsxs('g', {
        transform: 'rotate(-45 12 12)',
        children: [
          jsx.jsx('rect', { x: 8.2, y: 4.5, width: 7.6, height: 15, rx: 1.6 }),
          jsx.jsx('path', { d: 'M11 17h2' })
        ]
      }),
      jsx.jsx('path', { d: 'M15.5 2.8A9.5 9.5 0 0 1 21.2 8.5' }),
      jsx.jsx('path', { d: 'M18.6 8.5h2.6V5.9' }),
      jsx.jsx('path', { d: 'M8.5 21.2A9.5 9.5 0 0 1 2.8 15.5' }),
      jsx.jsx('path', { d: 'M5.4 15.5H2.8v2.6' })
    ]
  });
}

/** @param {{onDismiss: () => void}} props */
export function RotateOrientationNotice({ onDismiss }) {
  const { t } = useTranslation();
  return jsx.jsxs('div', {
    className: 'rotate-hint',
    role: 'status',
    'data-rotate-hint': true,
    children: [
      jsx.jsx(RotatePhoneIcon, { size: 16 }),
      jsx.jsx('span', { children: t('pro.home.floor.rotateHorizontal', { defaultValue: 'Turn horizontally for the best office view' }) }),
      jsx.jsx('button', {
        type: 'button',
        className: 'ib',
        'aria-label': t('pro.home.rcpt.dismiss'),
        onClick: onDismiss,
        children: jsx.jsx(ProIcon, { name: 'close', size: 12 })
      })
    ]
  });
}

/** @param {{logoSrc?: string}} props */
export function PortraitOrientationGate({ logoSrc }) {
  const { t } = useTranslation();
  return jsx.jsx('main', {
    className: 'phone-portrait-gate',
    'data-phone-portrait-gate': true,
    children: jsx.jsxs('section', {
      className: 'phone-portrait-card',
      role: 'alert',
      children: [
        logoSrc && jsx.jsx('img', {
          className: 'phone-portrait-logo',
          src: logoSrc,
          alt: '',
          width: 60,
          height: 60,
        }),
        jsx.jsxs(Chip, {
          tone: 'accent',
          children: [
            jsx.jsx(RotatePhoneIcon, { size: 14 }),
            t('pro.home.phone.rotateBadge', { defaultValue: 'Landscape required' })
          ]
        }),
        jsx.jsx('h1', {
          children: t('pro.home.phone.rotateTitle', { defaultValue: 'Rotate your phone horizontally' })
        }),
        jsx.jsx('p', {
          children: t('pro.home.phone.rotateBody', {
            defaultValue: 'Duman Office runs horizontally on mobile phones so the office floor and controls stay clear and proportional.'
          })
        })
      ]
    })
  });
}

// Safari shrinks the visual viewport when its keyboard opens while dvh stays at the layout height.
/** @param {boolean} compactLayout */
export function useOfficeKeyboardHeight(compactLayout) {
  React.useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!compactLayout || !viewport) return;
    const root = document.documentElement;
    const style = root.style;
    const resize = () => {
      const delta = root.clientHeight - viewport.height;
      if (viewport.scale === 1 && delta > 1) {
        style.setProperty('--office-keyboard-height', viewport.height + 'px');
        if (delta > 80) root.dataset.keyboardOpen = 'true';
        else delete root.dataset.keyboardOpen;
      } else {
        style.removeProperty('--office-keyboard-height');
        delete root.dataset.keyboardOpen;
      }
    };
    resize();
    viewport.addEventListener('resize', resize);
    return () => {
      viewport.removeEventListener('resize', resize);
      style.removeProperty('--office-keyboard-height');
      delete root.dataset.keyboardOpen;
    };
  }, [compactLayout]);
}
