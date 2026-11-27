# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri dönem ödevi.

- **Hazırlayan:** Ahmet Kerem Karaş
- **Site:** https://kemeryeager.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` deposunu açtım, içine yalnızca başlığı olan bir `index.html` koyup GitHub Pages'te yayına aldım.
- **Adım 1:** Sayfanın iskeletini `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum. Menüdeki bağlantılar bölümlerin id'lerine gidiyor.
- **Adım 2:** Başvuru formunu ekledim. Zorunlu alanları `required`, e-posta ve bağlantıyı `type`, telefonu `pattern="05[0-9]{9}"` ile tarayıcı doğruluyor. `form.js` gönderimde sayfanın yenilenmesini engelliyor, "Başvurunuz alındı." yazıp formu temizliyor.
- **Adım 3:** `stil.css` dosyasında renkleri CSS değişkenleriyle tanımladım. Tonum 60 (numaramın son 3 hanesi 060); ana renk `hsl(var(--ton) 60% 35%)` ile bu tondan üretiliyor, diğer tonlar da aynı `--ton` değerine bağlı.
- **Adım 4:** İlan listesini `repeat(auto-fit, minmax(280px, 1fr))` ile Grid yaptım. Telefonda tek sütun, geniş ekranda üç sütun oluyor.
- **Adım 5:** `app.js`'teki iki boşluğu doldurdum: yanıt `ok` değilse durum koduyla hata fırlatılıyor, gövde `await yanit.json()` ile okunuyor. `ilanlar.json`'a id'si 9 ve 10 olan iki uydurma ilan ekledim.
- **Adım 6:** Alan seçim kutusu (`#alan`) ve arama kutusu (`#arama`) birlikte çalışıyor; ikisi de `filter` zincirinde uygulanıyor. Hiç ilan kalmazsa durum `bos` oluyor.
- **Adım 7:** Her karta "Listeme ekle / Listemden çıkar" düğmesi koydum. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor; `dataset`'ten gelen id'yi `Number()` ile sayıya çeviriyorum. Tıklamaları `#ilanlar` üzerinde tek dinleyiciyle (olay delegasyonu) yakalıyorum.
- **Adım 8:** Veriyi getiren kodu `veri.js` modülüne taşıdım, `app.js` onu `import` ile alıyor ve sayfaya `type="module"` ile bağlı.

## Yapay zekâ kullanımı

Kodu Claude Code (Anthropic) ile adım adım yazdım; her adımın kodu ve neden öyle yazıldığı bana açıklandı. Commit mesajlarındaki "Co-Authored-By: Claude" satırı da bunu gösteriyor.
