(function () {
    const openButton = document.querySelector('.nav__menu');
    const menu = document.querySelector('.nav__link');
    const closeMenu = document.querySelector('.nav__close');
    const menuLinks = document.querySelectorAll('.nav__links');

    if (!openButton || !menu || !closeMenu) return;

    const closeNavMenu = () => {
        menu.classList.remove('nav__link--show');
    };

    openButton.addEventListener('click', () => {
        menu.classList.add('nav__link--show');
    });

    closeMenu.addEventListener('click', closeNavMenu);

    menuLinks.forEach((link) => {
        link.addEventListener('click', closeNavMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.classList.contains('nav__link--show')) {
            closeNavMenu();
        }
    });
})();