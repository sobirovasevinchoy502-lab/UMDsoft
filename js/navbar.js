let toggle = document.querySelector('.toggle');
let navbar = document.querySelector('.header__list')


toggle.addEventListener('click', function () {
    toggle.classList.toggle('active')
    navbar.classList.toggle('active')
})