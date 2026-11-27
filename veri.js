// veri.js: ilanları getirir. Sayfayla ilgili hiçbir şey bilmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);
  // fetch 404'te hata fırlatmaz; yanit.ok yalnızca 200-299 arasında true olur.
  if (!yanit.ok) {
    throw new Error(`sunucu ${yanit.status} durum kodu döndürdü`);
  }
  return await yanit.json();
}
