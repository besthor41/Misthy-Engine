console.log("live :: download.html");

function indir() {
	const a = document.createElement("a");
	a.href = "dosya.zip";
	a.download = "MisthyEngineInstaller.exe";
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
}

function digersdklar() {
	window.location.href = "https://www.google.com";
}

function menuAcKapat() {
	document.getElementById("kayanmenu").classList.toggle("acik");
}

function startuse() {
	window.location.href = "download.html";
}

function digersdklar() {
	window.open("https://www.google.com", "_blank");
}
function cnfkesfet() {
	window.open("https://www.google.com", "_blank");
}