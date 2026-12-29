# Tasarım

Site ile DevFeed iki ayrı ürün, ama aynı topluluğun. Yan yana durduklarında kardeş gibi görünmeliler.

## Ana fikir

DevFeed'in simgesi `d` harfi ve yanındaki mavi imleç. Sitenin işareti de aynı imleçle biten `dtc`. Ana sayfada bu imleç uzayıp sıradaki etkinliği taşıyor. Harfler başlığın önüne geçmeyecek boyda kalır, telefonda logo zaten hemen üstte olduğu için ikinci kez yazılmaz.

## DevFeed'den gelenler

| Ne | Değer |
| --- | --- |
| Zemin | `#09090b` |
| Yüzey, çizgi | `#18181b`, `#27272a` |
| Yazı, ikincil yazı | `#fafafa`, `#a1a1aa` |
| Mavi: dolgu, bağlantı | `#2563eb`, `#60a5fa` |
| Köşe | 12 px |
| Liste | Kutu yerine ince çizgiyle ayrılan satırlar |

## Siteye özgü olanlar

- **Yazı tipi:** Schibsted Grotesk, dosyası sitede durur, Google'a istek gitmez. JetBrains Mono yalnızca gerçek kodda kullanılır.
- **Renk:** bütün sayfa koyu zeminde kalır. Mavi yalnızca sıradaki etkinlik, düğmeler ve bağlantılar için.
- **Bilgi önce:** ilk ekranda ne olduğumuz ve bir sonraki buluşma okunur.

## Yapmadıklarımız

- Uydurma üye sayısı, sahte yorum, sahte çevrimiçi sayacı yok.
- Her bölümün üstünde küçük etiket, simgeli üç kutu, renk geçişi, parlayan arka plan yok.
- Dekor için terminal, kayan yazı ya da konfeti yok.
- Örnek içerik varsa altında "örnek" yazar.

## Metin dili

"Sen" diye konuş, kısa ve somut yaz. "Geleceği kodluyoruz" yerine "Bir hafta sonunda proje çıkarıyoruz." Henüz olmayan bir şeyi varmış gibi anlatma.

## Ekran boyları

320 pikselden 1920 piksele kadar yatay kayma olmamalı, dokunulan her şey en az 44 piksel yüksek olmalı.

## Sıradaki tasarım işi

Etkinliklerden gerçek fotoğraflar. Sitede insan yüzü olması hiçbir çizimin yapamayacağı kadar iş görür. Fotoğraftaki kişilerden izin alınmalı.
