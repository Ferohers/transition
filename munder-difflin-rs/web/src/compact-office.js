// The full sidebar stays available from Menu when there is room for one work pane.
import { n as React, l as jsx, t as useTranslation } from '../assets/index-ChdtDDPz.js';
import { aA as ProIcon } from '../assets/ui-CyUfM8WT.js';

const compact = matchMedia('(max-width: 1024px), (pointer: coarse) and (max-width: 1366px)');
const subscribe = notify => {
  compact.addEventListener('change', notify);
  return () => compact.removeEventListener('change', notify);
};
export const useCompactOffice = () => React.useSyncExternalStore(subscribe, () => compact.matches);
export const officeShortcuts = ['home', 'tasks', 'inbox'];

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
          jsx.jsx('span', { className: 'shortcut-icon', 'data-notice': notice || undefined, children: jsx.jsx(ProIcon, { name: id, size: 20 }) }),
          label
        ]
      }, id);
    }),
    jsx.jsxs('button', {
      type: 'button', ref: menuRef, 'aria-expanded': menuOpen, 'aria-controls': menuId,
      'data-office-menu-toggle': true, 'data-menu-current': !officeShortcuts.includes(screen) || undefined, onClick: onMenu,
      children: [jsx.jsx(ProIcon, { name: menuOpen ? 'close' : 'menu', size: 20 }), t('pro.chrome.windowMenu')]
    })
  ] });
}

// Safari shrinks the visual viewport when its keyboard opens while dvh stays at the layout height.
export function useOfficeKeyboardHeight(compactLayout) {
  React.useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!compactLayout || !viewport) return;
    const style = document.documentElement.style;
    const resize = () => {
      if (viewport.scale === 1 && viewport.height < document.documentElement.clientHeight - 1) {
        style.setProperty('--office-keyboard-height', viewport.height + 'px');
      } else {
        style.removeProperty('--office-keyboard-height');
      }
    };
    resize();
    viewport.addEventListener('resize', resize);
    return () => {
      viewport.removeEventListener('resize', resize);
      style.removeProperty('--office-keyboard-height');
    };
  }, [compactLayout]);
}
