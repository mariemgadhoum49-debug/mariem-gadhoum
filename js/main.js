document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  const footer = document.querySelector('footer');

  if (footer) {
    footer.insertAdjacentHTML('beforeend', `<p>© ${year} Mariem Gadhoum</p>`);
  }
});
