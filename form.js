// form.js: başvuru formunu yönetir. Sunucu yok; form bir yere gönderilmez.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

// "submit" olayı yalnızca tarayıcı doğrulamasından (required, type, pattern)
// geçen formda tetiklenir. Kurallar bozuksa tarayıcı kendi mesajını gösterir.
form.addEventListener("submit", (olay) => {
  olay.preventDefault(); // sayfanın yenilenmesini engeller
  ileti.textContent = "Başvurunuz alındı.";
  form.reset(); // bütün alanları temizler
});

// Kullanıcı yeniden yazmaya başlayınca eski iletiyi sil.
form.addEventListener("input", () => {
  ileti.textContent = "";
});
