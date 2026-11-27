document.addEventListener("DOMContentLoaded", () => {
	const advantagesViewport = document.querySelector(".advantages__viewport");

	// Инициализируем слайдер только на странице, где он нужен
	if (!advantagesViewport) return;

	const mobileMediaScreen = window.matchMedia("(max-width: 560px)"); // Проверяем ширину экрана

	let advantagesSlider = null;

	const initAdvantagesSlider = () => {
		if (mobileMediaScreen.matches && !advantagesSlider) {
			try {
				advantagesSlider = new Swiper(".advantages__viewport", {
					wrapperClass: "advantages__list", // Список слайдов
					slideClass: "advantages__item", // Слайд

					slidesPerView: 1,
					loop: true,
					spaceBetween: 0,

					// Пагинация
					pagination: {
						el: ".advantages__pagination",
						clickable: true,
						bulletClass: "advantages__dot",
						bulletActiveClass: "advantages__dot_current",
					},
				});
			} catch (error) {
				console.error(error);
			}
		} else if (!mobileMediaScreen.matches && advantagesSlider) {
			advantagesSlider.destroy();
			advantagesSlider = null;
		}
	};

	initAdvantagesSlider();

	mobileMediaScreen.addEventListener("change", initAdvantagesSlider);
});
