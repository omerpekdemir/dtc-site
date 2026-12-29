# dtc-site

Developer Tech Community'nin web sitesi. Topluluğu tanıtır, etkinlikleri duyurur, üyeleri [DevFeed](https://github.com/developertechcommunity/devfeed) uygulamasına yönlendirir.

Astro ve TypeScript ile yazıldı, çıktısı statik dosyalar.

## Kurulum

Node 22.23.4 ya da üstü gerekir.

```bash
npm install
npm run dev        # http://localhost:4321
npm run kontrol    # tipler, derleme ve site içi bağlantılar
npm run onizleme   # derlenmiş site
```

## Klasörler

| Yer | İçinde ne var |
| --- | --- |
| `src/content/etkinlikler` | Etkinlikler, her biri bir `.md` dosyası |
| `src/pages` | Sayfalar |
| `src/components` | Ortak parçalar |
| `src/styles/site.css` | Bütün stiller |
| `src/ayarlar.ts` | E-posta, sosyal medya, DevFeed adresi |
| `docs` | [Tasarım kararları](docs/TASARIM.md) ve [yol haritası](docs/YOL-HARITASI.md) |

## Etkinlik eklemek

`src/content/etkinlikler` klasörüne yeni bir `.md` dosyası koy. Dosyanın adı sayfanın adresi olur.

```yaml
---
baslik: Etkinliğin adı
ozet: Listede ve paylaşımda görünen tek cümle.
tur: Meetup            # Meetup, Atölye, Makale okuma, Hackathon, Demo günü
baslangic: 2027-02-03T18:30:00+03:00
bitis: 2027-02-03T21:00:00+03:00
yer: Yerin adı
kayit: https://...     # isteğe bağlı, yazılırsa "Kayıt ol" düğmesi çıkar
---
```

Saati belli değilse `baslangic` ve `bitis` yerine `gun: 2027-02-03`, günü de belli değilse `ay: 2027-02` yaz.

Biten etkinlik takvimden kendiliğinden düşer, sonraki yayında "Geçmiş etkinlikler" bölümüne geçer. Fotoğraf eklemek için görseli `src/assets` klasörüne koyup `gonderiler` alanını [ilk meetup'taki gibi](src/content/etkinlikler/ai-builders-meetup-1.md) doldur.

## Yayın

`main` dalına giden her değişiklik GitHub Pages'e kendiliğinden çıkar: https://omerpekdemir.github.io/dtc-site/

Bunun için bir kez Settings > Pages > Source bölümünde "GitHub Actions" seçilmeli. Site alt klasörde durduğu için sayfa içi bağlantılar `yol("/ekip/")` ile yazılır.

## Sürümler

`v0.1.0` biçiminde etiketlenir, değişiklikler [CHANGELOG.md](CHANGELOG.md) dosyasına yazılır.

- Düzeltme son sayıyı artırır: `0.1.1`
- Yeni sayfa ya da özellik ortadakini artırır: `0.2.0`
- `1.0.0`, sitenin kendi alan adıyla açıldığı sürüm olacak

Commit başlığı tek cümle, ne yapıldığını söyler: "Takvime ay bilgisi ekle".

## Emeği geçenler

Topluluğun ilk sitesini Necmettin yaptı ([dtc-web](https://github.com/developertechcommunity/dtc-web)). Topluluk bilgileri ve hackathon formatı oradan geldi, kod ve tasarım yeniden yazıldı. Görünüm, Esra'nın ([esrakllci](https://github.com/esrakllci)) DevFeed uygulamasını izliyor.
