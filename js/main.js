document.addEventListener('DOMContentLoaded', () => {
	initSwiper();
	initMobileNav();
	initForm();
	initVideo();
});

function initSwiper() {
	if (typeof Swiper === 'undefined') return;

	new Swiper('.swiper', {
		slidesPerView: 1,

		pagination: {
			el: '.swiper-pagination',
			clickable: true,
		},

		breakpoints: {
			480: {
				slidesPerView: 2,
				spaceBetween: 10,
			},
			768: {
				slidesPerView: 3,
				spaceBetween: 20,
			},
			1480: {
				slidesPerView: 4,
			},
		},
	});
}

function initMobileNav() {
	const nav = document.getElementById('nav');
	const btn = nav ? nav.querySelector('.nav__mobile-btn') : null;
	const list = document.getElementById('nav-list');

	if (!nav || !btn || !list) return;

	const close = () => {
		nav.classList.remove('nav--open');
		btn.setAttribute('aria-expanded', 'false');
		btn.setAttribute('aria-label', 'Open menu');
	};

	btn.addEventListener('click', () => {
		const open = nav.classList.toggle('nav--open');
		btn.setAttribute('aria-expanded', String(open));
		btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
	});

	list.addEventListener('click', (event) => {
		if (event.target.closest('a')) close();
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') close();
	});
}

function initForm() {
	const form = document.getElementById('booking-form');
	const status = document.getElementById('form-status');

	if (!form || !status) return;

	form.addEventListener('submit', (event) => {
		event.preventDefault();

		if (!form.checkValidity()) {
			form.reportValidity();
			status.textContent = 'Please fill in the required fields.';
			return;
		}

		status.textContent = 'Thanks! Your reservation request has been received.';
		form.reset();
	});
}

function initVideo() {
	const video = document.querySelector('.card-media__video');
	const btn = document.querySelector('.card-media__video-button');

	if (!video || !btn) return;

	btn.addEventListener('click', () => {
		video.controls = true;
		video.play();
		btn.classList.add('none');
	});

	video.addEventListener('ended', () => {
		video.controls = false;
		video.currentTime = 0;
		btn.classList.remove('none');
	});
}