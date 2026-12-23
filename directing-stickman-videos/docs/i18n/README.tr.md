[🇺🇸 EN](../../README.md) · [🇨🇳 简中](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇫🇷 FR](README.fr.md) · [🇧🇷 PT-BR](README.pt-BR.md) · [**🇹🇷 TR**](README.tr.md) · [🇮🇩 ID](README.id.md) · [🇪🇸 ES](README.es.md)

# 🎬 Stickman Video Director

Yüzsüz kanallar için otomatik çöp adam animasyonu: yapay zekâ ajanına tek mesaj → senaryoyu ve önizlemeyi onaylayın → senaryo, seslendirme, altyazı ve sesiyle bitmiş video, kanıtlanmış 20 stilden biriyle. Claude Code ve Codex için tasarlandı; dosya okuyup yazabilen ve terminalde komut çalıştırabilen diğer ajanlar da kullanabilir, ancak sonuçlar model becerisine ve araç yapılandırmasına göre değişir — güçlü kodlama becerisi örneklere en yakın sonucu verir. Karmaşık After Effects kurgusu yok; Skill'in kendisinde aylık SaaS ücreti yok.

Upstream: [github.com/doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director) · [X'te rehber](https://x.com/AveryRunsAI/status/2124444676937621723) · MIT lisansı (aşağıda). Diğer dil baskıları bu klasördedir (`docs/i18n/`; EN `../../README.md`). Bu kurulu kopyada stile özel çalıştırılan talimatlar `../../SKILL.md` ve `../../references/` altındadır; bu README genel bakış ve stil dizinidir. Örnek GIF/video bağlantıları ve sponsor/yol haritası ayrıntıları aşağıdaki Detail Files içindedir.

<a id="creation-modes"></a>

## İki video üretim modu

Bir fikir, makale, web bağlantısı veya tamamlanmış senaryoyla başlayın. Her iki mod da kısa ve uzun videoyu, yatay `16:9` veya dikey `9:16` formatı destekler; altyazı, anlatım, arka plan müziği ve ses efektleri seçilen stilin kurallarına göre ayarlanır.

### A · Model Engine

İstemler ve sahne planları video üretim modeline verilir; model akıcı klipleri doğrudan üretir: doğal hareket, sinematik ışık, canlı dinamizm. Video üretim kaynaklarına (Google Flow, uygun fiyatlı API'ler veya yerel modeller) erişimi olup görsel açıdan çarpıcı kısa içeriğe odaklanan üreticiler için.

- Akış: senaryoyu ve stili onaylayın, sahne istemlerini alıp kendiniz üretin; ya da ajanın yerleşik tarayıcıyla klip üretmesini, sahneleri birleştirmesini, altyazı ve sesi hazırlamasını isteyin. Önce düşük çözünürlükte deneme yapılır; üretilen klip kurgu için kaynak görüntüdür, bitmiş videodaki tek planla bire bir eşleşmesi gerekmez — süreyi hikâyeye ve modelin olanaklarına göre belirleyip klipleri kırpın, bölün, birleştirin.
- Çıktı: sahne planı senaryosu + sahne istemleri + (tam video dosyası).
- Maliyet: video modeli kredisi/puanı tüketir; uzun videoda maliyet ve yeniden üretim yükü belirgin artar.
- Mevcut A örnekleri [Google Flow](https://flow.google.com/) ile hazırlandı; başka platform da seçilebilir. Otomatik üretimi ajana bırakmadan önce hesabın açık ve kullanılabilir kredinin olduğundan emin olun.
- Karakter tutarlılığı metinden videoya dayanır: saç, kıyafet gibi özellikler yalnızca metinle tutarlı üretilemiyorsa bir çöp adam karakter referans görseli ekleyip sonraki kliplerde de kullanın.

### B · Code Engine

Katmanlı görsel varlıklar üretilir; kod animasyonu, kompozisyonu ve yerel render'ı yapar: yeniden kullanılabilir varlıklarla tutarlı karakterler, zaman çizelgesinde hassas ritim ve yerleşim, kolay yerel ince ayar. Kullanılmayan Codex/Claude Code kotasını değerlendirip video modeli kredisine ek ödeme yapmak istemeyenler için.

- Akış: senaryoyu ve 20 saniyelik sesli örneği onaylayın; ajan varlık hazırlığını, kodlamayı, animasyonu, altyazıyı, sesi ve yerel render'ı otomatik tamamlayıp önizlemeyi sunar. Görüntü veya sesten memnun kalmazsanız yalnızca ilgili bölüm düzeltilir, onaylanan kısımlar korunur.
- Çıktı: katmanlı varlık kütüphanesi (karakterler/sahneler/nesneler) + tam video dosyası.
- Maliyet: video modeli kredisi gerekmez; mevcut ajan kotası ve temel görsel/TTS araçlarıyla yerelde render edilir.
- Mevcut B örneklerinin tamamı Codex ile hazırlandı: görseller yerleşik `gpt-image-2` ile üretilir, katmanlı animasyon kodla kontrol edilir. Başka ajana bırakmadan önce dosya okuma/yazma, terminal ve gerekli araçların yapılandırıldığından emin olun. Örneklerdeki Bodi, Fola, Brian, Claire ve The Pharaoh 3 adları o videolardaki sentetik seslerdir; dilediğiniz sesi seçebilirsiniz.

<a id="quick-start"></a>

## 🧭 Başlarken

### Step 1: Skill'i kurun

İlk kullanımda gerekli yapılandırma kontrol edilir; eksikler ve nasıl tamamlanacağı adım adım açıklanır. Şu metni AI asistanınıza gönderin:

```text
Bu Skill'i kurmama yardım et:
https://github.com/doorlessai/stickman-video-director

Kurulum tamamlandığında SKILL.md dosyasını oku ve hazır olduğunu söyle.
```

Terminali tercih ediyorsanız veya kurulum zaman aşımına uğrarsa [manuel kurulum kılavuzuna](../../skills/directing-stickman-videos/references/installation-troubleshooting.md) bakın.

### Step 2: Stili ve modu seçin

<a id="director-start"></a>

A · Model Engine:

```text
Model Engine'i (A modu) kullanarak aşağıdaki konuyu/metni bir çöp adam videosuna dönüştür:
[Konuyu yaz, metni yapıştır veya fikrini doğrudan anlat]

Gereksinimler: Yatay 16:9, A3 “Tarih Öncesi Mağara” stili; önce 30 saniye hazırla.

Önce hikâye yapısını, ses tasarımı yönünü ve çekim planını sun;
onayımdan sonra her sahne için bağımsız kullanılabilen video üretim istemlerini ver.
```

<a id="autopilot-start"></a>

B · Code Engine:

```text
Code Engine'i (B modu) kullanarak aşağıdaki konuyu/makaleyi ilgi çekici bir çöp adam videosuna dönüştür:
[Uzun bir metin, haber veya bağlantı yapıştır ya da konu isteğini anlat]

Gereksinimler: Yatay 16:9, 8 dakika, B1 “Minimal Çizgi Sanatı” stili; anlatım, altyazı ve ses efektlerini ekle.

Önce yerel görsel üretim ve video birleştirme ortamını kontrol et; tam senaryoyu ve ilk 20 saniyelik sesli örneği hazırla;
onayımdan sonra tüm görsel öğelerin hazırlanmasını, kodlamayı ve yerel render işlemini otomatik tamamlayarak videonun tamamını teslim et.
```

### Step 3: Kapak ve yayın metinleri

Video onaylandığında [kapak ve yayın paketine](#thumbnail-publishing-kit) mod değiştirmeden veya yeniden yapılandırmadan devam edebilirsiniz:

```text
Az önceki video için, onaylanan görsel stili koruyarak kapak ve yayın metinleri oluştur.
```

<a id="style-gallery"></a>

## Stil dizini

Her stilin tam açıklaması, örnek başlıkları, önizleme GIF'leri ve örnek video bağlantıları Detail Files içindeki galeridedir.

<a id="a-styles"></a>

### A · Model Engine stilleri

- <a id="a1"></a>**A1 Klasik Siyah Beyaz** — beyaz üstüne siyah veya tersi, az sayıda canlı vurgu rengi; bilim, psikoloji, kişisel gelişim, iş ve görsel benzetmeli kavramlar. Alt türler: A1.1 beyaz zemin, A1.2 siyah zemin.
- <a id="a2"></a>**A2 Modern ve Renkli** — kırmızı bere, sarı tişörtle tanınan karakter; A2.1 Minimalist Teknoloji (beyaz alan, cam arayüzler) ve A2.2 Renkli Hikâye (derinlikli mekânlar, sinematik ışık); yapay zekâ araçları, teknoloji, rehberler, gelişim, macera.
- <a id="a3"></a>**A3 Tarih Öncesi Mağara** — ham çizgiler, toprak tonları, büyük tepkiler; iş hicvi, insan doğası, kara mizah, fabllar, çocuklar için İngilizce hikâyeler.
- <a id="a4"></a>**A4 İç Isıtan Hikâyeler** — renkli gündelik mekânlar, yumuşak ışık, ölçülü jestler; ilişkiler, duygular, alışkanlıklar, kaygı ve yorgunluğu da kabul eden sıcak hikâyeler.
- <a id="style-5"></a><a id="a5"></a>**A5 Tarihi Çizgi Film** — beyaz yuvarlak başlar, renkli dönem mekânları, kostüm ve mimari zamanı kurar; dünya tarihi, uygarlıklar, geçmişte gündelik yaşam. Stil ve istem katkısı: Lawal Ridwan / @leksautomate.
- <a id="a6"></a>**A6 Amber Noir** — turuncu kapüşonlu figür, kehribar ışık, koyu mor gölgeler, katmanlı şehirler; varsayımlar, modern fabllar, psikoloji, ters köşeler.
- <a id="a7"></a>**A7 Rubber Hose Animation** — ince çizgili gövde, esnek uzuvlar, retro dekorlar, adaçayı yeşili/fildişi/soluk kırmızı; absürt komedi, gündelik aksilikler, sürpriz sonlar, müzik odaklı kısa filmler.
- <a id="a8"></a>**A8 Ghibli Esintili** — guaj fonlar, doygun renkler, belirgin güneş gölgeleri, düz renkli karakterler; gezi hikâyeleri, gündelik maceralar, meslek öyküleri, masallar.
- <a id="a9"></a>**A9 Voksel Sandbox** — küp kafalı karakter blok dünyada koşar, zıplar, düzenek çalıştırır; kısa maceralar, inşa bulmacaları, kurtarma ve oyun tarzı hikâyeler.
- <a id="a10"></a>**A10 Kâğıt Stop Motion** — kat kat kesilmiş kâğıt minyatür sahne, lifler/kesik kenarlar/katman gölgeleri görünür; diyalogsuz kısa filmler, nesne komedileri, sürprizli hikâyeler.

<a id="b-styles"></a>

### B · Code Engine stilleri

- <a id="b1"></a>**B1 Minimal Çizgi Sanatı** — beyaza yakın kâğıt, ifadeli yüzler, amaçlı başlıklar, mikro animasyon; açıklamalar, eğitim, psikoloji, gelişim, iş hikâyeleri, ürün tanıtımları.
- <a id="b2"></a>**B2 Renkli El Çizimi** — sıcak kâğıt, yumuşak renkler, fildişi altyazılar; gündelik psikoloji, uyku, alışkanlıklar, dikkat, gelişim.
- <a id="b3"></a>**B3 Retro TV Stili** — karanlıkta ışıldayan beyaz-gri karakterler, analog doku, tarama çizgileri; gündelik bilim, psikoloji, hayvan davranışı, kısa gizemler.
- <a id="b4"></a>**B4 Hayatta Kalma Gerilimi** — yuvarlak beyaz başlar, beyaz eldivenler, keskin ışık-gölge, ortam sesi gerilimi taşır; hayatta kalma kuralları, şehir efsaneleri, felaketten kaçış, ters köşeli gerilim.
- <a id="b5"></a>**B5 Karakterli Anlatım** — avatar sunucu köşede anlatır, çöp adamlar fikri sahneye çevirir (tanınmış karakterler için izin gerekir); dudak/ifadeler/altyazı sesi izler; bilgilendirici anlatım, gündelik psikoloji, popüler kültür, esprili yorum.
- <a id="b6"></a>**B6 Meme Story Animation** — abartılı meme ifadeleri, değişken mürekkep çizgileri, mat boyama; dikey formatta daha iyi; tuhaf tarih, dolandırıcılık hikâyeleri, absürt komedi, sürpriz sonlar.
- <a id="b7"></a>**B7 Piksel Tiyatrosu** — keskin pikseller, bulanık ölçekleme yok, retro tuş sesleri ve yanıp sönen yazı; seçim hikâyeleri, ironik hayat dersleri, kara mizah, oyun hissi taşıyan masallar.
- <a id="b8"></a>**B8 Yunan Mitolojisi** — ifadeli beyaz yüzler, ayırt edilen tanrılar, cel-shading; Yunan mitleri, efsaneler, güç/kader/zor seçim hikâyeleri.
- <a id="b9"></a>**B9 Whiteboard Animation** — temiz beyaz zemin, ince siyah çizgiler, tek satırlık gri el yazısı altyazı, şema çizgi çizgi büyür; bilgilendirici anlatım, psikoloji, süreçler, karşılaştırmalar. Örnek müziği: Tiptoes — Myuu (Nicolas Gasparini).
- <a id="b10"></a>**B10 Gündelik Yaşam** — yüzsüz beyaz dolgulu karakterler, soğuk gece ve sıcak yaşam atmosferleri, varsayılan anlatıcı yok, dikeyde daha iyi; alışkanlıklar, dikkat, erteleme, seçimler ve sonuçları.
- <a id="b11"></a>**B11 Yakında…** — yeni Code Engine stilleri hazırlanıyor.

<a id="thumbnail-publishing-kit"></a>

## 🖼️ Küçük Resim ve Yayınlama Kiti

Hem Model Engine hem Code Engine için entegre son dokunuş: onaylanan karaktere ve stile uygun görsel kancalar ve yayına hazır YouTube meta verileri. Konseptler güçlü görsel çelişki, net siluet ve mobilde okunaklı tipografiye dayanır; örnek görseller galeri dosyasındadır.

- **Küçük resim**: onaylanan karaktere, stile, palete ve temel çatışmaya uygun 1 yatay 16:9 kapak; uygun görsel aracı varsa ve ücretler onaylandıysa doğrudan üretilir.
- **5 başlık**: arama niyeti, merak boşlukları ve geniş kitle düşünülerek.
- **Açıklama ve SEO**: konu özeti, ilgili etiketler, son kurguya veya doğrulanmış zaman çizelgesine dayanan zaman damgaları.
- **Sabitlenmiş yorum kancası**: gerçek sohbeti teşvik eden, videoyla ilgili 1 soru.
- **Yayın öncesi kontrol listesi**: mobil güvenli alan, kontrast, içerik doğruluğu, materyal hakları inceleme durumu. Content-ID onayı veya para kazanma uygunluğu garanti edilmez.

Son video onaylandığında asistan bu isteğe bağlı paketi teklif eder; kabul edebilir veya video teslimini geciktirmeden atlayabilirsiniz. Doğrudan da isteyebilirsiniz:

```text
Bu video için Küçük Resim ve Yayınlama Kitini oluştur:
- Onaylanan görsel stile uygun 1 adet yatay 16:9 küçük resim görseli
- 5 YouTube başlığı seçeneği
- Açıklama, ilgili etiketler ve varsa doğrulanmış zaman damgaları
- Sabitlenmiş yorum için 1 etkileşim sorusu
- Bekleyen kontrolleri açıkça belirten yayın öncesi kontrol listesi
```

Görsel üretimi kullanılabilir araç ve ücret onayı gerektirir; araç yoksa asistan eksikliği açıklar ve metin paketini sunar. Onaylı senaryoya dayanan erken talepler taslak üretir, son kurgu kontrolleri beklemede kalır. Hiçbir içerik otomatik yüklenmez veya yayımlanmaz; kapağı indirip metni YouTube Studio veya TikTok'a kendiniz kopyalarsınız.

<a id="faq"></a>

## ❓ Sık sorulan sorular

**Gerçekten ücretsiz mi?** Skill ücretsizdir: MIT lisanslı açık kaynak, kişisel ve ticari projelerde kullanılabilir, abonelik yok. Bağladığınız hizmetlerin kendi maliyetleri vardır: ajan planınız (Codex/Claude Code), görsel/ses için üçüncü taraf API (Google Gemini, ElevenLabs gibi) ve A modunda Google Flow gibi platformların üretim kredileri.

**Karakter tutarlılığı?** B modunda karakter görselleri önceden üretilip sahnelerde yeniden kullanılır. A modunda karmaşık özellikler için referans görsel ekleyin (yukarıda).

**Hangi araçlar, belirli bir görsel modeli şart mı?** Örneklere yakın sonuç için A'da Google Flow, B'de Codex önerilir. Görsel modelini kendiniz seçebilirsiniz; Codex'in yerleşik aracıyla ayrı görsel API'si gerekmez, Claude Code gibi bir ajan kendi görsel/seslendirme araçlarınızla da çalışabilir. Tam videodan önce kısa sesli örnekle stil, altyazı ve sesi kontrol edin.

**Senaryosuz olur mu?** Evet: ham fikir, düşünce, haber bağlantısı veya tam blog yazısı verin. Yönetmen ana çatışmayı çıkarır, 3 saniyelik açılış yazar, hikâye ve çekimleri konuya, süreye ve stile göre düzenler; komedi zamanlaması ve seslendirme ipuçları ekler.

**Sıkıcı olmaması nasıl sağlanıyor?** 3 saniyelik açılış ilk cümleyi görülen bir görsel çelişkiye veya merak boşluğuna çevirir; soyut kavramlar görsel metafora dönüşür (kaygı küçülen hamster çarkı, tükenmişlik %1 pil); yapılandırılmış duraklamalar, tepki planları ve ses efekti ipuçları tempoyu kurar.

**YouTube/TikTok'ta para kazanılır mı?** Videoları kendiniz yayımlayıp para kazanmak için kullanabilirsiniz; her video kendi senaryosunu, temposunu ve sahnelemesini alır, hazır görüntü yeniden kullanılmaz. Yine de YouTube Partner Program veya TikTok Creator Rewards onayına kanalın bütününe bakarak platform karar verir: kendi fikir ve sesinizi ekleyin, düzenli yayın yapın, yapay zekâ içerik kurallarına uyun.

**Programlama bilgisi veya pahalı GPU gerekir mi?** Hayır. A çevrimiçi platformları kullanır, B'de ajan kodu yazar ve yerelde render alır; bilgisayar performansı hızı etkiler, belirleyici değildir.

## Güvenlik, ses kütüphanesi ve lisans

- Upstream'e göre Python, Node.js ve `ffmpeg` ile yerelde çalışır, telemetri yoktur; API anahtarları yalnızca ortam değişkenlerinden okunur ve yalnızca yapılandırıldığında `generativelanguage.googleapis.com`, `api.apimart.ai` veya `deeptimetoken.com` kullanılır. Makinece okunabilir özet: [resmî web özeti](https://doorlessai.github.io/stickman-video-director/) ve `../../llms.txt`.
- B ses kütüphanesi (`../../skills/directing-stickman-videos/references/b-audio-library.md`): 774 efekt/geçiş, 31 müzik ve 85 kısa jingle; lisanslı ve kullanıma hazır.
- [MIT Lisansı](https://github.com/doorlessai/stickman-video-director/blob/main/LICENSE): ücretsiz kullanabilir, değiştirebilir, dağıtabilir ve ticari yararlanabilirsiniz; projeyi veya önemli bölümünü dağıtırken telif ve lisans bildirimini koruyun. Üçüncü taraf müzik, ses efektleri ve varlıklar kendi lisans ve atıf şartlarına tabidir. Proje garanti olmaksızın “olduğu gibi” sunulur.

## Detail Files

- `../../README.tr-style-gallery.md` — Türkçe upstream galeri: kapak önizlemeleri, A1–A10 ve B1–B10 için tam stil açıklamaları, örnek başlık/açıklamaları, önizleme GIF'leri ve örnek video bağlantıları, artı küçük resim örnekleri. Stil seçimini örneklerden yaparken veya örnek/önizleme bağlantısı gerektiğinde `muse.read` ile açın.
- `../../README.tr-upstream-extras.md` — upstream API ortağı/sponsor teklifleri, yıldız yol haritası, planlanan stiller, topluluk bağlantıları, kardeş proje (Explainer Video) ve karşılaştırma tablosu. Oradaki fiyat ve teklifler doğrulanmamış upstream iddialarıdır; yalnızca kullanıcı sponsor, yol haritası, planlanan stil veya topluluğu sorduğunda `muse.read` ile açın.
