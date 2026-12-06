const icerikler = {};

window.addEventListener("DOMContentLoaded", function () {
	const kutu = document.getElementById("icerik");
	if (!kutu) return;

	icerikler[1] = kutu.innerHTML;
icerikler[2] = `
	<h2>Misthy EULA</h2>
	<p>Misthy Engine Son Kullanıcı Lisans Sözleşmesini (EULA) indirmek için tıklayın<br><br><br></p>
	<button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">EULA İndir</button>
`;

icerikler[3] = `
	<h2>Misthy Kılavuz</h2>
	<p>Misthy Engine kullanma kılavuzu/öğreticisini indirmek için tıklayın<br><br><br></p>
	<button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">Kılavuzu İndir</button>
`;

icerikler[4] = `
	<h2>NodeBlocks Kılavuz</h2>
	<p>NodeBlocks programlama dili kılavuzunu indirmek için tıklayın<br><br><br></p>
	<button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">NodeBlocks Kılavuzu İndir</button>
`;

icerikler[5] = `
	<h2>Hazır Projeler</h2>
	<p>Hazır projeler Misthy Engine içindeki kütüphanelerin ve kodlama yönteminin çalışma mantığını anlamak içindir<br><br>Bu projeleri indirip Misthy Engine içinde içe proje aktarma seçeneği ile aktarıp düzenleyebilirsiniz<br></p>
	<h2>Bazı hazır projeler ;</h2>
	<div class="projeliste">
		<button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">Karakter Kontrol</button>
		<button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">Menü Ekleme</button>
		<button class="indirbtn" onclick="mesajGoster('Bu işlem şu anda mevcut değil.')">Çok Oyunculu Oyun</button>
	</div>
`;

icerikler[6] = `
	<h2>Diğer SDK'lar</h2>
	<p>Diğer SDK'lar toplu olarak "CNF Studios SDK" olarak veya ayrı araçlar olarak bulabilirsiniz<br><br></p>
	<button class="indirbtn" onclick="digersdklar()">Diğer SDK'lara Gözat</button>
`;
});

function bolumGoster(no) {
	document.getElementById("icerik").innerHTML = icerikler[no];
}

function startuse() {
	window.location.href = "download.html";
}

function indirKilavuz() {
	const a = document.createElement("a");
	a.href = "MisthyEngine-UserManual.pdf";
	a.download = "MisthyEngine-UserManual.pdf";
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
}

function digersdklar() {
	window.open("https://www.google.com", "_blank");
}
function cnfkesfet() {
	window.open("https://www.google.com", "_blank");
}

function menuAcKapat() {
	document.getElementById("kayanmenu").classList.toggle("acik");
}

function mesajGoster(yazi) {
	document.getElementById("mesajyazi").textContent = yazi;
	document.getElementById("mesajarka").classList.add("acik");
}

function mesajKapat() {
	document.getElementById("mesajarka").classList.remove("acik");
}