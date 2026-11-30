const menuButton = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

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
