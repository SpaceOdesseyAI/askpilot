(() => {
  const initNavigation = () => {
    document.querySelectorAll('.app-docs-navigation').forEach((sidebar) => {
      const groups = Array.from(sidebar.querySelectorAll('details'));
      const button = sidebar.querySelector('[data-nav-toggle]');
      if (!button || groups.length === 0) return;

      const setExpanded = (expanded) => {
        groups.forEach((group) => { group.open = expanded; });
        button.setAttribute('aria-expanded', String(expanded));
        button.textContent = expanded ? '全部折叠' : '全部展开';
      };

      setExpanded(true);
      button.disabled = false;
      button.addEventListener('click', () => {
        setExpanded(button.getAttribute('aria-expanded') !== 'true');
      });
      groups.forEach((group) => {
        group.addEventListener('toggle', () => {
          const allExpanded = groups.every((item) => item.open);
          const allCollapsed = groups.every((item) => !item.open);
          if (allExpanded || allCollapsed) {
            button.setAttribute('aria-expanded', String(allExpanded));
            button.textContent = allExpanded ? '全部折叠' : '全部展开';
          } else {
            button.setAttribute('aria-expanded', 'false');
            button.textContent = '全部展开';
          }
        });
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation, { once: true });
  } else {
    initNavigation();
  }
})();
