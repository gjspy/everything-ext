if (typeof window.__cStopPlaybackChange === "function") {
	window.__cStopPlaybackChange();
}

var cMadeInterval = setInterval(() => {
	document.querySelectorAll("video").forEach(v => {
		v.preservesPitch = false;
		v.playbackRate = 1 / 1.04;
		console.log(v);
	});
	
}, 1000);

window.__cStopPlaybackChange = () => {
	clearInterval(cMadeInterval);
}

console.log("contentScript loaded");