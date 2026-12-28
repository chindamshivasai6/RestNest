(() => { let theme = 'light'; try { theme = localStorage.getItem('restnest-theme') === 'dark' ? 'dark' : 'light'; } catch {} document.documentElement.setAttribute('data-bs-theme', theme); })();
