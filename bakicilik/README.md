# Bakıcılık · Deniz Bahçesi

WebGL 2 destekli bir tarayıcıda `/bakicilik/` adresini aç. Karakterini seç, adaya girişten sonra yavru foka ad ver, besle, yıka ve top oynat. İstersen bir kedi ve başka foklar da sahiplenebilirsin. Oyunun üç boyutlu sahnesi yerel Three.js r169 paketini kullanır.

## Kayıtlar ve ziyaretler

- Ayarlar boşken **Yerel oyun** çalışır. İlerleme ve ziyaret bağlantısı bu tarayıcıya özeldir. Tarayıcı verilerini silmek yerel çiftlikleri de siler.
- **Ortak çiftlik** için ayrı bir ücretsiz Supabase projesi gerekir. Aşağıdaki kurulumu tamamladıktan sonra yeni çiftlikler çevrimiçi oluşturulur. Mevcut yerel kayıtlar ve kısa bağlantıları korunur.
- Bir yerel çiftliğin kartından **Çevrimiçi kopya oluştur** seçeneğini kullanabilirsin. Onay verdiğinde o andaki ilerleme 20 karakterli yeni bir kodla kopyalanır. Eski kayıt ayrı kalır. Kendiliğinden veri aktarılmaz.
- Ziyaret bağlantısına sahip olanlar çiftlik ve hayvan adlarını, bakımı, envanteri, aksesuarları ve ilerlemeyi görebilir. Kişisel bilgi yazma. Başka bir cihazında yönetim için ziyaret bağlantısını aç, sol üstten çiftlik kartına dön ve özel sahiplik anahtarını gir. Bu anahtarı başka oyuncularla paylaşma. Karakter seçimi cihaz başına saklanır.
- **Birlikte bakımı aç** seçeneği yeni ortak çiftliklerde başlangıçta kapalıdır. Sahibi etkinleştirirse ziyaret kodunu bilen herkes besleyebilir, yıkayabilir, sevebilir, dinlendirebilir ve top oynayabilir. İzni kapatmak için aynı karta dön. Alışveriş, isim değişikliği ve sahiplenme yetkisi sahibinde kalır. Aynı hayvana altı saniyede farklı cihazlardan tamamlayıcı bakım yapmak 20 ek PP ve bağ deneyimi verir.
- Görünür oyun her beş saniyede bir değişiklikleri kontrol eder. Eski sürüm güncel kaydı ezemez. Çakışma bildirimi alırsan son durum yüklendikten sonra işlemi tekrarla. Bağlantı koptuğunda son görünen durum korunur. Sunucu onayı olmadan işlem kaydedilmiş sayılmaz. Kayıt farklı bir yerel çiftliğe yönlendirilmez.

### Arkadaşlarla oynarken

- Birlikte bakım açıksa oyuncular haritadan hediyeye en çok 120 karakterlik bir not ekleyebilir. Adadaki başka bir tarayıcı hediyeyi açabilir. Not açılınca tüm oda okuyabilir. Henüz açılmamış 24 hediyeye ve en son açılan 20 hediyeye yer var. Birlikte bakım kapatıldığında hediyeler ve notlar silinir. Odaya tekrar izin verildiğinde aynı ziyaret kodunu bilenler yeniden katılabilir.
- Karakterin görünüşü ve ada üzerindeki konumu oda arkadaşlarınla paylaşılır. Herkesin kamerası, fotoğrafları ve harita keşifleri kendine aittir. Bunlar cihazlar arasında taşınmaz.
- Açık bir ortak adada bağlantı kesilirse 48 temel bakıma kadar işlem bu tarayıcıda sıraya alınır. Yedi gün içinde aynı adayı çevrimiçi açınca sunucu geçerli işlemleri birer kez uygular. Bekleyen misafir işlemleri izin kaldırılınca geçersiz olur. Hediye, alışveriş ve ilk bağlantı için internet gerekir.
- Haritadan bir kıyı durağı seç. Karakterin oraya yürüyünce haritada küçük bir işaret belirir. Hiçbir durak zorunlu değildir.

## Kulüp ve kayıt yedeği

Pati Puanı eski yıldız bakiyesini kullanır. Temel bakım ücretsizdir. Aynı bakım on saniye boyunca yeniden puan kazandırmaz. Balık, yosun ve mama tanesi ile mutfakta ikram hazırla. Fok Halkası, Yün Çekme ve Saklambaç Feneri oyunlarında sırayla aynı ekranda oynayabilirsin. Albümündeki fotoğraflar bu tarayıcıda kalır.

Çiftlik kartında **İlerlemeyi yedekle** bölümünden oyun kaydını indirebilirsin. Ana sayfadan yüklenen her yedek ayrı bir yerel çiftlik oluşturur. Kopya eski çiftliği değiştirmez. Sahiplik anahtarı ve fotoğraflar dışa aktarılmaz. Yerel kayıttaki v1 şeması saklanır. Sürüm 2 yedek zarfı ilk ham kaydı ve son geçerli kopyayı ayrı tutar.

## Kurulum

1. Oyuna ayrılmış Supabase projesinin SQL Editor ekranında `schema.sql` dosyasını çalıştır. Önceki kimlik tablosu korunur. Özel `bakicilik_private` şemasını Data API listesine ekleme. API üzerinden yalnızca `public.bakicilik_sync` çağrısı gerekir.
2. `config.js` içinde proje adresini ve yalnızca `sb_publishable_` ile başlayan genel anahtarı ayarla. Gizli anahtarları, bağlantı dizelerini ve sahiplik anahtarlarını depoya koyma.
3. İki bağımsız tarayıcıda bir yeni çiftliği ve başka bir kodu dene. İlkinde yapılan değişiklikleri ikinci tarayıcıda kontrol et. Sahibi birlikte bakımı açana kadar ziyaretçi yalnızca görüntüleyebilir.

Yeni kodlar Web Crypto ile rastgele seçilen 100 bit içerir. Sahiplik anahtarı 256 bit uzunluğundadır ve veritabanında özeti saklanır. RLS açık, tablodan toplu okuma ve doğrudan yazma kapalıdır. Eski kimliklerin kısa kodları yeni ziyaret kodları kadar güçlü değildir. Bu küçük arkadaş oyunu için hazırlanmış kurulumda üretim ölçeğinde istek sınırlama yoktur. Genel dağıtım öncesinde proje kotalarını ve kötüye kullanım önlemlerini gözden geçir.
