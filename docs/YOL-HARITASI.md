# Yol haritası

25 Aralık 2026 tarihli plan PDF'inin güncel hali. Faz 0 ve 1'in numaraları PDF ile aynı. Faz 2'den sonrası DevFeed'e göre yeniden yazıldı, numaralar birebir tutmaz.

## Ne değişti?

DevFeed'de üyelik, etkinlik sohbeti, akış, ilanlar, mesajlar ve moderasyon zaten yazılmış. Bunları sitede ikinci kez yapmıyoruz.

- **Site:** herkese açık yüz. Tanıtım, etkinlik duyurusu, hackathon, projeler, blog.
- **DevFeed:** üyelerin yeri. Giriş, sohbet, ilan, mesaj, yönetim.
- **Ortak nokta:** DevFeed'in Supabase projesi. İkinci bir veritabanı açılmaz.

## Faz 0 · Devralma ve temizlik

- [ ] 0.1 Organizasyonda en az iki Owner, geliştiricilere yazma yetkisi
- [ ] 0.2 Ayrılan üyenin erişiminin gözden geçirilmesi
- [ ] 0.3 Lisans kararı (bu repo ve DevFeed; DevFeed'deki LICENSE dosyası Expo şablonundan kalmış)
- [ ] 0.4 AI Builders Meetup 2 için kayıt formu (adresi `kayit` alanına yazılacak)
- [x] 0.5 Örnek üye, sayı, sponsor ve etkinliklerin kaldırılması
- [ ] AI Builders Meetup 2 için gün, yer ve konuşmacılar
- [x] 0.6 Ölü bağlantıların kaldırılması
- [x] 0.6 Instagram hesabının eklenmesi
- [x] 0.7 `npx create-dtc-hack` komutunun kaldırılması
- [x] 0.8 Biten etkinliklerin listeden kendiliğinden düşmesi

## Faz 1 · Canlıya alma

- [x] 1.1 404 sayfasının her adreste çalışması
- [ ] 1.2 İlk yayın: şimdilik GitHub Pages, alan adı alınınca Netlify ya da Cloudflare
- [ ] 1.3 `main` dalının korumaya alınması
- [ ] 1.4 Eski GitHub Pages adresinin yeni siteye yönlendirilmesi
- [x] 1.5 PNG paylaşım görseli, robots.txt, sitemap
- [x] 1.6 Güvenlik başlıkları ve CSP

## Faz 2 · DevFeed ile bağlantı

- [x] 2.1 Astro'ya geçiş ve yeni tasarım
- [ ] 2.2 DevFeed'in Supabase projesinin açılması
- [ ] 2.3 DevFeed'in web sürümünün yayına alınması, sitede "Giriş yap" düğmesinin açılması
- [ ] 2.4 Blog: DevFeed'de yayınlanan yazıların sitede gösterilmesi (`get_blog_posts` girişsiz de okunabiliyor)
- [ ] 2.5 Etkinlikler: DevFeed'de girilen etkinliğin sitede görünmesi. Bugün etkinlikleri yalnızca üyeler okuyabiliyor; Esra'nın girişsiz okunabilen, yalnızca başlık, zaman ve yer döndüren bir fonksiyon eklemesi gerekiyor. Bitiş saati ve tür alanları da yok.
- [ ] 2.6 KVKK metinleri: DevFeed'de taslağı var, üç boşluğu dolacak ve hukukçu bakacak
- [x] 2.7 Kullanıcı girdisinin HTML olarak basılması (yeni sitede kullanıcı girdisi yok)
- [x] 2.9 GitHub Actions: tipler, derleme, bağlantı kontrolü
- [ ] 2.10 Veritabanı yedeği (özel repoya) ve uyanık tutma

## Faz 3 · DevFeed'e taşınanlar

Duvar, üye paneli, takım ilanları, moderasyon ve yönetim ekranı DevFeed'de var. Eski sitede olup DevFeed'de olmayanlar: XP ve rozet, anket, kontenjan ve bekleme listesi, proje teslimi. Gerçekten istenirse DevFeed'de konuşulacak.

- [ ] 3.5 Projeler sayfasının GitHub'dan kendiliğinden güncellenmesi

## Faz 4 · Alan adı, Cloudflare ve e-posta

DevFeed'de kayıt onayı ve şifre sıfırlama e-posta istiyor. Bu yüzden **alan adı ve e-posta hizmeti, DevFeed'i üyelere açmadan önce gerekli**; PDF'teki sıradan öne alındı.

- [ ] 4.1 Alan adı (site ana adreste, DevFeed `uygulama.` alt adresinde; tek girişle ikisinin de açılması için bu gerekli)
- [ ] 4.2 Cloudflare'e geçiş
- [ ] 4.3 E-posta hizmeti ve SPF/DKIM/DMARC
- [ ] 4.4 Bülten aboneliği

## Faz 5 · Sonra

- [ ] 5.1 Bildirimler
- [ ] 5.2 İngilizce sürüm
- [ ] 5.3 Erişilebilirlik ve performans denetimi
