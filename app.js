// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Başvuracaklarım listesi: localStorage'da ilan id'lerinden oluşan bir dizi, örn. [2,7].
const ANAHTAR = "basvuracaklarim";
let basvuracaklarim = listeyiOku();

// Kayıt yoksa ya da bozuksa boş diziyle başla.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit : [];
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Düğmenin yazısını ve kartın görünümünü listedeki duruma göre ayarlar.
function dugmeyiAyarla(li, dugme, listede) {
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  li.classList.toggle("listede", listede);
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugmeyiAyarla(li, dugme, basvuracaklarim.includes(ilan.id));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Alan süzgecini ve aramayı birlikte uygular, kalanları çizer.
// "tr" yereli büyük İ / I harflerini doğru küçültür (İş → iş).
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar
    .filter((ilan) => secilenAlan === "" || ilan.alan === secilenAlan)
    .filter((ilan) =>
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan)
    );

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Olay delegasyonu: kartlara tek tek değil, #ilanlar'a tek dinleyici.
// Kartlar her süzmede yeniden üretildiği için dinleyici kaybolmaz.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // düğme dışına tıklandı

  const li = dugme.closest(".kart");
  const id = Number(li.dataset.id); // dataset hep metin verir ("2"); JSON'daki id sayı (2)

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  sayaciGuncelle();
  dugmeyiAyarla(li, dugme, basvuracaklarim.includes(id));
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    // fetch 404'te hata fırlatmaz; yanit.ok yalnızca 200-299 arasında true olur.
    if (!yanit.ok) {
      throw new Error(`sunucu ${yanit.status} durum kodu döndürdü`);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz(); // süzgeçte bir seçim varsa onu da hesaba katarak çizer
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

sayaciGuncelle();
baslat();
