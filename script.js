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

window.addEventListener('DOMContentLoaded', () => {
    burgerMenu()
})