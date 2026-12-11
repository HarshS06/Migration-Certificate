const form = document.querySelector("#signin-form");
const password = document.querySelector("#password");
const memberId = document.querySelector("#member-id");
const message = document.querySelector("#form-message");
const togglePassword = document.querySelector(".toggle-password");

if (togglePassword && password) {
	togglePassword.addEventListener("click", () => {
		const isVisible = password.type === "text";
		password.type = isVisible ? "password" : "text";
		togglePassword.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
		togglePassword.setAttribute("aria-pressed", String(!isVisible));
	});
}

if (form) {
	form.addEventListener("submit", (event) => {
		event.preventDefault();
		message.textContent = "";

		if (!form.reportValidity()) return;

		message.textContent = "Sign-in is ready to connect to the KJSIT student account service.";
	});

	form.addEventListener("input", () => {
		message.textContent = "";
	});
}

if (memberId) {
	memberId.addEventListener("input", () => {
		memberId.value = memberId.value.replace(/\s/g, "");
	});
}
