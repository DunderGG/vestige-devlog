// Drives the field receiver around a sound clip (layouts/_partials/radio.html).
// The <audio> element plays the clip; this only swaps its controls for the receiver's.
(function () {
	function fmt(s) {
		if (!isFinite(s) || s < 0) s = 0;
		var m = Math.floor(s / 60), r = Math.floor(s % 60);
		return m + ":" + (r < 10 ? "0" : "") + r;
	}
	document.querySelectorAll("[data-radio]").forEach(function (box) {
		if (box.hasAttribute("data-radio-ready")) return;
		box.setAttribute("data-radio-ready", "");
		var audio = box.querySelector("audio");
		var set = box.querySelector(".radio-set");
		var play = box.querySelector(".radio-play");
		var seek = box.querySelector(".radio-seek");
		var now = box.querySelector("[data-radio-now]");
		var total = box.querySelector("[data-radio-total]");
		var label = play.getAttribute("data-label");
		var dragging = false;

		audio.controls = false;
		audio.hidden = true;
		set.hidden = false;

		function progress() {
			var d = audio.duration, t = audio.currentTime;
			var p = d > 0 ? t / d : 0;
			box.style.setProperty("--radio-p", p);
			if (!dragging) seek.value = Math.round(p * 1000);
			seek.setAttribute("aria-valuetext", fmt(t) + " of " + fmt(d));
			now.textContent = fmt(t);
		}
		function state() {
			var on = !audio.paused && !audio.ended;
			box.classList.toggle("is-on", on);
			play.setAttribute("aria-label", (on ? "Pause: " : "Play: ") + label);
			play.setAttribute("aria-pressed", on ? "true" : "false");
		}
		audio.addEventListener("loadedmetadata", function () { total.textContent = fmt(audio.duration); progress(); });
		audio.addEventListener("timeupdate", progress);
		audio.addEventListener("play", state);
		audio.addEventListener("pause", state);
		audio.addEventListener("ended", function () { state(); audio.currentTime = 0; progress(); });
		play.addEventListener("click", function () { if (audio.paused) audio.play(); else audio.pause(); });
		seek.addEventListener("input", function () {
			dragging = true;
			var d = audio.duration;
			if (d > 0) { audio.currentTime = seek.value / 1000 * d; }
			box.style.setProperty("--radio-p", seek.value / 1000);
		});
		seek.addEventListener("change", function () { dragging = false; });
		// Arrow keys move five seconds, Home and End to the start and the end, like a media player.
		seek.addEventListener("keydown", function (e) {
			var d = audio.duration, step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
			if (!(d > 0)) return;
			if (step) audio.currentTime = Math.min(d, Math.max(0, audio.currentTime + step));
			else if (e.key === "Home") audio.currentTime = 0;
			else if (e.key === "End") audio.currentTime = d;
			else return;
			e.preventDefault();
			progress();
		});
		if (audio.readyState >= 1) { total.textContent = fmt(audio.duration); progress(); }
		state();
	});
})();
