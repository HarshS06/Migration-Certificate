const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuToggle && navigation) {
	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		menuToggle.setAttribute("aria-expanded", String(!isOpen));
		menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
		navigation.classList.toggle("is-open", !isOpen);
	});

	navigation.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => {
			menuToggle.setAttribute("aria-expanded", "false");
			menuToggle.setAttribute("aria-label", "Open navigation menu");
			navigation.classList.remove("is-open");
		});
	});
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const passwordToggle = document.querySelector(".toggle-password");
const passwordInput = document.querySelector("#password");

if (passwordToggle && passwordInput) {
	passwordToggle.addEventListener("click", () => {
		const isVisible = passwordInput.type === "text";
		passwordInput.type = isVisible ? "password" : "text";
		passwordToggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
		passwordToggle.setAttribute("aria-pressed", String(!isVisible));
		passwordToggle.querySelector("i").classList.toggle("fa-eye", isVisible);
		passwordToggle.querySelector("i").classList.toggle("fa-eye-slash", !isVisible);
	});
}
