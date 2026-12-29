# Bakıcılık · v0.1

Bu klasör sadece çiftlik kimliği, giriş ve ziyaret temeli. Hayvan ve bakım mekaniği henüz yok.

## Durum
- Varsayılan mod açıkça etiketlenmiş **yerel önizleme**: kayıtlar aynı tarayıcıda kalır; başka cihazdan ziyaret edilemez.
- GitHub Pages yalnızca statik dosya barındırır. Gerçek cihazlar arası kullanım için veritabanının bağlanması gerekir.
- 6 rastgele karakter (A–Z, 2–9, I/O hariç), büyük/küçük harf duyarsız ziyaret, ayrı çiftlikler; ziyaret bağlantısı örneği `https://tanerberkbayirli.github.io/bakicilik/#WASD82`. Bu örnek kodun kayıtlı olduğu anlamına gelmez.

## Gerçek sunucu bağlantısı
1. [Supabase](https://supabase.com/) üzerinde ayrı bir ücretsiz proje oluştur. Mevcut başka uygulamanın veritabanını kullanma.
2. SQL Editor'da bu klasördeki `schema.sql` dosyasını çalıştır. Tablo doğrudan API'ye açık değildir; yalnızca dört kısıtlı RPC fonksiyonu kullanılır.
3. Project URL ve API Keys bölümündeki **Publishable key** değerini `config.js` dosyasına koyup GitHub'a kaydet. Örnek: `window.BAKICILIK_CONFIG = { url: "https://project-id.supabase.co", publishableKey: "sb_publishable_..." };`. Secret/service_role anahtarını asla burada kullanma.
4. Sayfayı yenile: rozet "Bulut bağlantısı" olmalı. Bağlantı başarısızsa hata açıkça gösterilir; kayıtlar sessizce yerel moda geçirilmez.
5. Bir çiftlik aç, ziyaret linkini kopyala ve ayrı bir gizli pencere/cihazdan aç. Aynı çiftlik adı ve kodu görünür ama misafir değiştiremez. Sahibinin özel 64 karakterlik anahtarıyla diğer cihazdan yönetim erişimi alınabilir. Anahtarı paylaşma veya ziyaret linkine ekleme. Yanlış anahtar ile değiştirme isteği reddedilir.

Yerel veriler buluta aktarılmaz; ayrı depolama alanları kullanılır. Gerçek sunucu bağlantısı kurulduğunda iki farklı cihazla test edilmelidir.

## Güvenlik
Kod bir ziyaret kimliğidir, kimlik doğrulama bilgisi değildir. Her çiftlik için Web Crypto tarafından üretilen bağımsız 256 bit sahiplik anahtarı saklanır; veritabanına sadece SHA-256 özeti kaydedilir. Anahtar kaybolursa bu sürümde hesap/kurtarma servisi yoktur. Sahiplik kontrolü sunucuda yapılır; yalnızca ziyaret koduyla düzenleme yapılamaz. Çiftlik adı halka açık kabul edilir, kişisel bilgi koyma. Küresel bir kod dizini yoktur ancak kodlar tahmin edilebilir; gizli alan olarak tasarlanmamıştır. Halka açık büyük ölçekli dağıtımdan önce oluşturma/arama için sunucu tarafı hız limiti veya bot koruması eklenmelidir.

Kaynak: [Supabase fiyatlandırma](https://supabase.com/pricing), [API anahtarları](https://supabase.com/docs/guides/getting-started/api-keys), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).
