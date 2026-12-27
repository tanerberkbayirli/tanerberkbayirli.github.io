# AWS Certified AI Practitioner (AIF-C01) — Master Kaynakça, Araştırma Metodolojisi ve Kalite Güvence Protokolü (v2.2)

> **Tek Doğruluk Kaynağı (Single Source of Truth):** Bu hibrit belge, `AIF_C01_Master_AI_Tutor_Context.json` (**v2.1** — 5 Domain, 14 Task Statement, 16 Servis Karşılaştırması, 12 Ek Servis/Çerçeve, 96 Sözlük Terimi, 5 Resmi Formatta 66 Dengeli Soru) ve `Progress.json` dosyalarının **kanıt, araştırma metodolojisi, görsel karar ağacı, stres testi ve kaynakça katmanıdır**.
> **Hedef Okuyucu:** Hem sınava hazırlanan öğrenci hem de bu dosyaların yükleneceği tüm yapay zeka modelleri (ChatGPT, Claude, Gemini).

---

## Bölüm 1: Diğer AI Modelleri İçin Kullanım ve Doğrulama Protokolü

Bu dosya, `AIF_C01_Master_AI_Tutor_Context.json` (**v2.1**) ve `Progress.json` ile birlikte yüklendiğinde yapay zeka modeli aşağıdaki 4 kuralı eksiksiz uygulamalıdır:

1. **Varsayım Yapma, Kanıtla Doğrula:** Sınav tuzaklarını (`_difficulty_alert`), İngilizce eleme tetikleyicilerini (`_exam_english_keywords` / `en_triggers`) ve mimari sınırları genel ezberden değil, bu belgedeki **çapraz doğrulanmış kaynaklar (triangulation)** ve **6 perspektifli stres testi** bulgularına dayanarak öğret.
2. **Yapılandırılmış v2.1 Şemasını Aktif Kullan:** Her `task_statement` içinde bölünmüş 4 alanı (`definition_tr`, `mechanics_tr`, `use_and_antipattern_tr`, `exam_nuances_tr`) adım adım işle. `service_comparisons` (`COMP-01`–`COMP-16`), `supplemental_services_and_frameworks` (12 güncel servis ve çerçeve), `glossary_en_tr` (96 terim) ve 5 resmi sınav formatını (Multiple Choice, Multiple Response, Ordering, Matching, Case Study) kapsayan 66 soruluk `practice_questions` havuzunu aktif olarak entegre et.
3. **Güncellik Kontrolü ve Çeldirici Mantığı:** AWS AI servisleri (özellikle Amazon Bedrock, Amazon Nova, Amazon Q, SageMaker AI, AgentCore/MCP) hızla evrilir. Öğrenci güncel bir değişiklik sorduğunda Bölüm 3'teki **Boolean Arama Sorgu Şablonlarını** kullan; soru çözerken Bölüm 5'teki **Görsel Karar Ağaçları** ve **Hızlı Eleme Kuralları** ile yanlış şıkları (özellikle hayali servis tuzaklarını) tek tek eleyerek öğret.
4. **3 Seviyeli Kaynak Güvenilirlik Hiyerarşisine Uy:** Çelişen herhangi bir bilgiyle karşılaşıldığında her zaman aşağıdaki öncelik sırasını esas al:
   - **Seviye 1 (En Güvenilir — Resmi & Standartlar):** Resmi AWS dokümantasyonu, AIF-C01 Exam Guide (`aws.amazon.com`, `docs.aws.amazon.com`) ve uluslararası standart/güvenlik otoriteleri (`NIST AI RMF`, `ISO/IEC 42001`, `OWASP Top 10 for LLMs`, `EU AI Act`).
   - **Seviye 2 (Sınav Gerçekliği — Yüksek Kaliteli Senaryo & Aday Deneyimi):** Yakın tarihli sınavı geçmiş aday analizleri (`Reddit r/AWSCertifications`) ve senaryo/çeldirici odaklı deneme platformları (`Tutorials Dojo`, `AWS Skill Builder`).
   - **Seviye 3 (Destekleyici — Topluluk & Karşılaştırma Analizleri):** Mühendis blogları, karşılaştırma tabloları ve teknik eğitim platformları (`Medium`, `DEV.to`, `KodeKloud`, vb.).

---

## Bölüm 2: Uçtan Uca Mühendislik, Denetim ve Stres Testi Süreci

`AIF_C01_Master_AI_Tutor_Context.json` dosyasının ilk sürümünden **v2.1** üretim seviyesine taşınması 4 sistematik fazda gerçekleştirilmiştir:

1. **Faz 1 — Yapısal ve İçeriksel Denetim (v1.0 Audit):** Orijinal dosya programatik olarak ayrıştırıldı; bayt dağılımı, boşluk (whitespace) yükü (%11.73), tekrarlı bölümler (`additional_and_missing_services_detail` içindeki %100 çakışma), 47 güncel AIF-C01 teriminin kapsama oranı (28 eksik kavram), eksik sınav formatları ve kritik şık yanlılığı (C ve D şıklarının 0 kez doğru olması) tespit edildi.
2. **Faz 2 — 2025/2026 Güncel Web Araştırması ve Çapraz Doğrulama:** Resmi AWS AIF-C01 sınav rehberi, Amazon Bedrock fiyatlandırma/orkestrasyon dokümantasyonu, SageMaker çıkarım modları, Reddit `r/AWSCertifications`, Tutorials Dojo, NIST AI RMF, ISO/IEC 42001 ve OWASP LLM Top 10 kaynakları çapraz doğrulandı (triangulation).
3. **Faz 3 — JSON Şema Optimizasyonu ve İçerik Zenginleştirme (v2.0):** Monolitik `detailed_notes_tr` blokları 4 temiz alana bölündü; `service_comparisons` içindeki tekrarlı anahtar kelimeler kompakt `en_triggers` dizisine çevrildi (`COMP-15` ve `COMP-16` eklendi); %100 tekrarlı bölüm kaldırılarak `supplemental_services_and_frameworks` (12 öğe) oluşturuldu; şıklar A/B/C/D arasında eşitlendi; 4 eksik sınav formatında 18 yeni soru eklendi; 1-space girintileme ile boşluk yükü %6.83'e düşürüldü.
4. **Faz 4 — 6 Uzmanlık Perspektifli Stres Testi ve Otomatik Bütünlük Yaması (v2.1):** Üretilen v2.0 dosyası FinOps, Security Red-Team, Compliance/Responsible AI, MLOps/SRE, Business Stakeholder ve Exam-Trap Hunter bakış açılarıyla test edildi. Tespit edilen 6 kör nokta (output token ekonomisi, Shadow AI, Automation Bias/Sustainability, Shadow/Canary dağıtım, İş KPI'ları vs. teknik metrikler, Multi-class vs. Multi-label & Type I/II Error) ve şık yeniden eşlemesinden kaynaklanan 22 Türkçe ek/ünlü uyumu hatası programatik olarak yamalandı; 6 yeni hedef odaklı soru (`Q61`–`Q66`) eklenerek toplam 66 soruya ve 0 hataya ulaşıldı.

```mermaid
flowchart TD
    F1["Faz 1: v1.0 Yapısal ve İçeriksel Denetim<br/>(Programatik Node.js Audit)"] --> F1A["Kritik Bulgular:<br/>C/D=0 şık yanlılığı, 4 eksik soru formatı,<br/>%100 tekrarlı bölüm, 28 eksik 2025/2026 kavramı"]
    F1A --> F2["Faz 2: 2025/2026 Çok Katmanlı Web Araştırması<br/>(Çapraz Doğrulama / Triangulation)"]

    F2 --> L1["Seviye 1: Resmi AWS & Standartlar<br/>(Exam Guide, Bedrock, SageMaker,<br/>NIST AI RMF, ISO 42001, OWASP)"]
    F2 --> L2["Seviye 2: Sınav Gerçekliği<br/>(Reddit r/AWSCertifications,<br/>Tutorials Dojo, Skill Builder)"]
    F2 --> L3["Seviye 3: Servis Sınırları<br/>(Teknik Bloglar ve Çeldirici Analizleri)"]

    L1 --> F3["Faz 3: v2.0 Şema Optimizasyonu & Zenginleştirme"]
    L2 --> F3
    L3 --> F3

    F3 --> F3A["4 Alanlı Task Şeması + COMP-15/16 +<br/>12 Ek Servis/Çerçeve + 1-Space Sıkıştırma"]
    F3 --> F3B["A/B/C/D Dengeli Şıklar + 5 Resmi Format<br/>(MCQ, Multiple Response, Ordering, Matching, Case Study)"]

    F3A --> F4["Faz 4: v2.1 Çoklu Bakış Açılı Stres Testi<br/>(6 Uzmanlık Perspektifi + Otomatik Bütünlük Testi)"]
    F3B --> F4

    F4 --> P1["6 Kör Nokta Yaması:<br/>FinOps, Shadow AI, Automation Bias,<br/>Shadow Testing, İş KPI, Multi-label/Type I-II"]
    F4 --> P2["Türkçe Ek/Ünlü Uyumu Doğrulaması<br/>(22 Uyumsuzluk → 0 Hata) + Q61–Q66"]

    P1 --> OUT["Final Çıktı: v2.1 Master Context<br/>(66 Soru, 96 Terim, 16 Karşılaştırma, %0 Tekrar)"]
    P2 --> OUT
    OUT --> SYNC["Second Brain Senkronizasyonu<br/>(Master Context v2.1 + Progress.json + Source_Master_v2.2.md)"]
```

---

## Bölüm 3: Hedefli Araştırma ve Boolean Arama Sorgu Şablonları

Yüzeysel aramalar yerine, adayların gerçek sınavda puan kaybettiği senaryo tuzaklarını ve güncel 2025/2026 AWS servis sınırlarını açığa çıkaran hedefe yönelik Boolean sorgular kullanılmıştır.

### Kullanılan 4 Temel Araştırma Sorgusu

| # | Kullanılan Arama Sorgusu (Birebir) | Hedeflenen Bilgi | Arama Tekniği |
| :--- | :--- | :--- | :--- |
| **1** | `"AIF-C01" hardest topics OR struggled OR "most missed" OR confusing site:reddit.com/r/AWSCertifications` | Sınavdan yeni çıkmış adayların en çok zorlandığı, şaşırdığı ve puan kaybettiği başlıklar | `site:` filtresi + `OR` ile zorluk belirteçleri + `"AIF-C01"` kesin eşleşme |
| **2** | `"AWS Certified AI Practitioner" AIF-C01 common mistakes tricky topics Tutorials Dojo` | Senaryo bazlı sorulardaki yaygın aday hataları, İngilizce eleme tetikleyicileri ve dokümantasyon tuzakları | Yüksek güvenilirlikli deneme sağlayıcısı (`Tutorials Dojo`) + hata odaklı ifadeler |
| **3** | `"AIF-C01" exam tips tricky questions confused services Bedrock SageMaker Q RAG fine-tuning` | Domain 2 ve Domain 3'teki en yüksek ağırlıklı servis ve özelleştirme sınırları | Kritik servis adlarını (`Bedrock`, `SageMaker`, `Q`, `RAG`, `fine-tuning`) sorguya doğrudan gömme |
| **4** | `"AIF-C01" "SageMaker Clarify" OR "Model Cards" OR "Macie" OR "Audit Manager" OR "Artifact" OR "Guardrails" confused exam trap` | Domain 4 ve Domain 5'te isim benzerliği yüzünden karıştırılan yönetişim/güvenlik servisleri ve hayali çeldiriciler | Benzer servis çiftlerini `OR` ile gruplayıp `exam trap` ile çaprazlama |

### Diğer AI Modelleri İçin 6 Yeniden Kullanılabilir Boolean Sorgu Şablonu

Müfredat güncellendiğinde veya yeni AWS özellikleri çıktığında AI modelleri aşağıdaki 6 şablonu doğrudan çalıştırabilir:

```text
1. Topluluk Zorluk Taraması:
   "<SINAV_KODU>" hardest OR struggled OR "most missed" OR unexpected site:reddit.com/r/AWSCertifications

2. Çeldirici ve Servis Karışıklığı Taraması:
   "<SINAV_KODU>" "<SERVIS_A>" OR "<SERVIS_B>" confused OR "exam trap" OR difference

3. Deneme Sınavı Hata ve Format Analizi:
   "<SINAV_KODU>" "common mistakes" OR "tricky topics" OR "ordering" OR "matching" "Tutorials Dojo"

4. Güncel Resmi Müfredat / Yeni Servis Kontrolü:
   "<SINAV_KODU>" "exam guide" OR "updated" site:aws.amazon.com

5. [2025/2026 Güncel] Agentic AI, MCP ve Bedrock Fiyatlandırma/Optimizasyon Taraması:
   "<SINAV_KODU>" ("AgentCore" OR "Strands Agents" OR "Model Context Protocol" OR "MCP" OR "Bedrock Flows" OR "Prompt Caching" OR "Intelligent Prompt Routing" OR "Batch Inference" OR "Model Distillation") (pricing OR "use case" OR site:aws.amazon.com)

6. [2025/2026 Güncel] AI Yönetişim, Uyumluluk ve LLM Güvenlik Çerçeveleri Taraması:
   "<SINAV_KODU>" ("ISO 42001" OR "ISO/IEC 42001" OR "EU AI Act" OR "NIST AI RMF" OR "OWASP Top 10 for LLM" OR "Indirect Prompt Injection" OR "Shadow AI") ("Responsible AI" OR governance OR security)
```

---

## Bölüm 4: Birleştirilmiş Kaynakça ve Referans Envanteri

Aşağıdaki master tablo, `Source2.json`'daki 7 resmi/uluslararası temel kaynağı ve `Source1.md`'deki topluluk/çeldirici analiz platformlarını güvenilirlik seviyesine göre tek bir envanterde birleştirir:

| Güvenilirlik Seviyesi | Kategori | Kaynak Adı | URL / Alan Adı | Kullanım Amacı ve Katkısı |
| :---: | :--- | :--- | :--- | :--- |
| **Seviye 1** | Resmi AWS Dokümantasyonu | **AWS Certified AI Practitioner (AIF-C01) Official Exam Guide** | `https://aws.amazon.com/certification/certified-ai-practitioner/` | 5 Domain ağırlıkları (%20/%24/%28/%14/%14), 5 resmi soru tipi, süre (90 dk), 2025/2026 güncel Task Statement kapsamı, Agentic AI / MCP / Bedrock AgentCore. |
| **Seviye 1** | Resmi AWS Dokümantasyonu | **Amazon Bedrock Pricing & Features Documentation** | `https://aws.amazon.com/bedrock/pricing/` | On-Demand vs. Provisioned Throughput vs. Batch Inference (~%50 indirim), Prompt Caching, Intelligent Prompt Routing, Bedrock Flows, Prompt Management, Model Distillation, Cross-Region Inference. |
| **Seviye 1** | Resmi AWS Dokümantasyonu | **Amazon SageMaker AI Inference & AutoML Documentation** | `https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html` | `COMP-16` çıkarım modları (Real-Time, Serverless, Asynchronous, Batch Transform), Shadow/Canary/A-B Testing, Managed Spot Training (%90'a varan tasarruf), Canvas, Autopilot ve Model Registry. |
| **Seviye 1** | Uluslararası Yönetişim Standardı | **NIST AI Risk Management Framework (AI RMF 1.0) & ISO/IEC 42001 (AIMS)** | `https://www.nist.gov/itl/ai-risk-management-framework` | Govern–Map–Measure–Manage sıralama mantığı (`Q52`), ISO/IEC 42001 kurumsal AI yönetim sistemi ve EU AI Act risk katmanları (`Q46`). |
| **Seviye 1** | Uluslararası AI Güvenlik Çerçevesi | **OWASP Top 10 for Large Language Model Applications** | `https://owasp.org/www-project-top-10-for-large-language-model-applications/` | Doğrudan/Dolaylı Prompt Injection (Indirect Prompt Injection), Sensitive Information Disclosure, Supply Chain zafiyetleri, Data Poisoning, Excessive Agency (`Q45`, `Q62`). |
| **Seviye 2** | Sınav Hazırlık & Senaryo Analizi | **Tutorials Dojo — AIF-C01 Study Guide & Exam Traps** | `https://tutorialsdojo.com/aws-certified-ai-practitioner-aif-c01-exam-study-guide/` | İngilizce eleme tetikleyicileri (*"lowest operational overhead"*, *"cost-effective"*), iki güçlü şık arası kısıt eleme stratejisi, Ordering/Matching/Case Study formatları, AI Service Cards vs. Model Cards ayrımı. |
| **Seviye 2** | Topluluk & Aday Deneyimleri | **Reddit `r/AWSCertifications`** | `https://www.reddit.com/r/AWSCertifications/` | Gerçek sınavı geçen adayların *"lessons learned"* analizleri; Precision/Recall, BLEU/ROUGE/BERTScore, RAG vs. Fine-Tuning, Bedrock vs. SageMaker ve Sorumlu AI senaryo zorlukları. |
| **Seviye 3** | Mühendis Blogları & İncelemeler | **Medium & DEV.to Aday Değerlendirmeleri** | `medium.com`, `dev.to` | Sınav zaman yönetimi, Review Mode / Timed Mode stratejileri ve AIF-C01'in CLF-C02'ye göre daha senaryo odaklı doğasının analizi. |
| **Seviye 3** | Servis Sınırları & Çeldirici Analizi | **Teknik Eğitim ve Sınav Analiz Platformları** | `kodekloud.com`, `myexamcloud.com`, `certcrush.app`, `certsafari.com`, `cloudexampro.com`, `mindmeshacademy.com`, `suzanamelo.com`, `examtopics.com`, `certvista.com`, `savemycert.com`, `refactored.pro` | Özelleştirme merdiveni maliyet sırası, hayali çeldirici servis adlarının (*"SageMaker Guardrails"*, *"Bedrock Clarify"*) tespiti, Macie vs. Guardrails vs. Audit Manager vs. Artifact sınırları. |

---

## Bölüm 5: Görsel Sınav Karar Ağaçları (Mermaid Şemaları) ve Hızlı Eleme Kuralları

Yapay zeka modelleri öğrenciye konu anlatırken veya yanlış şıkları elerken aşağıdaki 4 güncel karar ağacını ve hızlı eleme kurallarını doğrudan referans almalıdır.

### Şema 1: GenAI Model Özelleştirme ve Bedrock Maliyet/Çıkarım Karar Ağacı

```mermaid
flowchart TD
    Q1["Temel Model (FM) Uygulaması:<br/>İhtiyaç Özelleştirme mi, Maliyet/Çıkarım mı?"] --> B1{"Amaç modeli yeni bilgiye/üsluba<br/>uyarlamak mı?"}
    B1 -- "Evet (Özelleştirme Merdiveni)" --> A1{"Sadece format, ton veya<br/>adım adım akıl yürütme mi?"}
    A1 -- "Evet (En ucuz / Ağırlık değişmez)" --> R1["Prompt Engineering<br/>(Few-Shot / CoT / Prompt Chaining)"]
    A1 -- "Hayır" --> A2{"Güncel / sık değişen veri, kaynak gösterme<br/>veya GDPR unutulma hakkı mı?"}
    A2 -- "Evet (Ağırlık değişmez)" --> R2["RAG<br/>(Amazon Bedrock Knowledge Bases)"]
    A2 -- "Hayır" --> A3{"ETİKETLİ (labeled) girdi-çıktı çiftleri<br/>ile özel üslup/görev mi?"}
    A3 -- "Evet" --> R3["Instruction Fine-Tuning / PEFT (LoRA)<br/>Not: Bedrock'ta Provisioned Throughput gerekir"]
    A3 -- "Hayır (Dev ETİKETSİZ alan verisi)" --> R4["Continual Pre-training<br/>(Derin sektör jargonu kazandırma)"]

    B1 -- "Hayır (Bedrock Fiyatlandırma & Optimizasyon)" --> P1{"İş yükü gerçek zamanlı mı?"}
    P1 -- "Hayır (24 saat tolerans / %50 indirim)" --> P2["Bedrock Batch Inference (S3 JSONL)"]
    P1 -- "Evet" --> P3{"Trafik 7/24 yüksek hacimli veya<br/>fine-tuned özel model mi?"}
    P3 -- "Evet" --> P4["Bedrock Provisioned Throughput (Model Units)"]
    P3 -- "Hayır (Dalgalı trafik)" --> P5["Bedrock On-Demand +<br/>Prompt Caching / Intelligent Prompt Routing /<br/>Model Distillation"]
```

### Şema 2: Doğru AWS AI / GenAI / BI Servis Katmanını Seçme

```mermaid
flowchart TD
    S1["İş Problemi ve Kullanıcı Profili Nedir?"] --> S2{"Standart bir AI görevi mi?<br/>(OCR/Form, Ses, Çeviri, Duygu, Görsel)"}
    S2 -- "Evet (ML uzmanlığı yok)" --> M1["Yönetilen AI Servisleri<br/>Textract / Rekognition / Comprehend (Medical)<br/>Transcribe / Polly / Lex / Kendra / Fraud Detector"]
    S2 -- "Hayır" --> S3{"Teknik olmayan iş analisti / çalışan<br/>kod yazmadan mı kullanacak?"}
    S3 -- "Evet (Hazır / No-Code)" --> S3A{"İhtiyaç ne?"}
    S3A -- "Şirket içi doküman asistanı" --> M2A["Amazon Q Business<br/>(Çağrı merkezi: Q in Connect | IDE: Q Developer)"]
    S3A -- "Doğal dille BI panosu & SQL" --> M2B["Amazon Q in QuickSight (Generative BI)"]
    S3A -- "Kod yazmadan ML tahmini" --> M2C["Amazon SageMaker Canvas<br/>(Arka planda AutoML: SageMaker Autopilot)"]
    S3 -- "Hayır (Mühendislik / Uygulama)" --> S4{"Altyapı, GPU ve model ağırlıklarında<br/>TAM KONTROL gerekiyor mu?"}
    S4 -- "Hayır (Sunucusuz / Tek API)" --> M3["Amazon Bedrock<br/>(Flows, Prompt Management, Agents, AgentCore)"]
    S4 -- "Evet (Özel algoritma / açık kaynak)" --> M4["Amazon SageMaker AI / JumpStart<br/>(Real-Time / Serverless / Async / Batch Transform)"]
```

### Şema 3: Sorumlu AI, Açıklanabilirlik, İnsan Gözetimi ve Yönetişim Çerçeveleri

```mermaid
flowchart TD
    R0["Sorumlu AI / Şeffaflık / Yönetişim İhtiyacı"] --> R1{"Eğitim verisinde veya modelde<br/>önyargı (bias) / SHAP açıklaması mı?"}
    R1 -- "Evet" --> O1["Amazon SageMaker Clarify"]
    R1 -- "Hayır" --> R2{"Canlıdaki modelde Veri/Kavram<br/>kayması (Drift) izleme mi?"}
    R2 -- "Evet" --> O2["Amazon SageMaker Model Monitor"]
    R2 -- "Hayır" --> R3{"Canlı LLM sohbetinde zararlı içerik,<br/>prompt injection veya halüsinasyon engelleme mi?"}
    R3 -- "Evet" --> O3["Guardrails for Amazon Bedrock<br/>(DİKKAT: SageMaker Guardrails diye servis YOK!)"]
    R3 -- "Hayır" --> R4{"İnsan incelemesi (HITL) veya<br/>Dokümantasyon / Standart mı?"}
    R4 -- "Düşük güven skorlu tahmin onayı" --> O4["Amazon Augmented AI (A2I)<br/>(Risk: Automation Bias'a dikkat!)"]
    R4 -- "Kendi SageMaker model dokümanı" --> O5["Amazon SageMaker Model Cards"]
    R4 -- "AWS hazır servis şeffaflığı" --> O6["AWS AI Service Cards"]
    R4 -- "Uluslararası risk/yönetim çerçevesi" --> O7["NIST AI RMF (Govern-Map-Measure-Manage)<br/>ISO/IEC 42001 (AIMS) | EU AI Act"]
```

### Şema 4: Güvenlik, PII, Denetim, Ağ İzolasyonu ve Uyumluluk Ayrımı

```mermaid
flowchart TD
    G0["Güvenlik / Denetim / Uyumluluk İhtiyacı"] --> G1{"Hassas Veri (PII/PHI) Koruması"}
    G1 --> G1A["S3'te DURAN PII tarama (at rest)<br/>→ Amazon Macie"]
    G1 --> G1B["Canlı LLM sohbetinde PII maskeleme (runtime)<br/>→ Guardrails for Amazon Bedrock"]
    G1 --> G1C["Tıbbi metinlerde PHI tespiti<br/>→ Amazon Comprehend Medical"]

    G0 --> G2{"Loglama, İzleme ve Tehdit Koruması"}
    G2 --> G2A["API'yi KİM, ne zaman çağırdı?<br/>→ AWS CloudTrail"]
    G2 --> G2B["Prompt ve model yanıtının İÇERİĞİ ne?<br/>→ Bedrock Model Invocation Logging"]
    G2 --> G2C["Web/API saldırı engelleme, zafiyet & merkezi bulgu<br/>→ AWS WAF | Amazon Inspector | AWS Security Hub"]

    G0 --> G3{"Uyumluluk, Denetim & Ağ İzolasyonu"}
    G3 --> G3A["AWS SOC/ISO raporu indir / HIPAA BAA imzala<br/>→ AWS Artifact"]
    G3 --> G3B["Kendi AWS kullanımını sürekli denetle ve kanıt topla<br/>→ AWS Audit Manager (+ AWS Config)"]
    G3 --> G3C["Halka açık internete çıkmadan özel erişim<br/>→ AWS PrivateLink (Interface VPC Endpoint)"]
```

### Yüksek Frekanslı Sınav Eleme Kuralları (`high_frequency_exam_tiebreakers`)

İki şık teknik olarak doğru göründüğünde soruyu kesin çözen 7 temel kural:

1. **En düşük operasyonel yük / sunucusuz / tek API** → `Amazon Bedrock` veya Yönetilen AI Servisleri (`Rekognition`, `Textract`, `Comprehend`).
2. **Altyapı/GPU kontrolü / özel algoritma / Bedrock'ta olmayan açık kaynak model** → `Amazon SageMaker AI` / `SageMaker JumpStart`.
3. **Güncel/sık değişen bilgi + kaynak gösterme + GDPR unutulma hakkı** → `RAG (Amazon Bedrock Knowledge Bases)`, **ASLA Fine-Tuning değil**.
4. **S3'te duran PII keşfi** → `Amazon Macie` **|** **Canlı sohbette PII maskeleme** → `Guardrails for Amazon Bedrock`.
5. **API'yi KİM çağırdı** → `AWS CloudTrail` **|** **Prompt ve yanıt İÇERİĞİ** → `Amazon Bedrock Model Invocation Logging`.
6. **AWS uyumluluk raporlarını/BAA indir** → `AWS Artifact` **|** **Kendi kullanımını sürekli denetle** → `AWS Audit Manager`.
7. **Kod yazmadan doğal dille BI panosu** → `Amazon Q in QuickSight` **|** **Kod yazmadan ML tahmini** → `Amazon SageMaker Canvas`.

---

## Bölüm 6: Kalite Güvence Metrikleri ve Çoklu Bakış Açılı Stres Testi Özeti

### v1.0 → v2.1 Performans ve Verimlilik Karşılaştırması

| Metrik | v1.0 (Önce) | v2.1 (Güncel) | İyileşme / Değişim |
| :--- | :---: | :---: | :--- |
| **Ham Dosya Boyutu** | 206.103 B (201.3 KB) | 251.644 B (245.7 KB) | +%22.1 (çok daha yüksek bilgi yoğunluğu) |
| **Minified Boyut / Tahmini Token** | 181.928 B (~51.1K token) | 234.457 B (~65.8K token) | 128K–1M+ bağlama tek seferde rahat sığar |
| **Boşluk (Whitespace) Yükü** | %11.73 | **%6.83** | -4.90 puan tasarruf (1-space girintileme) |
| **Toplam Pratik Soru Sayısı** | 42 | **66** | +%57.1 soru artışı |
| **Kapsanan Resmi Sınav Formatı** | 1 (yalnızca MCQ) | **5 (Tümü)** | 48 MCQ + 6 Multiple Response + 4 Ordering + 4 Matching + 4 Case Study |
| **Tek Seçmeli Şık Dağılımı (A/B/C/D)** | 20 / 22 / **0 / 0** | **14 / 13 / 13 / 12** | Kritik şık yanlılığı tamamen giderildi |
| **Domain Soru Dağılımı (D1–D5)** | 8 / 10 / 12 / 6 / 6 | **14 / 13 / 19 / 10 / 10** | Gerçek sınav ağırlıklarıyla (%20/%24/%28/%14/%14) hizalandı |
| **Sözlük Terimi (`glossary_en_tr`)** | 71 | **96** | +%35.2 kapsam artışı |
| **Servis Karşılaştırması (`COMP`)** | 14 | **16** | +2 kritik karşılaştırma (`COMP-15` & `COMP-16`) |
| **Ek Servis/Çerçeve Tekrar Oranı** | %100 (10/10 çakışma) | **%0 (12 özgün öğe)** | Tamamen temizlendi (`supplemental_services_and_frameworks`) |
| **Türkçe Ek/Ünlü Uyumu Hatası** | 22 (v2.0 geçişinde yakalandı) | **0** | Programatik doğrulama ile %100 temiz |

### 6 Uzmanlık Perspektifli Stres Testi (Adversarial Audit) ve Yamalanan Kör Noktalar

| # | Uzmanlık Perspektifi | Stres Testinde Yakalanan Kör Nokta | Uygulanan Yama & Yeni Soru |
| :---: | :--- | :--- | :--- |
| **1** | **FinOps / Maliyet Mimarı** | Çıktı tokenlarının (output tokens) girdi tokenlarından 3x–5x daha pahalı olması, `max_tokens` sınırı ve `AWS Pricing Calculator` eksikti. | Task `3.1` ve `2.2` güncellendi; `Q61` (output token + right-sizing) eklendi. |
| **2** | **Güvenlik Red-Teamer** | Çalışanların gizli verileri halka açık ücretsiz LLM sitelerine yapıştırması (*Shadow AI*) açıkça tanımlanmamıştı. | Task `5.1` ve sözlük güncellendi; `Q62` (Shadow AI önleme) eklendi. |
| **3** | **Uyumluluk & Sorumlu AI Denetçisi** | *Automation Bias* (Otomasyon Önyargısı), *Anthropomorphism* (İnsanlaştırma) ve *AI Sustainability* (enerji/karbon ayak izi) eksikti. | Task `4.1` ve sözlük güncellendi; `Q63` (HITL içinde Automation Bias) eklendi. |
| **4** | **MLOps & Üretim Güvenilirlik Mühendisi** | SageMaker güvenli dağıtım stratejileri (*Shadow Testing*, *A/B Testing*, *Canary/Blue-Green Deployment*) eksikti. | Task `1.3` ve sözlük güncellendi; `Q64` (sıfır riskli Shadow Testing) eklendi. |
| **5** | **İş Paydaşı / Ürün Yöneticisi** | *Buy vs. Customize vs. Build* karar ağacı ve teknik ML metrikleri (F1/BLEU/ROUGE) ile İş KPI'ları (AHT, CSAT, ROI, cost-per-ticket) ayrımı net değildi. | Task `2.2` güncellendi; `Q65` (teknik metrik vs. İş KPI'ı) eklendi. |
| **6** | **Sınav Tuzağı Avcısı (Test Writer)** | *Multi-class vs. Multi-label* sınıflandırma, *Confusion Matrix* (TP/FP/TN/FN), *Type I vs. Type II Error* ve *Bias-Variance Tradeoff* eksikti. | Task `1.1`, `1.3` ve sözlük güncellendi; `Q66` (Multi-label vs. Multi-class) eklendi. |
| **+** | **Otomatik Dil & Şema Bütünlük Kontrolü** | Şık harfleri dengelenirken 22 açıklamada Türkçe ünlü uyumu bozulmuştu (`A'dir`, `B'dır`, `C'dır`, `D'dır`). | Deterministik ünlü uyumu düzelticisi uygulandı; tüm 66 soruda hata sayısı **0** oldu. |

### Mühendislik Dersleri (Best Practices)
- Sentetik soru üretiminde şık dağılımı ve Türkçe ek uyumu mutlaka programatik olarak denetlenmelidir.
- AI Tutor bağlamlarında monolitik metin paragrafları yerine yapılandırılmış alt alanlar (`definition_tr`, `mechanics_tr`, `use_and_antipattern_tr`, `exam_nuances_tr`) LLM çıkarım kalitesini belirgin biçimde artırır.
- Tek bakış açılı müfredat özetleri yerine çoklu persona stres testi uygulamak FinOps, güvenlik, MLOps ve iş değeri katmanlarındaki gizli kör noktaları sistematik biçimde ortaya çıkarır.

---

## Bölüm 7: Klasördeki Dosyaların Birlikte Çalışma Mimarisi

Bir yapay zeka oturumunda (ChatGPT, Claude, Gemini vb.) klasördeki aktif dosyalar aşağıdaki senkronizasyon mimarisiyle birlikte çalışır:

| Dosya | Sürüm / Rol | Yapay Zeka Oturumunda Nasıl Senkronize Çalışır? |
| :--- | :--- | :--- |
| **`AIF_C01_Master_AI_Tutor_Context.json`** | **v2.1** — Ana Müfredat, Pedagoji ve 66 Soruluk Sınav Motoru | Ders anlatımı (yapılandırılmış 4 alan), 16 servis karşılaştırması, 12 ek servis/çerçeve, 96 terimlik flashcard sözlüğü ve 5 resmi sınav formatında dengeli 66 soru için tek müfredat kaynağı olarak okunur. |
| **`Progress.json`** | **Second Brain** — Öğrenci Hafızası ve Günlük Kayıt | Oturum başında öğrencinin kaldığı `task_statement`, zaten bildiği konular, zayıf noktalar ve yanlış yaptığı sorular buradan okunur; oturum sonunda günlük ilerleme ve yeni tespit edilen eksikler buraya işlenerek güncellenir. |
| **`Source_Master_v2.2.md`** *(Bu dosya)* | **v2.2** — Kanıt, Metodoloji, Karar Ağaçları ve Kaynakça Katmanı | Sınav tuzaklarının kaynak güvenilirliğini (Seviye 1–3) doğrulamak, 4 görsel Mermaid karar ağacı ve 7 hızlı eleme kuralıyla öğrenciye mantık kurdurmak, kalite metriklerini takip etmek ve gelecekte 6 Boolean şablonla müfredatı güncellemek için referans alınır. |
