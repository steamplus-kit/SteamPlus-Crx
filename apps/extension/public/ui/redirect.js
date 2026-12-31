const s = document.currentScript;
const to = (s && s.getAttribute('data-to')) || '/settings.html';
location.replace(to + location.search + location.hash);
