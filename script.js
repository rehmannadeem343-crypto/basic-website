const button = document.getElementById('ctaButton');
const heading = document.querySelector('h1');
const year = document.getElementById('year');

if (button && heading) {
  button.addEventListener('click', () => {
    heading.textContent = 'You Made It!';
    button.textContent = 'Nice Work';
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}
