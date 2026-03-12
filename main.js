const dark = document.getElementById('dark');
const body = document.querySelector('body');
const logoImg = document.getElementById('logo-img');
const darkImg = document.getElementById('dark-img');
const arrow = document.getElementById('arrow');
const users = document.getElementById('users');
const menu = document.getElementById('menu');
const header = document.querySelector('header');
const closee = document.getElementById('closee-menu');
const mobileMenu = document.getElementById('mobile-menu');
const closeImg = document.getElementById('close-img');

dark.addEventListener('click', () => {
	body.classList.toggle('dark-mode');
	if (body.classList.contains('dark-mode')) {
		logoImg.src = 'images/header/rafiq light.svg';
		darkImg.src = 'images/header/sun.svg';
		arrow.src = 'images/hero/arrow black.svg';
		users.src = 'images/hero/users white.svg';
		menu.src = 'images/header/menu white.svg';
		closee.src = 'images/header/close white.svg';
	} else {
		logoImg.src = 'images/header/rafiq dark.svg';
		darkImg.src = 'images/header/moon.svg';
		arrow.src = 'images/hero/arrow white.svg';
		users.src = 'images/hero/users.svg';
		menu.src = 'images/header/menu black.svg';
		closee.src = 'images/header/close black.svg';
	}
});

menu.addEventListener('click', () => {
	mobileMenu.classList.add('active');
});

closee.addEventListener('click', () => {
	mobileMenu.classList.remove('active');
});
