# Bakıcılık · Deniz Bahçesi

WebGL 2 destekli bir tarayıcıda `/bakicilik/` adresini aç. Karakterini seç, adaya girişten sonra yavru foka ad ver, besle, yıka ve top oynat. İstersen bir kedi ve başka foklar da sahiplenebilirsin. Oyunun üç boyutlu sahnesi yerel Three.js r169 paketini kullanır.

## Kayıtlar ve çok oyunculu ziyaretler

- `config.js` boşken **Yerel oyun (çevrimdışı)** çalışır. İlerleme ve bağlantı yalnızca bu tarayıcıya özeldir; gerçek bir Supabase arka ucu kurulmadan çevrimiçi senkronizasyon çalışmaz.
- **Gerçek çok oyunculu ziyaret** için ücretsiz bir Supabase projesi (veya yerel test arka ucu) gerekir. Kurulum sonrası her oyuncu kendi çiftliğini ve 20 karakterli paylaşım kodunu oluşturur; mevcut yerel kayıtlar silinmez ve korunur.
- Bir yerel çiftliğin kartından **Çevrimiçi kopya oluştur** seçeneğini kullanabilirsin. Yalnızca açık onay verdiğinde o anki ilerleme yeni bir 20 karakterli paylaşım koduyla kopyalanır; eski yerel kayıt ayrı kalır ve silinmez.
- **Paylaşım kodu tek başına yazma yetkisi vermez:** Arkadaşının paylaşım kodunu girerek ayrı çiftliğini ziyaret edebilir, haritadan veya üst menüden **Kendi çiftliğime dön** ile kendi çiftliğine dönebilirsin. Aynı çiftlikteki iki tarayıcı/cihaz konum ve seçilen karakteri (stabil avatar ID ile) gerçek zamanlı görür.
- **Bakım yetkisi (sahip onayı veya ayrı davet):** Ziyaretçi bakım yapabilmek için ya **Bakım izni iste** gönderip çiftlik sahibinin onayını alır ya da sahibinin oluşturduğu **24 saatlik ayrı bakım davet bağlantısını** (`#KOD?invite=...`) kullanır. Sahip misafir izinlerini tek tek kaldırabilir veya **Birlikte bakımı kapat** ile tüm davet ve izinleri iptal edebilir. Alışveriş, isim değişikliği ve sahiplenme yetkisi daima sahibinde kalır.
- **Gerçek zamanlı eşleşme ve çevrimdışı koruma:** Supabase Realtime WebSocket Broadcast kanalı üzerinden konum, karakter ve bakım bildirimleri anlık iletilir; WebSocket kapalıysa otomatik hızlı HTTP `presence` + revizyon kontrolü devreye girer. Tüm yazma işlemleri sunucu satır kilidi (`FOR UPDATE`), monoton `revision` çakışma kontrolü ve `request` UUID tekrar iletim/idempotency ile korunur. Bağlantı koparsa son onaylı durum korunur, 48 temel bakıma kadar kuyruğa alınır ve bağlantı gelince her işlem en fazla bir kez uygulanır.

### Arkadaşlarla oynarken

- Onaylı birlikte bakım açıksa oyuncular haritadan hediyeye en çok 120 karakterlik bir not ekleyebilir. Henüz açılmamış 24 ve son açılan 20 hediye saklanır. Birlikte bakım kapatıldığında hediyeler, aktif davetler ve misafir onayları sıfırlanır.
- Karakter seçimi cihaz başına (stabil `avatarId` ile) saklanır; başka bir çiftliği ziyaret ederken seçtiğin karakterin korunur. Kamera, fotoğraflar ve harita keşifleri yalnızca kendi tarayıcında kalır.

## Kulüp ve kayıt yedeği

Pati Puanı eski yıldız bakiyesini kullanır. Temel bakım ücretsizdir. Aynı bakım on saniye boyunca yeniden puan kazandırmaz. Balık, yosun ve mama tanesi ile mutfakta ikram hazırla.

Çiftlik kartında **İlerlemeyi yedekle** bölümünden oyun kaydını indirebilirsin. Ana sayfadan yüklenen her yedek ayrı bir yerel çiftlik oluşturur; eski çiftliği değiştirmez. Sahiplik anahtarı ve fotoğraflar dışa aktarılmaz.

## Canlı Supabase kurulumu

1. Kendi ücretsiz Supabase hesabında oyuna ayrılmış bir proje oluştur (yeni ücretli hizmet gerekmez).
2. Supabase Dashboard → **SQL Editor** ekranında `bakicilik/schema.sql` dosyasını çalıştır. Mevcut `farms` kayıtları silinmeden v2.2 tabloları (`memberships`, `invites`) ve RLS kuralları eklenir. `bakicilik_private` şemasını Data API listesine **ekleme**; yalnızca `public.bakicilik_sync` RPC erişilebilir olmalıdır.
3. Supabase Dashboard → **Settings → API** ekranından proje HTTPS adresini (`https://<proje>.supabase.co`) ve **yalnızca** `sb_publishable_` ile başlayan genel anahtarı `bakicilik/config.js` dosyasına yaz. Gizli sunucu anahtarlarını (`sb_secret_` / `service_role`) ve sahiplik anahtarlarını kesinlikle depoya veya istemciye koyma.
4. Supabase Realtime Broadcast özelliğinin projede açık olduğundan emin ol (kapalıysa istemci otomatik olarak HTTP `presence` + revizyon senkronizasyonuna düşer).
5. İki bağımsız tarayıcıda test et: Her tarayıcıda ayrı çiftlik oluştur, ikinciden ilkinin paylaşım koduyla ziyaret et, konum/avatar eşleşmesini, sahip onayından önce bakım reddini, onay sonrası canlı bakım/ilerleme eşleşmesini ve **Kendi çiftliğime dön** akışını doğrula.

## Yerel doğrulama ve testler

```bash
# Birim + güvenlik/RLS/çakışma/idempotency testleri
node bakicilik/tests/unit-sync.test.js

# İki bağımsız tarayıcıda gerçek uçtan uca (Playwright) doğrulama
python3 bakicilik/tests/e2e-two-browsers.py
```

Yerel test arka ucu (`bakicilik/tests/test-backend.js`) yalnızca geliştirme/doğrulama amaçlıdır; üretimde gerçek Supabase projesi kullanılmalıdır.
