(function () {
    const sliders = [...document.querySelectorAll('.testimony__body')];
    const buttonNext = document.querySelector('#next');
    const buttonBefore = document.querySelector('#before');

    if (!sliders.length || !buttonNext || !buttonBefore) return;

    const getCurrentIndex = () => {
        const activeIndex = sliders.findIndex((slide) =>
            slide.classList.contains('testimony__body--show')
        );
        return activeIndex >= 0 ? activeIndex : 0;
    };

    const changePosition = (add) => {
        const currentIndex = getCurrentIndex();
        const nextIndex = (currentIndex + add + sliders.length) % sliders.length;

        sliders[currentIndex].classList.remove('testimony__body--show');
        sliders[nextIndex].classList.add('testimony__body--show');
    };

    buttonNext.addEventListener('click', () => {
        changePosition(1);
    });

    buttonBefore.addEventListener('click', () => {
        changePosition(-1);
    });
})();