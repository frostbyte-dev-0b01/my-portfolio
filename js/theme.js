// Light/dark theme toggle.
//
// With no saved choice the site follows the OS setting (see the light-dark()
// colors in css/style.css). Clicking the toggle switches to the other theme and
// remembers it. Switching back to the theme the OS already prefers clears the
// saved choice, so the site follows the OS again.
//
// Each page's <head> also has a one-line script that applies a saved choice
// before first paint, so there is no flash of the wrong theme.
(function () {
	var root = document.documentElement;
	var media = window.matchMedia("(prefers-color-scheme: dark)");
	var buttons = document.querySelectorAll("[data-theme-toggle]");

	function systemTheme() {
		return media.matches ? "dark" : "light";
	}

	function currentTheme() {
		return root.dataset.theme || systemTheme();
	}

	function updateButtons() {
		var next = currentTheme() === "dark" ? "light" : "dark";
		buttons.forEach(function (button) {
			button.setAttribute("aria-label", "Switch to " + next + " theme");
			button.title = "Switch to " + next + " theme";
		});
	}

	function setTheme(theme) {
		var followSystem = theme === systemTheme();
		if (followSystem) {
			delete root.dataset.theme;
		} else {
			root.dataset.theme = theme;
		}
		try {
			if (followSystem) {
				localStorage.removeItem("theme");
			} else {
				localStorage.setItem("theme", theme);
			}
		} catch (_err) {
			// Storage unavailable (e.g. private mode): the choice lasts for this page only.
		}
		updateButtons();
	}

	buttons.forEach(function (button) {
		button.hidden = false;
		button.addEventListener("click", function () {
			setTheme(currentTheme() === "dark" ? "light" : "dark");
		});
	});

	media.addEventListener("change", updateButtons);
	updateButtons();
})();
