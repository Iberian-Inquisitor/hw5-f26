var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	console.log("Auto play is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

	var volumeInfo = document.querySelector("#volume");
	var slider = document.querySelector("#slider");

	function updateVolume() {
		volumeInfo.textContent = Math.round(video.volume * 100) + "%";
	}

	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		updateVolume();
	});

	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	// Slow down by 10%; speed up divides by the same factor so the two cancel out
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate *= 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate /= 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	document.querySelector("#skip").addEventListener("click", function() {
		if (video.currentTime + 10 > video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime += 10;
		}
		console.log("Current location is " + video.currentTime);
	});

	document.querySelector("#mute").addEventListener("click", function() {
		video.muted = !video.muted;
		this.textContent = video.muted ? "Unmute" : "Mute";
		console.log("Muted is " + video.muted);
	});

	slider.addEventListener("input", function() {
		video.volume = slider.value / 100;
		updateVolume();
		console.log("Volume is " + video.volume);
	});

	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});

	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});
