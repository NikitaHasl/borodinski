document.addEventListener("DOMContentLoaded", () => {
	const form = document.querySelector(".booking-form");

	if (form) {
		form.addEventListener("submit", (event) => {
			event.preventDefault();

			const formData = new FormData(form);

			const data = Object.fromEntries(formData.entries());
			data.services = formData.getAll("services");

			console.log(data);
		});
	}
});
