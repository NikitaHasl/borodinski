document.addEventListener("DOMContentLoaded", () => {
	const burgerButton = document.querySelector(".navigation__burger");
	const menu = document.querySelector(".navigation__menu");
	const navigationLinks = document.querySelectorAll(".navigation__link");

	if (burgerButton && menu) {
		const setMenuState = (isOpen) => {
			burgerButton.classList.toggle("navigation__burger_open", isOpen);
			burgerButton.setAttribute("aria-expanded", isOpen);
			burgerButton.setAttribute(
				"aria-label",
				isOpen ? "Закрыть меню" : "Открыть меню",
			);
			menu.classList.toggle("navigation__menu_open", isOpen);
		};

		burgerButton.addEventListener("click", () => {
			const isOpen = burgerButton.ariaExpanded === "true"; // проверяем состояние меню
			setMenuState(!isOpen); // передаем целевое состояние (полярное от текущего)
		});

		// при нажатии на ссылку меню так же скрывается
		navigationLinks.forEach((link) => {
			link.addEventListener("click", () => {
				setMenuState(false);
			});
		});
	}
});
