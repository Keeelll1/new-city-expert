const burgerMenu = () => {
    const burgerBtn = document.querySelector('.burger__btn'),
       burgerContent = document.querySelector('.burger__content'),
       crossBtn = document.querySelector('.burger__cross')

        burgerBtn.addEventListener('click', () => {
            burgerContent.classList.add('active')
        })

        crossBtn.addEventListener('click', () => {
            burgerContent.classList.remove('active')
        })
}

const showBeachPopup = () => {
    const overlay = document.querySelector('.overlay');
    const openBtns = document.querySelectorAll('[data-beach]'); // все элементы с data-beach
    const popups = document.querySelectorAll('.popup-beach');
    const closeBtns = document.querySelectorAll('.popup-beach__cross');

    openBtns.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const popupId = trigger.getAttribute('data-beach');

            popups.forEach(popup => popup.classList.remove('active'));

            const popupToShow = document.querySelector(`.popup-beach[data-beach="${popupId}"]`);
            if (popupToShow) {
                popupToShow.classList.add('active');
                overlay.classList.add('active');
                document.body.classList.add('lock');
            }
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        });
    });

    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            popups.forEach(p => p.classList.remove('active'));
            document.body.classList.remove('lock');
        }
    });
};

window.addEventListener('DOMContentLoaded', () => {
    burgerMenu()
    showBeachPopup()
})
