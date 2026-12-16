document.addEventListener("DOMContentLoaded", () => {
	const modalLogin = document.querySelector("#modal-login");
	const buttonOpen = document.querySelector("#modal-login-open");
	const crossClose = modalLogin?.querySelector(".modal-login__close");
	const buttonClose = modalLogin?.querySelector(".modal-login__close-btn");

	if (modalLogin && buttonOpen) {
		//Открытие по кнопке
		buttonOpen.addEventListener("click", () => {
			modalLogin.showModal();
		});

		//Закрытие по крестику
		if (crossClose) {
			crossClose.addEventListener("click", () => {
				modalLogin.close();
			});
		}

		if (buttonClose) {
			//Закрытие покнопке
			buttonClose.addEventListener("click", () => {
				modalLogin.close();
			});
		}

		//Закрытие по клику затемненной области
		modalLogin.addEventListener("click", (event) => {
			if (event.target === modalLogin) {
				modalLogin.close();
			}
		});

		//Закрытие по клику затемненной области
		modalLogin.addEventListener("close", (event) => {
			buttonOpen?.focus();
		});
	}
});
