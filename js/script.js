document.getElementById('year').textContent = new Date().getFullYear();

const versionButtons = document.querySelectorAll('.version-btn');
function setVersion(version) {
  document.body.setAttribute('data-version', version);
  versionButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.version === version));
  localStorage.setItem('siteVersion', version);
}
versionButtons.forEach((btn) => {
  btn.addEventListener('click', () => setVersion(btn.dataset.version));
});
setVersion(localStorage.getItem('siteVersion') || '1');
