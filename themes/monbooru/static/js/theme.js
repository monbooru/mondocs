document.documentElement.classList.add('js');
try {
  if (localStorage.getItem('mondocs-theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch (e) {}
