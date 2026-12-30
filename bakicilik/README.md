# Bakıcılık · Deniz Bahçesi

WebGL 2 destekli bir tarayıcıda `/bakicilik/` adresini aç. Yavru foka ad ver, karakterini seç, besle, yıka ve top oynat. İstersen bir kedi ve başka foklar da sahiplenebilirsin. Oyunun üç boyutlu sahnesi yerel Three.js r169 paketini kullanır.

## Kayıtlar ve ziyaretler

- Ayarlar boşken **Yerel oyun** çalışır. İlerleme ve ziyaret bağlantısı bu tarayıcıya özeldir. Tarayıcı verilerini silmek yerel çiftlikleri de siler.
- **Ortak çiftlik** için ayrı bir ücretsiz Supabase projesi gerekir. Aşağıdaki kurulumu tamamladıktan sonra yeni çiftlikler çevrimiçi oluşturulur. Mevcut yerel kayıtlar ve kısa bağlantıları korunur.
- Bir yerel çiftliğin kartından **Çevrimiçi kopya oluştur** seçeneğini kullanabilirsin. Onay verdiğinde o andaki ilerleme 20 karakterli yeni bir kodla kopyalanır. Eski kayıt ayrı kalır. Kendiliğinden veri aktarılmaz.
- Ziyaret bağlantısına sahip olanlar çiftlik ve hayvan adlarını, bakımı, envanteri, aksesuarları ve ilerlemeyi görebilir. Kişisel bilgi yazma. Başka bir cihazında yönetim için ziyaret bağlantısını aç, sol üstten çiftlik kartına dön ve özel sahiplik anahtarını gir. Bu anahtarı başka oyuncularla paylaşma. Karakter seçimi cihaz başına saklanır.
- Görünür oyun her beş saniyede bir değişiklikleri kontrol eder. Eski sürüm güncel kaydı ezemez. Çakışma bildirimi alırsan son durum yüklendikten sonra işlemi tekrarla. Bağlantı koptuğunda son görünen durum korunur. Sunucu onayı olmadan işlem kaydedilmiş sayılmaz. Kayıt farklı bir yerel çiftliğe yönlendirilmez.

## Kurulum

1. Oyuna ayrılmış Supabase projesinin SQL Editor ekranında `schema.sql` dosyasını çalıştır. Önceki kimlik tablosu korunur. Özel `bakicilik_private` şemasını Data API listesine ekleme. API üzerinden yalnızca `public.bakicilik_sync` çağrısı gerekir.
2. `config.js` içinde proje adresini ve yalnızca `sb_publishable_` ile başlayan genel anahtarı ayarla. Gizli anahtarları, bağlantı dizelerini ve sahiplik anahtarlarını depoya koyma.
3. İki bağımsız tarayıcıda bir yeni çiftliği ve başka bir kodu dene. İlkinde yapılan değişiklikleri ikinci tarayıcıda kontrol et. Kod tek başına düzenleme yetkisi vermez.

Yeni kodlar Web Crypto ile rastgele seçilen 100 bit içerir. Sahiplik anahtarı 256 bit uzunluğundadır ve veritabanında özeti saklanır. RLS açık, tablodan toplu okuma ve doğrudan yazma kapalıdır. Eski kimliklerin kısa kodları yeni ziyaret kodları kadar güçlü değildir. Bu küçük arkadaş oyunu için hazırlanmış kurulumda üretim ölçeğinde istek sınırlama yoktur. Genel dağıtım öncesinde proje kotalarını ve kötüye kullanım önlemlerini gözden geçir.
