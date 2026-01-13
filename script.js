const menuIcon = document.querySelector('.menu-icon');
const navBar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-xmark');
    navBar.classList.toggle('active');
});
