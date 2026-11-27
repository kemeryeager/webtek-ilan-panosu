# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri dönem ödevi.

- **Hazırlayan:** Ahmet Kerem Karaş
- **Site:** https://kemeryeager.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** GitHub'da depoyu açıp bilgisayarıma klonladım. İçine sadece başlığı olan bir index.html koyup gönderdim, sonra Pages'i açtım ve site yayına girdi.
- **Adım 1:** Sayfayı header, nav, main, iki section ve footer ile böldüm. Menüdeki "İlanlar" ve "Başvuru" bağlantıları bölümlerin id'lerine gittiği için tıklayınca sayfa o kısma iniyor.
- **Adım 2:** Başvuru formunu ekledim. Boş alanı, yanlış e-postayı, https'siz bağlantıyı ve 05 ile başlamayan telefonu tarayıcı kendisi yakalıyor; telefonda ne beklendiğini title yazısı söylüyor. form.js gönderince sayfanın yenilenmesini durduruyor, "Başvurunuz alındı." yazıp formu boşaltıyor.
- **Adım 3:** stil.css'te renkleri değişkenlerle tanımladım. Tonum 60, ana renk bu sayıdan hsl ile üretiliyor; --ton'u değiştirince sitenin bütün renkleri birlikte değişiyor.
- **Adım 4:** İlan listesini Grid yaptım. auto-fit ve minmax sayesinde ekran daraldıkça sütunlar kendiliğinden alt satıra iniyor: telefonda tek sütun, geniş ekranda üç sütun.
- **Adım 5:** app.js'teki iki boşluğu doldurdum: yanıt başarılı değilse durum koduyla hata fırlatılıyor, başarılıysa gövde JSON olarak okunuyor. ilanlar.json'a 9 ve 10 numaralı iki uydurma ilan ekledim.
- **Adım 6:** Alan seçimi ve arama kutusu ekledim. İkisi aynı anda süzüyor, arama büyük/küçük harfe bakmıyor. Hiç ilan kalmazsa sayfa "Gösterilecek ilan yok." diyor.
- **Adım 7:** Her karta "Listeme ekle" düğmesi koydum. Seçtiğim ilanların id'leri localStorage'da basvuracaklarim anahtarıyla dizi olarak duruyor, sayfayı yenileyince kaybolmuyor. dataset id'yi metin olarak verdiği için Number() ile sayıya çeviriyorum. Tıklamaları kartlarda tek tek değil, listenin kendisinde tek dinleyiciyle yakalıyorum.
- **Adım 8:** Veriyi getiren fonksiyonu veri.js'e taşıdım. app.js onu import ile alıyor, sayfaya da type="module" ile bağlı.

## Yapay zekâ kullanımı

Kodu Claude Code ile adım adım yazdırdım; her adımda ne yapıldığı ve neden öyle yapıldığı bana açıklandı.
