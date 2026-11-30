const emailButton = document.querySelector('#email-reveal');
if (emailButton) {
  emailButton.addEventListener('click', () => {
    const user = ['cjn', '119'].join('.');
    const host = ['gmail', 'com'].join('.');
    const address = `${user}@${host}`;
    const link = document.createElement('a');
    link.href = `mailto:${address}`;
    link.textContent = address;
    link.setAttribute('aria-label', `Email ${address}`);
    emailButton.replaceWith(link);
    link.focus();
  }, { once: true });
}
