import "./styles.css";

import InterRegular from "./assets/fonts/static/Inter-Regular.ttf";
import InterSemiBold from "./assets/fonts/static/Inter-SemiBold.ttf";

function preloadFont(href) {
	const link = document.createElement("link");
	link.rel = "preload";
	link.href = href;
	link.as = "font";
	link.type = "font/ttf";
	link.crossOrigin = "crossorigin";

	document.head.appendChild(link);
}

preloadFont(InterRegular);
preloadFont(InterSemiBold);
