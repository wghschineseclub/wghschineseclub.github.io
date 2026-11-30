const toggle = document.querySelector('.theme');
const preference = matchMedia('(prefers-color-scheme: dark)');
let theme;
try {
  theme = localStorage.getItem('wghs-theme');
} catch {}

function applyTheme() {
  const dark = (theme ?? (preference.matches ? 'dark' : 'light')) === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  toggle.textContent = dark ? 'Light mode' : 'Dark mode';
}

applyTheme();
toggle.hidden = false;
preference.addEventListener('change', applyTheme);
toggle.addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('wghs-theme', theme);
  } catch {}
  applyTheme();
});

document.querySelector('#suggestion')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const details = new FormData(form);
  const message = details.get('message').trim();
  const input = form.elements.message;
  if (!message) {
    input.setCustomValidity('Enter a suggestion or some feedback.');
    input.reportValidity();
    input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
    return;
  }
  const name = details.get('visitor').trim();
  const body = name ? `${message}\r\n\r\nFrom ${name}` : message;
  window.location.href = 'mailto:wednesdaythefrog@gmail.com?subject=Chinese%20Club%20activity%20suggestion&body=' + encodeURIComponent(body);
});
