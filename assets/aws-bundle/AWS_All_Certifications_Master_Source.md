# AWS Tüm Aktif Sertifikalar (12 Sertifika) — Ortak Master Kaynakça, Araştırma Metodolojisi ve Yaşayan Hafıza (v1.0 → Yaşayan Belge)

> **Tek Doğruluk Kaynağı ve Yaşayan Ortak Hafıza (Living Shared Memory):** Bu belge, `AIF-C01` referans mimarisinden (`Source_Master_v2.2.md`) türetilmiş olup, AWS'in 12 aktif sertifikasını (`AIF-C01` + 11 yeni sertifika) kapsayan **ortak araştırma metodolojisi, çapraz servis karar ağaçları, sınav tuzakları envanteri ve kalite güvence katmanıdır**.
> **Pipeline Kuralı:** Her sertifika için görevlendirilen izole alt ajan; üretime başlamadan önce bu dosyadaki birikmiş dersleri ve çapraz tuzakları okur, üretimini tamamladıktan sonra kendi keşfettiği 2025/2026 güncel müfredat bulgularını, tuzakları ve Mermaid karar ağaçlarını bu dosyaya işler.

---

## Bölüm 1: Altın Standart Mimari ve Kalite Kuralları (Tüm Sertifikalar İçin Zorunlu)

Her `<KOD>_Master_AI_Tutor_Context.json` (v2.1) ve `<KOD>_Progress.json` (v3.0) çifti aşağıdaki standartlara uymak zorundadır:

1. **3 Seviyeli Kaynak Güvenilirlik Hiyerarşisi (Triangulation):**
   - **Seviye 1 (En Güvenilir — Resmi & Standartlar):** Resmi AWS Exam Guide (`aws.amazon.com/certification/`), `docs.aws.amazon.com`, AWS Well-Architected Framework, NIST/ISO/OWASP/CIS standartları.
   - **Seviye 2 (Sınav Gerçekliği — Senaryo & Aday Deneyimi):** Yakın tarihli 2025/2026 `Reddit r/AWSCertifications` aday raporları, `Tutorials Dojo` çalışma rehberleri ve yaygın hata analizleri, `AWS Skill Builder`.
   - **Seviye 3 (Destekleyici — Servis Sınırları & Çeldiriciler):** Mühendis blogları ve teknik analiz platformları.
2. **Yapılandırılmış v2.1 JSON Şeması:**
   - Her `task_statement` mutlaka 4 alt alana bölünür: `definition_tr`, `mechanics_tr`, `use_and_antipattern_tr`, `exam_nuances_tr` + `key_aws_services`, `_ai_tutor_note`, `_difficulty_alert`, `_exam_english_keywords`.
   - `service_comparisons`: En az **16** (Associate/Pro/Specialty için 16–20) yüksek frekanslı `COMP-XX` ikili/üçlü karşılaştırması + `en_triggers`.
   - `supplemental_services_and_frameworks`: Karşılaştırmalarla %0 çakışan en az **12** niş servis/çerçeve/standart.
   - `glossary_en_tr`: En az **96** İngilizce-Türkçe terim.
   - `practice_questions`: En az **66** soru; **5 resmi format** (48 `multiple_choice`, 6 `multiple_response`, 4 `ordering`, 4 `matching`, 4 `case_study`); **A/B/C/D şık dengesi** (~%25 her biri); **6 uzmanlık perspektifi** (`finops_architect`, `security_red_teamer`, `compliance_auditor`, `ops_sre_architect` / `mlops_engineer`, `business_stakeholder`, `exam_trap_hunter`); deterministik **Türkçe ek/ünlü uyumu** (`A'dır`, `B'dir`, `C'dir`, `D'dir`).
   - **1-space girintileme** (`JSON.stringify(obj, null, 1)`) ile düşük boşluk yükü (~%6.5–8.0).
3. **v3.0 Adaptif Second Brain (`<KOD>_Progress.json`):**
   - `progressive_onboarding_protocol` (en fazla 2 başlangıç sorusu + sessiz gözlem), `study_plan_and_pacing_engine` (Senaryo A/B/C/D fizibilite pazarlığı, `baseline_curriculum_hours`), `reality_check_calibration`, `curriculum_tracker` (Master JSON ile %100 birebir ID/sayı/ağırlık uyumu).

---

## Bölüm 2: Yeniden Kullanılabilir 6 Boolean Arama Sorgu Şablonu

```text
1. Topluluk Zorluk Taraması (2025/2026):
   "<SINAV_KODU>" hardest OR struggled OR "most missed" OR "exam tips" (2025 OR 2026) site:reddit.com/r/AWSCertifications

2. Çeldirici ve Servis Karışıklığı Taraması:
   "<SINAV_KODU>" ("<SERVIS_A>" OR "<SERVIS_B>") (confused OR "exam trap" OR difference OR vs)

3. Deneme Sınavı Hata ve Format Analizi:
   "<SINAV_KODU>" ("common mistakes" OR "tricky topics" OR "study guide") "Tutorials Dojo"

4. Güncel Resmi Müfredat / Domain Ağırlıkları / Emeklilik veya Güncelleme Kontrolü:
   "<SINAV_KODU>" "exam guide" OR "domain" OR "updated" OR "retired" site:aws.amazon.com

5. Güncel AWS Özellikleri (2025/2026 Yenilikleri) Taraması:
   "<SINAV_KODU>" (2025 OR 2026) ("new services" OR "updated exam" OR "added")

6. Mimari Kısıt & Eleme Tetikleyicileri Taraması:
   "<SINAV_KODU>" ("lowest operational overhead" OR "most cost-effective" OR "least privilege" OR "high availability")
```

---

## Bölüm 3: Sertifika Üretim ve Kalite Takip Matrisi (13/13 Hedef)

| # | Kod | Sertifika Adı | Seviye | Durum | Domain Sayısı & Ağırlıklar | Soru / COMP / Supp / Sözlük | Doğrulama |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| **0** | `AIF-C01` | AWS Certified AI Practitioner | Foundational | ✅ Referans (v2.1) | 5 Domain (20/24/28/14/14) | 66 / 16 / 12 / 96 | ✅ 0 Hata |
| **1** | `CLF-C02` | AWS Certified Cloud Practitioner | Foundational | ✅ Üretildi | 4 Domain (24/30/34/12) | 66 / 18 / 12 / 96 | ✅ 0 Hata |
| **2** | `SAA-C03` | AWS Certified Solutions Architect – Associate | Associate | ✅ Üretildi | 4 Domain (30/26/24/20) | 66 / 18 / 12 / 96 | ✅ 0 Hata |
| **3** | `DVA-C02` | AWS Certified Developer – Associate | Associate | ✅ Üretildi | 4 Domain (32/26/24/18) | 66 / 18 / 12 / 96 | ✅ 0 Hata |
| **4** | `SOA-C02` | AWS Certified SysOps Administrator – Associate | Associate | ✅ Üretildi | 6 Domain (20/16/18/16/18/12) | 66 / 18 / 12 / 96 | ✅ 0 Hata |
| **5** | `DEA-C01` | AWS Certified Data Engineer – Associate | Associate | ✅ Üretildi | 4 Domain (34/26/22/18) | 66 / 18 / 12 / 96 | ✅ 0 Hata |
| **6** | `MLA-C01` | AWS Certified Machine Learning Engineer – Associate | Associate | ✅ Üretildi | 4 Domain (28/26/22/24) | 66 / 18 / 12 / 96 | ✅ 0 Hata |
| **7** | `SAP-C02` | AWS Certified Solutions Architect – Professional | Professional | ✅ Üretildi | 4 Domain (26/29/25/20) | 66 / 20 / 12 / 96 | ✅ 0 Hata |
| **8** | `DOP-C02` | AWS Certified DevOps Engineer – Professional | Professional | ✅ Üretildi | 6 Domain (22/17/15/15/14/17) | 66 / 20 / 12 / 97 | ✅ 0 Hata |
| **9** | `ANS-C01` | AWS Certified Advanced Networking – Specialty | Specialty | ✅ Üretildi | 4 Domain (30/26/20/24) | 66 / 20 / 12 / 96 | ✅ 0 Hata |
| **10** | `SCS-C02` | AWS Certified Security – Specialty | Specialty | ✅ Üretildi | 6 Domain (14/18/20/16/18/14) | 66 / 20 / 12 / 96 | ✅ 0 Hata |
| **11** | `MLS-C01` | AWS Certified Machine Learning – Specialty | Specialty | ✅ Üretildi | 4 Domain (20/24/36/20) | 66 / 20 / 12 / 96 | ✅ 0 Hata |
| **12** | `AIP-C01` | AWS Certified Generative AI Developer – Professional | Professional | ✅ Üretildi | 5 Domain (31/26/20/12/11) | 66 / 20 / 12 / 96 | ✅ 0 Hata |

---

## Bölüm 4: Çapraz Sertifika Servis Sınırları ve Ortak Sınav Tuzakları (Yaşayan Bilgi Havuzu)

> Bu bölüm her sertifika üretildikçe zenginleşir. Alt ajanlar önceki sertifikalardan gelen bu tuzakları tekrar icat etmez, üzerine koyar.

### 4.1 AI / ML / GenAI Referans Özeti (`AIF-C01` Kaynaklı)
- **Yönetilen AI vs. Bedrock vs. SageMaker:** En düşük operasyonel yük + standart görev (OCR/ses/duygu) → Yönetilen AI Servisleri; Sunucusuz FM API → `Amazon Bedrock`; Altyapı/GPU/özel kod → `Amazon SageMaker AI / JumpStart`.
- **RAG vs. Fine-Tuning vs. Continual Pre-training:** Sık değişen veri/kaynak gösterme/GDPR silme → `RAG (Bedrock Knowledge Bases)`; Etiketli üslup/format → `Fine-Tuning`; Dev etiketsiz alan jargonu → `Continual Pre-training`.
- **Güvenlik & Uyumluluk:** S3'te duran PII → `Amazon Macie`; Canlı LLM PII maskeleme → `Guardrails for Amazon Bedrock`; API kim çağırdı → `CloudTrail`; Prompt/yanıt içeriği → `Bedrock Model Invocation Logging`; Rapor indir → `AWS Artifact`; Sürekli denetim → `AWS Audit Manager`.

### 4.2 Temel Bulut, Güvenlik ve FinOps Referans Özeti (`CLF-C02` Kaynaklı)
- **Paylaşımlı Sorumluluk Sınırları (EC2 vs. RDS vs. S3/Lambda):** Fiziksel veri merkezi ve donanım imhası her zaman AWS'indir (`Inherited`). `EC2` üzerinde Guest OS yamasını **müşteri**, `RDS` üzerinde OS ve veritabanı motoru yamasını **AWS** yapar; `Patch Management`, `Configuration Management` ve `Awareness & Training` ise **Paylaşılan Kontrollerdir**.
- **Güvenlik Servis Sınırları:** `Security Group` (instance seviyesi, stateful, yalnızca `ALLOW`) vs. `NACL` (subnet seviyesi, stateless, `ALLOW` ve açık `DENY`). `CloudTrail` (API çağrısını kim yaptı?) vs. `AWS Config` (yapılandırma geçmişi ve uyumluluk kuralı) vs. `CloudWatch` (CPU/RAM metriği ve alarm). `GuardDuty` (tehdit algılama) vs. `Inspector` (CVE zafiyet tarama) vs. `Macie` (S3 PII keşfi). `AWS Shield` (DDoS) vs. `AWS WAF` (Katman 7 SQLi/XSS).
- **FinOps & Fiyatlandırma:** Kurulum öncesi tahmin → `AWS Pricing Calculator`; geçmiş harcama analizi → `Cost Explorer`; eşik aşımı alarmı → `AWS Budgets`; en ayrıntılı ham döküm → `CUR`. Esnek çoklu bölge + `Fargate/Lambda` indirimi → `Compute Savings Plans`; `Marketplace` satışı/kapasite rezervasyonu → `Standard RI`; kesintiye dayanıklı %90 indirim → `Spot Instances`; çekirdek bazlı `BYOL` → `Dedicated Hosts`.
- **Destek Planları Sınırları:** Ücretsiz fatura + 7 Trusted Advisor kontrolü (vaka yok) → `Basic`; mesai saatleri e-posta → `Developer`; en ucuz 7/24 teknik destek + tam Trusted Advisor → `Business`; havuz TAM + `<30 dk` → `Enterprise On-Ramp`; adanmış TAM + `<15 dk` + Concierge → `Enterprise`.

### 4.3 Çözüm Mimarisi & Ağ/Depolama/Veritabanı Sınırları (`SAA-C03` Kaynaklı)
- **Ağ Topolojisi & Endpoint Sınırları:** `VPC Peering` geçişken (transitive) değildir ve çakışan CIDR'lere izin vermez; 5+ VPC veya hibrit merkez için `AWS Transit Gateway`, çakışan CIDR'lerde tek yönlü L4 özel servis sunumu için `AWS PrivateLink`, proxy'siz L7 mikroservis ağı (mTLS + IAM AuthZ) için `Amazon VPC Lattice` seçilir. `S3` ve `DynamoDB` için VPC içi özel erişimde ücretsiz `Gateway VPC Endpoint` (`$0`); diğer servisler veya Direct Connect/VPN üzerinden `on-prem -> S3` erişimi için ücretli `Interface VPC Endpoint` kullanılır. `Direct Connect` varsayılan olarak şifresizdir (transit şifreleme için üzerine `Site-to-Site VPN` veya `MACsec` gerekir).
- **Yük Dengeleme & Kenar Performansı:** Katman 7 path/host routing + WAF + Lambda hedefi → `ALB`; Katman 4 ultra düşük gecikme TCP/UDP + statik Elastic IP + kaynak IP koruma → `NLB`; Katman 3 üçüncü parti sanal firewall/IDS/IPS (GENEVE) → `GWLB`. HTTP/statik medya önbellekleme + SSE-KMS destekli S3 koruma → `Amazon CloudFront + OAC` (eski OAI yerine!); önbelleklenmeyen küresel TCP/UDP + 2 statik Anycast IP + `<1 sn` bölge failover → `AWS Global Accelerator`.
- **Veritabanı & Önbellek Sınırları:** `RDS Multi-AZ` (senkron yedek, otomatik failover, okuma YOK) vs `RDS Read Replica` (asenkron, manuel promote, okuma ölçekleme). `Aurora Global Database` (`<1 sn` okuma replikasyonu, `<1 dk` DR terfisi). `DynamoDB DAX` (kod değiştirmeden mikrosaniye NoSQL okuma; Strongly Consistent veya RDS için kullanılmaz!) vs `ElastiCache for Redis` (Sorted Sets/Leaderboard, Multi-AZ failover, RDS önü). Lambda'dan RDS bağlantı tükenmesini önleme → `Amazon RDS Proxy`.
- **Depolama & DR Sınırları:** Tek EC2 kalıcı blok (`gp3` taban 3K IOPS; SAP HANA 256K IOPS `io2 Block Express`; geçici NVMe `Instance Store`), Multi-AZ Linux NFS (`Amazon EFS`), Windows SMB + AD (`FSx for Windows`), S3 + HPC POSIX (`FSx for Lustre`), çoklu protokol (`FSx for NetApp ONTAP`). `S3 Intelligent-Tiering` (öngörülemez erişim, `$0` geri alma), `Glacier Instant Retrieval` (nadir ama `ms` erişim), `Glacier Deep Archive` (12–48 saat, 180 gün min). DR sırası: `Backup & Restore` (`saatler`) → `Pilot Light` (`veri canlı, sunucu kapalı`) → `Warm Standby` (`küçültülmüş tam yığın açık`) → `Multi-Site Active-Active` (`~0 kesinti`).
- **IAM & Şifreleme Sınırları:** `AWS Organizations SCP` izin vermez, yalnızca üye hesaplardaki (Root dahil) maksimum izin tavanını keser (Management Account hariç!). `IAM Permission Boundaries` geliştiricinin yetki yükseltmeden rol yaratmasını sınırlar. Üçüncü parti Cross-Account erişiminde Confused Deputy koruması → `sts:ExternalId`. Mevcut şifresiz RDS/EBS yerinde şifrelenemez (Snapshot → KMS Şifreli Kopya → Yeni DB/EBS). Tek kiracılı FIPS 140-2 Level 3 donanım HSM → `AWS CloudHSM`.

### 4.4 Geliştirici, Serverless, DynamoDB ve CI/CD Sınırları (`DVA-C02` Kaynaklı)
- **Lambda & Event Source Mapping Sınırları:** Handler dışı global scope başlatma → `Execution Context Reuse`; `/tmp` (`512 MB–10 GB` geçici) vs. `Amazon EFS` (`>10 GB` kalıcı/paylaşımlı VPC); `Lambda Layers` (max 5, toplam açılmış limit `250 MB` içine dahildir) vs. `Lambda Container Image` (`10 GB`); `Reserved Concurrency` (garanti tavan, `0` = kapat) vs. `Provisioned Concurrency` (sıfır cold start, saatlik ücret, `$LATEST` değil Alias/Version) vs. `Lambda SnapStart` (Java 11+, Python 3.12+, .NET 8+ CRaC/`snapshot_restore_py` hook'larıyla düşük maliyetli sub-second cold start). Asenkron hata/başarı yönlendirmesi → `Lambda Destinations` (DLQ sadece ham hata payload'u yollar); SQS kısmi hata → `ReportBatchItemFailures` (`batchItemFailures`); Kinesis/DDB Streams zehirli kayıt → `BisectBatchOnFunctionError` + `MaximumRetryAttempts`.
- **API Gateway & Cognito Sınırları:** `HTTP API` (~%70 ucuz, JWT/OIDC, VTL/Cache/Usage Plan YOK) vs. `REST API` (API Key/Usage Plan, Stage Caching, VTL Non-Proxy, WAF, Private) vs. `WebSocket API` (`@connections`). Lambda Proxy dönüşü `{statusCode, headers, body(string)}` olmazsa `502 Bad Gateway`; sert entegrasyon limiti **29 saniye** (`504 Gateway Timeout`). `Cognito User Pools` (giriş/MFA -> JWT) vs. `Cognito Identity Pools` (JWT -> STS geçici IAM kimlik bilgisi + `dynamodb:LeadingKeys`). ECS `Task Execution Role` (ECR/CloudWatch ajanı) vs. `Task Role` (uygulama kodu API izni).
- **DynamoDB & KMS Geliştirici Matematiği:** `1 RCU` = `4 KB` Strongly Consistent (veya 2x Eventually Consistent); `1 WCU` = `1 KB`; Transaction = 2x. `FilterExpression` RCU DÜŞÜRMEZ! `LSI` (oluşturmada, max 5, 10 GB, aynı PK, Strongly Consistent OK) vs. `GSI` (sonradan eklenir, farklı PK, yalnızca Eventually Consistent, GSI WCU dolarsa ana tablo throttle yer!). Eşzamanlı ezilmeyi önleme → Optimistic Locking (`ConditionExpression` + `version`). `kms:Encrypt` max **4 KB**; büyük veri için Envelope Encryption (`kms:GenerateDataKey`). KMS CMK Key Policy delegasyon vermedikçe IAM Admin bile erişemez! Otomatik RDS şifre rotasyonu → `Secrets Manager` (`SSM Parameter Store` rotasyon yapmaz).
- **CI/CD & Gözlemlenebilirlik Sınırları:** `CodeBuild` (`buildspec.yml`: `install/pre_build/build/post_build`, Docker için `privilegedMode: true`, sırlar `env.secrets-manager`) vs. `CodeDeploy` (`appspec.yml`: EC2 `BeforeInstall->Install->AfterInstall->ApplicationStart->ValidateService`; Lambda/ECS `BeforeAllowTraffic->AllowTraffic->AfterAllowTraffic` + `PutLifecycleEventHookExecutionStatus`; `Canary` vs. `Linear`). Cross-Account CodePipeline Artifact Bucket'ta `CMK` şarttır (`aws/s3` çalışmaz). `AWS X-Ray Annotations` (indekslenir/filtrelenir) vs. `Metadata` (indekslenmez); `CloudWatch EMF` (`PutMetricData` gecikmesi olmadan stdout'tan asenkron metrik).

### 4.5 Operasyon, Gözlemlenebilirlik, SSM ve CloudFormation Sınırları (`SOA-C02` Kaynaklı)
- **CloudWatch & Otomatik Düzeltme (Remediation) Sınırları:** Standart veya 1-dk `Detailed Monitoring` yalnızca hipervizör metriklerini görür; EC2 RAM (Memory) ve disk doluluğu için `Unified CloudWatch Agent` + `CloudWatchAgentServerPolicy` şarttır (`AWS Compute Optimizer`'ın RAM önerisi üretmesi için de bu ajan zorunludur!). Log desenlerini sayıp alarm kurma → `Metric Filter`; gerçek zamanlı Lambda/Firehose/OpenSearch akışı → `Subscription Filter`; çoklu alarmı `AND/OR` ile birleştirip gürültüyü azaltma → `Composite Alarms`. `StatusCheckFailed_System` (donanım arızası) → `EC2 Recover` (aynı Instance ID/IP korunur); `StatusCheckFailed_Instance` (OS hatası) → `EC2 Reboot`. Uyumsuzlukta kod yazmadan otomatik düzeltme → `AWS Config + SSM Automation Runbook`.
- **Systems Manager (SSM) & CloudFormation Sınırları:** Bastion/SSH olmadan kabuk erişimi → `SSM Session Manager` (Private subnet'te `AmazonSSMManagedInstanceCore` + 3 VPC Interface Endpoint: `ssm`, `ssmmessages`, `ec2messages`!). Çalışan sunucularda paralel OS komutu → `SSM Run Command`; sürekli istenen yapılandırma durumu → `SSM State Manager`; onay gecikmeli planlı OS yaması → `SSM Patch Manager` (`Patch Baselines` + `Maintenance Windows`); çok adımlı AWS API iş akışı → `SSM Automation`; yeni Golden AMI boru hattı → `EC2 Image Builder`. CloudFormation'da `DeletionPolicy: Retain` yalnızca `DeleteStack` sırasında korur; güncellemede (`UpdateStack`) kaynak yenilenirse (`Replacement`) eski veriyi korumak için `UpdateReplacePolicy` şarttır! `DependsOn` OS kurulumunu beklemez; `UserData` bitene kadar beklemek için `CreationPolicy + cfn-signal` gerekir. Manuel konsol değişikliği tespiti → `Drift Detection`; güncelleme etki önizlemesi → `Change Sets`.
- **Dayanıklılık, WORM & Ağ Sorun Giderme Sınırları:** ELB arkasındaki ASG'de web uygulaması çökünce yenilenmesi için `Health Check Type = ELB` açılmalıdır (varsayılan `EC2` uygulama çöküşünü görmez!). Kapanış öncesi log yükleme → `ASG Lifecycle Hook (Terminating:Wait)`; ağır açılış hızlandırma → `ASG Warm Pools (Stopped)`; aktif istekleri düşürmeme → `ELB Deregistration Delay`. Root kullanıcının bile silemeyeceği WORM kilidi → `S3 Object Lock / Backup Vault Lock (Compliance Mode)` (`Governance Mode` özel IAM izniyle aşılabilir). Şifreli EBS/RDS snapshot'ını başka hesaba paylaşmak için `Customer Managed Key (CMK)` gerekir (`aws/ebs` paylaşılamaz!). Private Subnet IPv6 yalnızca çıkış → `Egress-Only Internet Gateway` (NAT GW IPv6 içindir DEĞİL!). Flow Logs'ta gelen `ACCEPT` + geçici portta dönüş `REJECT` → `Stateless NACL` outbound/inbound geçici portlar (`1024-65535`) eksiktir; tekil saldırgan IP'sini engelleme → `NACL Explicit Deny` (SG'de Deny yoktur!). Interface Endpoint Private DNS için VPC `enableDnsSupport` + `enableDnsHostnames` ikisi de `true` olmalıdır.

### 4.6 Veri Mühendisliği, Streaming, ETL ve Lakehouse Sınırları (`DEA-C01` Kaynaklı)
- **Streaming & Ingestion Sınırları:** Saniye altı gerçek zamanlı akış, özel KCL tüketicisi, `Enhanced Fan-Out` (tüketici başı `2 MB/sn` HTTP/2 push) ve 24s–365g yeniden oynatma (replay) → `Amazon Kinesis Data Streams` (`1 MB/sn` yazma / `2 MB/sn` paylaşımlı okuma per shard; `Hot Shard` için yüksek kardinaliteli `PartitionKey` + `SplitShard`; tüketici gecikmesi metriği = `GetRecords.IteratorAgeMilliseconds`). Kod yazmadan ve shard yönetmeden min `60 sn / 1 MB` tamponlayarak S3/Redshift/OpenSearch/Iceberg'e yakın gerçek zamanlı teslimat → `Amazon Data Firehose`. Mevcut Kafka / Kafka Connect göçü → `Amazon MSK`; canlı DB sürekli `CDC` → `AWS DMS`; SaaS -> S3/Redshift kodsuz alım → `Amazon AppFlow`; Aurora/RDS/DynamoDB -> Redshift ETL'siz senkronizasyon → `Redshift Zero-ETL`.
- **ETL, Orkestrasyon & Format Sınırları:** Sunucusuz Spark + Data Catalog (`DynamicFrame` `ResolveChoice`/`Relationalize` + `Job Bookmarks` + `Flex Execution` ~%34 ucuz; milyonlarca küçük dosya OOM çözümü `groupFiles: 'inPartition'` + Compaction) → `AWS Glue`; kodsuz görsel veri hazırlama/profilleme → `AWS Glue DataBrew`; özel Spark/Hadoop/C++ + `Spot Task` düğümleri (`Core` On-Demand kalır!) → `Amazon EMR`. AWS yerel sunucusuz orkestrasyon → `AWS Step Functions (Standard)`; mevcut Python Apache Airflow DAG göçü → `Amazon MWAA`. Analitik S3/Athena tarama maliyeti düşürme → `Apache Parquet / ORC` (columnar) + `Partitioning` + `Partition Projection` + `Athena Workgroups` tarama limiti; akış serileştirme ve şema evrimi → `Apache Avro` + `Glue Schema Registry`; S3 üzerinde ACID `DELETE/UPDATE` (GDPR) ve `Time Travel` → `Apache Iceberg / Amazon S3 Tables`.
- **Redshift, Kalite, Güvenlik & Yönetişim Sınırları:** İki büyük tabloyu aynı anahtarda JOIN → `DISTSTYLE KEY`; küçük boyut tablosu → `DISTSTYLE ALL`; JOIN yoksa → `DISTSTYLE EVEN`; tarih filtreli seri sorgular → `Compound Sort Key`; çoklu bağımsız filtre → `Interleaved Sort Key`; S3 -> Redshift yükleme `COPY`, Redshift -> S3 Parquet arşiv `UNLOAD`; kısa sorgu önceliği `SQA` + kötü sorgu kesme `WLM QMR`; yoğun eşzamanlılık → `Concurrency Scaling`; tekrarlı agregasyon → `Materialized Views`; BI bellek önbelleği → `QuickSight SPICE`. Bildirimsel veri kalitesi kuralları + karantina → `AWS Glue Data Quality (DQDL)`; ETL içi PII maskeleme → `Glue DetectPII`; S3'te duran PII keşfi → `Amazon Macie`. Satır/sütun/hücre bazlı S3 erişimi → `AWS Lake Formation` (`IAMAllowedPrincipals` kaldırılmalı + `LF-Tags`); S3 KMS maliyeti %99 düşürme → `S3 Bucket Keys`; S3 nesne erişim denetimi → `CloudTrail S3 Data Events`; ham veri paylaşmadan iş ortağı analizi → `AWS Clean Rooms`; kurumsal veri ürünü portalı → `Amazon DataZone`.

### 4.7 MLOps, SageMaker Dağıtım, Veri Hazırlama ve Model İzleme Sınırları (`MLA-C01` Kaynaklı)
- **Veri Hazırlama, Alım & Sızıntı Önleme Sınırları:** Büyük S3 veri setini yerel EBS'e indirmeden aktarma → `Pipe Mode` (`RecordIO-Protobuf` akışı) vs. `Fast File Mode` (POSIX `open/read` arayüzü korunarak talep anında akış); çok düğümlü GPU eğitiminde milyonlarca küçük dosya + sub-ms POSIX I/O → `Amazon FSx for Lustre` (`EFS` Studio ev dizinleri içindir!). SageMaker yerleşik `XGBoost` CSV formatında **başlık satırı (header) OLMAMALI** ve **hedef sütun ilk sütunda (kolon 0)** olmalıdır. Görsel ML özellik mühendisliği + Target Leakage raporu → `SageMaker Data Wrangler`; özel Sklearn/PySpark betikleri → `SageMaker Processing Jobs`; eğitim-servis sapmasını (`Training-Serving Skew`) önleme → `SageMaker Feature Store` (`Online Store` ms canlı okuma vs. `Offline Store` S3 Parquet + `EventTime` point-in-time). Yüksek kardinaliteli kategoriler için `One-Hot` yerine `Target Encoding / Feature Hashing`; aykırı değerlerde `RobustScaler`. **Data Leakage Altın Kuralı:** `Train/Val/Test` bölmesini HER ZAMAN **ÖNCE** yap (zaman serisinde kronolojik!), `SimpleImputer` / `Scaler` / `SMOTE` yalnızca `Training` split üzerinde `fit` edilir! Etiketleme → `SageMaker Ground Truth` (Active Learning); canlı düşük güvenli tahminlerde HITL → `Amazon A2I`.
- **Model Geliştirme, Dağıtık Eğitim & Değerlendirme Sınırları:** Yönetilen konteynerde kendi PyTorch/TF betiğini çalıştırma → `Script Mode` (yalnızca özel C++/desteklenmeyen kütüphanede `BYOC`). Kötü denemeleri erken durdurup bütçe koruyan HPO → `Hyperband` (`Bayesian` az denemeyle akıllı arama; `Grid` üstel maliyet!). Kesintiye dayanıklı %90 ucuz eğitim → `Managed Spot Training` + `checkpoint_s3_uri` + `MaxWaitTimeInSeconds > MaxRuntimeInSeconds`. Model tek GPU'ya sığıyor ama veri büyükse → `SMDDP` (Data Parallelism); model ağırlıkları tek GPU VRAM'ine sığmıyorsa → `SMP` (Model Parallelism). Eğitim içi vanishing gradient/I/O darboğazı → `SageMaker Debugger (Rules & Profiler)`; koşum kıyaslama → `SageMaker Experiments`. Aşırı dengesiz sınıflandırmada `Accuracy` (ve tek başına `ROC-AUC`) yerine `PR-AUC / F1`; yeniden eğitmeden `Recall` artırma = karar eşiğini düşürmek (`0.5 -> 0.25`); regresyonda büyük hatayı ağır cezalandırma = `RMSE` (`MAE` aykırı değerlere dayanıklı).
- **Dağıtım, Orkestrasyon, İzleme & Güvenlik Sınırları:** `Real-Time` (`<6 MB`, `<60 sn`, sürekli trafik), `Serverless` (`<4 MB`, `<60 sn`, aralıklı, scale-to-zero, GPU yok/cold start var), `Asynchronous` (`<=1 GB`, `<=1 saat`, S3 kuyruk + SNS, min=0), `Batch Transform` (çevrimdışı S3). Binlerce seyrek benzer model → `Multi-Model Endpoints (MME)`; ardışık 2-15 farklı konteyner → `Multi-Container Endpoints (MCE)`; paylaşılan GPU'da modele özel kaynak dilimi ve bağımsız Auto Scaling → `Inference Components`. Eski `Elastic Inference` emekli edilmiştir → `AWS Inferentia (ml.inf2) + Neuron SDK` + `SageMaker Inference Recommender`. Target Tracking Auto Scaling metriği → `SageMakerVariantInvocationsPerInstance`; sıfır müşteri riskli canlı doğrulama → `Shadow Testing`; `Blue/Green Guardrails` (`Canary`/`Linear` + CloudWatch Auto-Rollback) vs `Production Variants (A/B)`. `SageMaker Pipelines` (`ConditionStep` + `Step Caching` + `Model Registry`) + `EventBridge` (onay/alarm tetikleme) vs `Step Functions` (çoklu AWS servisi). `Model Monitor`: `Data Quality` (etiketsiz `Data Drift`) vs `Model Quality` (`Concept Drift`, Ground Truth şart!) vs `Feature Attribution Drift` (SHAP/NDCG) — tümü `Data Capture` gerektirir! Güvenlik: Mutlak sıfır giden ağ = `EnableNetworkIsolation=True` (VPC içi RDS gerekiyorsa açma, `VpcConfig` + VPC Endpoints kullan!); düğümler arası şifreleme = `EnableInterContainerTrafficEncryption=True`; en az ayrıcalıklı roller = `SageMaker Role Manager`; 7/24 esnek indirim = `SageMaker Savings Plans`; idle maliyet önleme = `Studio Idle Auto-Shutdown`.

### 4.8 Kurumsal Çoklu Hesap, Hibrit Ağ, Göç ve Dayanıklılık Sınırları (`SAP-C02` Kaynaklı)
- **Çoklu Hesap Yönetişimi, IAM & FinOps Sınırları:** `AWS Organizations SCP` izin VERMEZ, yalnızca üye hesaplardaki (Root dahil) maksimum izin tavanını keser — ancak **Management Account'a ve Service-Linked Role'lere ASLA etki etmez**! Geliştiricilerin yetki yükseltmeden rol yaratması → `IAM Permissions Boundary`; üçüncü parti Confused Deputy koruması → `sts:ExternalId`; organizasyon içi tek satır kaynak kısıtı → `aws:PrincipalOrgID`. `AWS Control Tower` 3 guardrail katmanı: `Preventive (SCP)` / `Detective (Config)` / `Proactive (CFN Hooks)`. `CloudFormation StackSets`: yeni hesap OU'ya katılınca otomatik dağıtım → `SERVICE_MANAGED + AutoDeployment` (`SELF_MANAGED` manuel rol ister). `AWS Organizations Tag Policies` etiketsiz kaynak açılışını ENGELLEMEZ (bunun için `aws:RequestTag` Null kontrolüyle `SCP Explicit Deny` şarttır!). Consolidated Billing'de RI/SP paylaşımını izole etmek için yeni Organization gerekmez → Management Account'tan `Discount Sharing` kapatılır. Aynı VPC içi Cross-AZ trafik `$0.01/GB`x2 (`$0.02/GB`) ücretlendirilir; `S3 Storage Lens` + `AbortIncompleteMultipartUpload` hayalet S3 faturasını keser; `Compute Optimizer` RAM önerisi için `Unified CloudWatch Agent` şarttır; durdurulan RDS 7 gün sonra otomatik başlar.
- **Hibrit Ağ & BGP Sınırları:** `Transit Gateway` Inspection VPC'de stateful firewall asimetrisini önleme → `TGW Appliance Mode` (+ `GWLB` GENEVE); TGW Inter-Region Peering dinamik BGP yapmaz (statik route gerekir); çoklu VPN ölçekleme → `ECMP`. `Direct Connect`: tek VPC → `Private VIF`, S3 genel IP → `Public VIF`, çoklu bölge TGW → `Transit VIF + DX Gateway`; transit şifreleme → `MACsec` (L2) veya DX üzeri `IPsec VPN`; ofisler arası doğrudan bağ → `DX SiteLink`. BGP yol seçimi: en spesifik prefix (`Longest Prefix Match`) ilk kazanır; eşit prefixte on-prem -> AWS çıkışı için `Local Preference` (yüksek kazanır), AWS -> on-prem dönüşü için yedekte `AS_PATH Prepending` (kısa AS_PATH kazanır!). On-prem -> S3 özel IP erişimi için `Gateway Endpoint` ÇALIŞMAZ, `Interface VPC Endpoint (PrivateLink)` gerekir! Hibrit DNS: on-prem -> AWS Private Hosted Zone = `Route 53 Resolver Inbound Endpoint`; VPC -> on-prem AD = `Outbound Endpoint + Forwarding Rules` (RAM ile paylaşılır!). Çakışan CIDR'da tek yönlü L4 → `PrivateLink`; statik 2 Anycast IP + TCP/UDP + `<1 sn` bölge failover → `Global Accelerator`; CloudFront ALB bypass önleme → `CloudFront Managed Prefix List + Custom Header`.
- **Dayanıklılık, Göç & Modernizasyon Sınırları:** `Pilot Light` (DB canlı, compute kapalı) vs `Warm Standby` (küçültülmüş tam yığın açık) vs `Active-Active`. DNS önbelleğini aşan trafik anahtarı & kota doğrulama → `Route 53 ARC (Routing Controls + Readiness Checks)`; küresel tek S3 uç noktası → `S3 Multi-Region Access Points (MRAP)`; S3 15 dk SLA → `CRR + RTC` (eski dosyalar için `S3 Batch Replication`); Aurora `Managed Planned Failover` (`RPO=0`); mevcut şifresiz S3 nesnelerini yerinde şifreleme → `S3 Batch Operations (Copy)`. Göç keşfi: TCO/lisans iş vakası → `AWS Migration Evaluator`; süreç/ağ soketi bağımlılık haritası → `Application Discovery Service (Agent-Based)`. Sunucu Rehost → `AWS MGN`; on-prem DR + failback → `AWS DRS`; VMware vSphere dönüştürmeden taşıma → `Relocate (VMware Cloud on AWS)`; heterojen DB prosedür/şema dönüştürme → `AWS SCT` + veri/CDC → `AWS DMS` (`Full LOB` yerine hızlı `Limited LOB Mode`!); NetApp çoklu protokol (NFS+SMB+iSCSI+SnapMirror) → `FSx for NetApp ONTAP`; `>15 dk` konteyner toplu işi → `ECS Fargate` (`EKS` yalnız K8s/Helm varsa!); aşamalı monolit bölme → `Strangler Fig (Migration Hub Refactor Spaces)`; yapıştırıcı Lambda'sız olay yönlendirme → `EventBridge Pipes`.

### 4.9 DevOps Otomasyonu, CI/CD, IaC, Merkezi Loglama ve Olay Yanıtı Sınırları (`DOP-C02` Kaynaklı)
- **CI/CD, Yapıt & Dağıtım Sınırları:** Harici GitHub/GitLab/Bitbucket entegrasyonunda PAT saklamak yerine `AWS CodeConnections` + `CodePipeline V2` Git Triggers (`filePaths`/`branch`/`tag`) seçilir (`CodeCommit` Kasım 2025'te tekrar GA olsa da harici Git'te CodeConnections standarttır). Çapraz hesap CodePipeline Artifact S3 kovasında `aws/s3` ÇALIŞMAZ — `Customer Managed KMS Key (CMK)` + hedef role `kms:Decrypt` şarttır; `Manual Approval` 7 günde zaman aşımına uğrar; aynı `runOrder` paralel çalışır. `CodeBuild`: Docker derlemesi için `privilegedMode: true` + `LOCAL_DOCKER_LAYER_CACHE`; özel VPC içi RDS testi için `VpcConfig`; `build` fazı başarısız olsa da `post_build` fazı çalışır (`reports` JUnit/JaCoCo). Özel npm/PyPI/Maven önbellekli depo → `AWS CodeArtifact` (+ PrivateLink); değiştirilemez ECR imaj etiketi → `IMMUTABLE` (+ çapraz hesap `ECR Repository Policy`). `CodeDeploy`: EC2 (`BeforeInstall -> Install -> AfterInstall -> ApplicationStart -> ValidateService`) vs ECS/Lambda (`BeforeAllowTraffic -> AllowTraffic -> AfterAllowTraffic` + zorunlu `codedeploy:PutLifecycleEventExecutionStatus`, yoksa 1 saat timeout!); Blue/Green geri almayı bozmamak için geriye uyumlu DB şeması (`Expand and Contract`).
- **IaC, Yapılandırma Yönetimi & Çoklu Hesap Sınırları:** CloudFormation `DeletionPolicy: Retain/Snapshot` yalnız `DeleteStack`'i korur; `UpdateStack` sırasında kaynak yenilenirse (`Replacement`) eski veriyi korumak için **`UpdateReplacePolicy`** şarttır! `DependsOn` `UserData` bitişini beklemez → `CreationPolicy + cfn-signal` (`cfn-hup` metadata güncellemelerini dinler). Dış API çağrısı / DB kullanıcısı açma → `Custom Resource` (Lambda yanıt dönmezse 1 saat asılır!); şablon metnini önceden dönüştürme → `Macros (Transform)`. Aktif `Fn::ImportValue` ile bağlı `Export` değiştirilemez/silinemez (gevşek bağ için `SSM Parameter Store`). `Stack Policy` takılınca `Allow` verilmeyen tüm kaynaklar kilitlenir. Çoklu hesap otomatik OU dağıtımı → `StackSets SERVICE_MANAGED + AutoDeployment + Delegated Admin`; yetkisiz self-servis ürün → `Service Catalog Launch Constraint`; mikroservis platform şablonları → `AWS Proton`. `SSM`: anlık komut `Run Command`, 30 dk sürekli durum `State Manager`, onay gecikmeli yama `Patch Manager + Maintenance Windows`, çok adımlı AWS API iş akışı `Automation`, Golden AMI hattı `EC2 Image Builder` (`OpsWorks` legacy/göç bağlamındadır!).
- **Dayanıklılık, Merkezi Gözlemlenebilirlik, Olay Yanıtı & DevSecOps Sınırları:** Private VPC içi kaynakta Route 53 Endpoint Health Check ÇALIŞMAZ → `CloudWatch Alarm-Based Health Check` seçilir. `ASG`: uygulama çöküşü için `Health Check Type = ELB`; kapanma öncesi log yükleme `Terminating:Wait` Lifecycle Hook (`CompleteLifecycleAction`); hızlı ağır açılış `Warm Pools (Stopped)` (Spot ile çalışmaz!); `Instance Refresh` ile yeni AMI yayılımı; Root dahil silinemez yedek `AWS Backup Vault Lock (Compliance Mode)`. Log kopyalamadan çapraz hesap canlı izleme → `CloudWatch OAM`; Lambda `PutMetricData` gecikmesini sıfırlama → `CloudWatch EMF`; Log Group başına max **2** `Subscription Filter` (3+ hedef için `Kinesis Data Streams` fan-out); Top-N IP/Hot Key → `Contributor Insights`; X-Ray aranabilir etiket `Annotations` (`Metadata` indekslenmez); CloudTrail log değişmezlik kanıtı → `Log File Integrity Validation (Digest)` + `Data Events`. Lambda'sız EventBridge mesaj biçimlendirme → `Input Transformer`; SQS/Kinesis -> Step Functions glue Lambda'sız bağlama → `EventBridge Pipes`; küresel `aws.health` olayları `us-east-1`'e düşer! Kodsuz uyumluluk düzeltmesi → `AWS Config + SSM Automation`; GuardDuty ele geçirilmiş EC2 → ASG `Detach` + `Quarantine SG` + `Detach IAM Role` + `EBS Snapshot` (ASLA `Terminate` etme!). ECS `CannotPullContainerError` → `Task Execution Role` + `ecr.api`/`ecr.dkr`/`S3 Gateway Endpoint`. CI/CD şifresiz kimlik → `IAM OIDC (AssumeRoleWithWebIdentity)`; geliştirici rol tavanı → `Permissions Boundary`; EC2+ECR+Lambda CVE tarama → `Inspector v2`; ASFF kokpiti → `Security Hub (Cross-Region Aggregation)`; imzalı Lambda paket zorlaması → `AWS Signer`; `Secrets Manager` 4 adımlı rotasyon (`createSecret -> setSecret -> testSecret -> finishSecret`) VPC içi Lambda'da `secretsmanager` Interface Endpoint ister!

### 4.10 İleri Ağ, BGP, Direct Connect, TGW/Cloud WAN ve DNS Sınırları (`ANS-C01` Kaynaklı)
- **BGP & Direct Connect Sınırları:** BGP yol seçiminde **Longest Prefix Match** her zaman ilk kazanır (VPN `/25`, DX `/16`'yı ezer!); eşit prefixte AWS dönüş yönü (`AWS -> On-Prem`) için **`7224:7300` (Yüksek) > `7224:7200` (Orta) > `7224:7100` (Düşük)** toplulukları `AS_PATH`'ten ÖNCE değerlendirilir; `On-Prem -> AWS` çıkışı ise yerel router `Local Preference` ile seçilir. Public VIF anons kapsamı: `7224:9100` (yerel bölge) / `9200` (kıta) / `9300` (küresel) ve AWS rotaları `NO_EXPORT` (`65535:65281`) ile gelir. Private/Transit VIF'te max **100** (Public VIF'te **1000**) BGP öneki aşılırsa BGP oturumu `Idle`'a düşer (Route Summarization şart!). `DXGW` başına max **20 VGW** ve **6 TGW** (tarihsel sınır 3) bağlanır; ancak `DXGW` iki TGW arasında transit yapmaz (bölge-bölge VPC trafiği için `TGW Inter-Region Peering + Statik Rota` gerekir!). Transit VIF yalnız Dedicated veya `>=1 Gbps` Hosted Connection'da çalışır; `MACsec (IEEE 802.1AE)` yalnız `10G/100G Dedicated / LAG`'da çalışır (`1G/Hosted` şifrelemesi için `VPN over DX`!). Milisaniyede failover için `BFD`; şubeler arası omurga için `DX SiteLink`; `%99.99 SLA` için **en az 2 farklı DX lokasyonunda 4 bağlantı** gerekir.
- **TGW, Cloud WAN, MTU & Yük Dengeleme Sınırları:** Bir TGW Attachment en fazla **1** TGW Route Table'a `Associate` olur, ama N tabloya `Propagate` olabilir (izole segment için `Default Association/Propagation` kapat!). Merkezi Inspection VPC'de stateful firewall asimetrisini önlemek için **`TGW Appliance Mode`** şarttır; IGW girişini firewall'a sokmak için **`IGW Edge Association Route Table`** gerekir. `GWLB` UDP port **6081 (`GENEVE`)** kullanır; `VPC Traffic Mirroring` UDP **4789 (`VXLAN`)** kullanır ve yalnız **Nitro** örneklerde çalışır. MTU sınırları: VPC Jumbo `9001` bayt, TGW `8500` bayt, Internet `1500` bayt, IPsec VPN `~1420` bayt; küçük `ping` geçip büyük aktarım/TLS donuyorsa `ICMP Type 3 Code 4 (Fragmentation Needed)` blokludur (`TCP MSS Clamping` gerekir!). `NLB`: Cross-Zone LB varsayılan **KAPALI**, TCP idle timeout sabit **350 sn**, aynı VPC hairpinning için Client IP Preservation kapatılıp `Proxy Protocol v2` açılır. Çakışan CIDR'da L4 tek yönlü `PrivateLink`, L7 IAM AuthZ `VPC Lattice`, küresel politika güdümlü SD-WAN `AWS Cloud WAN` (`Segments` + `Network Function Groups` `send-via`), IPv6-to-IPv4 `DNS64 + NAT64 (64:ff9b::/96)`, EKS IP tükenmesi `Secondary CIDR (100.64.0.0/10) + Custom Networking` veya `IPv4 Prefix Delegation (/28)` seçilir.
- **Hibrit DNS, Kenar, İzleme & Güvenlik Sınırları:** Split-Horizon DNS'te PHZ tanımlıysa `Public Hosted Zone`'a fallback YOKTUR (`NXDOMAIN`). VPC'ye aynı alan adı için hem PHZ hem `FORWARD` kuralı bağlanırsa **`FORWARD` kuralı PHZ'yi ezer** (alt alanı kurtarmak için daha spesifik `SYSTEM` kuralı gerekir!). Çapraz hesap PHZ AWS RAM ile paylaşılmaz (`CreateVPCAssociationAuthorization + AssociateVPCWithHostedZone`); Resolver Endpoint SG'sinde **hem UDP hem TCP port 53** ve en az **2 AZ** şarttır. CloudFront ACM sertifikası ve Route 53 DNSSEC KSK (`ECC_NIST_P256`) yalnız **`us-east-1`** bölgesinde olur; CloudFront ALB bypass önlemek için `Prefix List + Custom Origin Header` şarttır; HTTP dışı TCP/UDP ve 2 statik Anycast IP için `Global Accelerator`. Flow Logs NAT arkasındaki gerçek IP'yi görmek için `pkt-srcaddr`/`pkt-dstaddr` (`169.254.169.254` ve `.2` DNS kaydedilmez!); tüm VPC'de istenmeyen yolu denetlemek için `Network Access Analyzer` (`Reachability Analyzer` 1-to-1 nokta içindir!); Prefix List SG kotasından **`MaxEntries`** kadar yer; `AWS Firewall Manager` için tüm hesaplarda `AWS Config` şarttır.

### 4.11 Güvenlik Mimarisi, IAM Değerlendirme Mantığı, KMS ve Olay Müdahale Sınırları (`SCS-C02` Kaynaklı)
- **Olay Müdahalesi (IR), Tespit & Merkezi Loglama Sınırları:** Ele geçirilmiş EC2 örneğini ASLA hemen `Terminate` veya `Reboot` etme (uçucu RAM belleği silinir!): Doğru sıra `ASG DetachInstances` -> `Quarantine SG` (sıfır kural) -> `Disassociate IAM Instance Profile` -> `Memory Dump (AVML/LiME) + EBS Snapshot (CMK)` -> izole `Clean Room` hesabında analiz -> `Golden AMI`'dan yeniden kur. Sızdırılmış IAM Access Key'de anahtarı pasife almak aktif STS oturumlarını DURDURMAZ -> **`AWSRevokeOlderSessions` (`aws:TokenIssueTime` Explicit Deny)** şarttır! `GuardDuty` temel logları (CloudTrail, VPC Flow, DNS) doğrudan AWS arka planından okur (müşterinin açması gerekmez), ancak kendi başına trafiği bloklamaz; `Trusted IP List` yalnızca ağ bulgularını bastırır, S3/IAM için `Suppression Rule` gerekir; kök neden grafiği = `Amazon Detective`; EC2/ECR/Lambda CVE = `Inspector v2`. Küresel `IAM/STS/CloudFront/Route 53/Health` EventBridge olayları yalnız **`us-east-1`**'de üretilir! `Security Hub` standart kontrolleri için tüm üye hesap/bölgelerde **`AWS Config` şarttır**; şifreli SNS'e yazan CloudWatch Alarm için `aws/sns` değil **CMK + Key Policy `cloudwatch.amazonaws.com`** gerekir (`events.amazonaws.com` şifreli SQS için!). `S3 Server Access Logs` hedef kovada **SSE-KMS desteklemez** (`SSE-S3` zorunlu) ve aynı bölgede olmalıdır; bütünlüklü, hızlı S3 nesne denetimi = `CloudTrail S3 Data Events + SHA-256 Digest` (+ S3/Athena kurmadan SQL = `CloudTrail Lake`). `AWS WAF` log hedef adı **`aws-waf-logs-`** ile başlamak zorundadır; `VPC Flow Logs` `.2` DNS ve `169.254.169.254` IMDS trafiğini ASLA kaydetmez (`Route 53 Resolver Query Logs` gerekir).
- **Kenar, Ağ, Compute & IAM Politika Değerlendirme Sınırları:** `CloudFront -> S3 (SSE-KMS)` için eski `OAI` ÇALIŞMAZ (**`OAC` + S3 Bucket Policy + KMS Key Policy `cloudfront.amazonaws.com` `aws:SourceArn`** gerekir); `ALB Origin Bypass` önleme = `CloudFront Managed Prefix List (SG)` + gizli `Custom Origin Header (ALB Listener)`. `AWS WAF` doğrudan NLB veya EC2'ya bağlanamaz; `AWS Shield Advanced` = `DDoS Cost Protection` + `7/24 SRT` + `Route 53 Health Check`. EC2'dan kişisel IAM anahtarıyla dış S3 kovasına veri kaçırmayı durduran kapı **`S3 VPC Endpoint Policy` (`aws:PrincipalOrgID` & `aws:ResourceOrgID`)**'dir. `IMDSv2` SSRF koruması = `HttpTokens=required` + `HopLimit=1` (Docker/ECS bridge için `2`); `SSM Session Manager` private subnet'te 3 endpoint (`ssm`, `ssmmessages`, `ec2messages`) + KMS ister; host root/admin'den bile veri gizleme = `Nitro Enclaves + KMS PCR Attestation`. **IAM Politika Değerlendirme Sırası:** `Explicit Deny > Organizations SCP/RCP > Same-account Resource Policy > Permissions Boundary > Session Policy > Identity Policy > Implicit Deny`. Aynı hesapta Resource Policy `Allow` diyorsa Identity Policy'de izin olmasa da erişim ÇALIŞIR (KMS hariç; çapraz hesapta ise İKİ TARAF DA `Allow` demelidir!). 3. parti Confused Deputy = **`sts:ExternalId`**; `SourceIp`/`SourceVpce` Deny kuralının Athena/CFN'yi bozmasını önleme = **`aws:ViaAWSService: false`**; OIDC Trust Policy'de `sub` kısıtı şarttır; `S3 Presigned URL` ömrü alttaki STS oturumu bitince erken kesilir; geliştirici rol tavanı = `Permissions Boundary`.
- **KMS, CloudHSM, WORM & Çoklu Hesap Yönetişim Sınırları:** KMS CMK Key Policy'de `:root` delegasyonu silinirse `AdministratorAccess` bile anahtarı yönetemez ve kilitlenir (AWS Support gerekir!); `aws/ebs` & `aws/rds` varsayılan anahtarları **paylaşılamaz** (`CMK` şart!). `Origin: EXTERNAL` (BYOK) anahtarlarda **otomatik rotasyon YOKTUR** ve `DeleteImportedKeyMaterial` **ANINDA (0 gün)** siler (`ScheduleKeyDeletion` 7–30 gün bekler). `Asymmetric KMS` S3/EBS SSE-KMS'te çalışmaz ve otomatik dönmez. Tek kiracılı FIPS Level 3 donanım = `CloudHSM` (**quorum/şifre kaybolursa AWS KURTARAMAZ**, HA için min 2 AZ); AWS dışı HSM = `KMS External Key Store (XKS)`; çapraz bölge yerel çözme = `mrk-` Multi-Region Keys; `kms:ViaService` yalnız belirli servis üzerinden çözmeye izin verir; `S3 Bucket Keys` KMS maliyet/throttling'ini %99 keser (ancak `DSSE-KMS` ile kullanılmaz); eski şifresiz S3 nesneleri = `S3 Batch Operations Copy`. `S3 Object Lock Compliance Mode` & `Backup Vault Lock Compliance Mode` Root dahil silinemez (`Governance Mode` = `s3:BypassGovernanceRetention`). `Secrets Manager` 4 adımlı otomatik RDS rotasyonu yapar (private VPC'de `secretsmanager` Interface Endpoint ister). `Organizations SCP` Management Account ve Service-Linked Role'lere etki etmez; `aws:RequestedRegion` SCP'sinde `NotAction` ile küresel servisler (`IAM/STS/CloudFront/Route 53`) muaf tutulmalıdır; `Tag Policies` etiketsiz kaynağı engellemez (`SCP Null aws:RequestTag Deny` gerekir); `AWS Artifact` (AWS raporları & BAA) vs `AWS Audit Manager` (kendi hesabından sürekli kanıt); `Control Tower` (`Preventive=SCP`, `Detective=Config`, `Proactive=CFN Hooks`); `cfn-guard` + `Service Catalog Launch Constraint` + `{{resolve:secretsmanager:...}}`; ani harcama/kripto madencilik tespiti = `Cost Anomaly Detection + Budgets`.

### 4.12 İleri Veri Bilimi, EDA, Derin Öğrenme, Algoritma Seçimi ve ML Güvenliği Sınırları (`MLS-C01` Kaynaklı)
- **Veri Mühendisliği, Depolama & Alım Sınırları:** Saniye altı + replay + `Enhanced Fan-Out` (`IteratorAgeMilliseconds` tüketici gecikmesidir, shard ekleme değil tüketici paralelliği gerekir!) → `Kinesis Data Streams` (+ `Apache Flink` kayan pencere); kodsuz min `60 sn` S3 Parquet teslimatı → `Data Firehose`. Sunucusuz Spark ETL + Data Catalog → `AWS Glue`; özel Spark/Hadoop'ta **yalnız Task düğümleri Spot** (`Core` On-Demand kalır!) → `Amazon EMR`. S3'ten EBS indirmeden yüksek hızlı akış → `Pipe Mode (RecordIO-Protobuf)` (POSIX gerekirse `Fast File Mode`); milyonlarca küçük dosyada çok düğümlü GPU POSIX → `Amazon FSx for Lustre` (`EFS` Studio ev dizini içindir!). SageMaker yerleşik `XGBoost` & `Linear Learner` CSV'de **header OLMAMALI** ve **hedef sütun 0. indekste** olmalıdır! Eğitim öncesi Active Learning etiketleme → `SageMaker Ground Truth`; canlı düşük güvenli tahminlerde HITL → `Amazon A2I`; eğitim-servis sapmasını önleme → `SageMaker Feature Store` (`Online` ms vs `Offline` S3 Parquet + `EventTime`).
- **EDA, Özellik Mühendisliği & Veri Sızıntısı Sınırları:** Çarpık/aykırı sayısal eksikliklerde **Mean yerine Median**; ağır aykırı değerde `RobustScaler`; sağa çarpık pozitif veride `Log / Box-Cox`; `Box Plot` uzun üst bıyık = sağa çarpık (`Mean > Median`). `Min-Max [0,1]` (NN/KNN) vs `Z-Score Standardization` (Linear/SVM/PCA/K-Means — PCA öncesi zorunludur!); ağaç modelleri (`XGBoost`/`Random Forest`) **ölçekten bağımsızdır (scale-invariant)**! Yüksek kardinaliteli sırasız kategorilerde `One-Hot` yerine `Feature Hashing / Target Encoding`. Boyut indirgeme: `PCA` (denetimsiz doğrusal, üretim hattı) vs `LDA` (denetimli sınıf ayrımı) vs `t-SNE` (yalnız 2D/3D görselleştirme, yeni veriye genellenmez!). Korelasyon: `Pearson` (doğrusal, `y=x²` U-eğrisini kaçırır!) vs `Spearman` (monotonik/dayanıklı). **Data Leakage Altın Kuralı:** `Train/Val/Test` bölmesini İLK ADIMDA yap (zaman serisinde kronolojik!); `Imputer`, `Scaler`, `TargetEncoder` ve `SMOTE` **YALNIZCA Training split/fold içinde** uygulanır!
- **Modelleme, SageMaker Algoritmaları, Derin Öğrenme & Metrik Sınırları:** Çoklu dışlayıcı sınıf = `Multi-class (Softmax)` vs çoklu eşzamanlı etiket = `Multi-label (Sigmoid)`. SageMaker algoritmaları: tablo kralı `XGBoost`; L1 özellik seçimi (`l1`)/L2 shrinkage (`wd`) `Linear Learner`; seyrek CTR/öneri `Factorization Machines`; zaman serisi çoklu olasılıksal kantil `DeepAR` (JSON Lines/Parquet!); zaman serisi anomali `Random Cut Forest` (yalnız CPU!); şüpheli giriş IP'si `IP Insights`; Word2Vec/fastText `BlazingText`; konu modelleme `LDA (CPU)` vs `NTM (GPU)`; çeviri/özet `Seq2Seq (RecordIO+GPU)`; görsel etiket `ResNet` vs kutu `Object Detection (SSD)` vs **piksel maskesi `Semantic Segmentation (FCN/DeepLab)`**. Derin öğrenme: `Exploding Gradient (NaN)` → **`Gradient Clipping`**; `Vanishing Gradient` → `ReLU + BatchNorm + ResNet Skip Connections + LSTM/GRU`; Overfitting → `Dropout`, `L1/L2`, `Early Stopping`, `Transfer Learning` (alt katmanı dondur, küçük veriyle üstü eğit); XGBoost Overfitting → `max_depth`/`subsample` azalt, `gamma`/`min_child_weight`/`reg_lambda` artır. Metrikler: aşırı dengesiz sınıflandırmada `Accuracy` & tek başına `ROC-AUC` YANILTICIDIR → **`PR-AUC / F1 / F-beta`**; FN maliyetli = `Recall` (veya eşik düşür); FP maliyetli = `Precision` (veya eşik yükselt); kalibre olasılık = `Log Loss`; büyük hataya ağır ceza = `RMSE` (`MAE` aykırı değerlere dayanıklı). HPO: `Hyperband` (erken durdurma ile bütçe koruma) + `Logarithmic` LR ölçeği (`Grid Search` üstel maliyetlidir!).
- **MLOps, Çıkarım, Edge & Güvenlik Sınırları:** Çıkarım modları: `Real-Time (<6MB/<60sn)`, `Serverless (scale-to-zero, GPU yok)`, `Async (<=1GB/<=1saat+SNS)`, `Batch Transform`; binlerce seyrek model `MME` vs paylaşılan GPU dilimi `Inference Components`; müşteri riski olmadan canlı test `Shadow Testing` vs A/B `Production Variants`. `Model Monitor`: `Data Quality` (etiketsiz Data Drift) vs `Model Quality` (`Concept Drift`, Ground Truth şart!) vs `Clarify` (önyargı + SHAP). Edge derleme → `SageMaker Neo`; emekli `Elastic Inference` yerine bulut hızlandırma → `AWS Inferentia (ml.inf2) + Neuron SDK`; Spot eğitim → `Managed Spot + checkpoint_s3_uri + MaxWaitTime > MaxRuntime`. Güvenlik: **`EnableNetworkIsolation=True`** VPC içi RDS dahil TÜM ağı keser (RDS erişimi gerekiyorsa `VpcConfig + VPC Endpoints` kullan!); düğümler arası şifreleme = `EnableInterContainerTrafficEncryption=True`; Notebook kilidi = `DirectInternetAccess=Disabled + RootAccess=Disabled`.

### 4.13 Üretken Yapay Zeka Mühendisliği, AgentCore/MCP, RAG/Guardrails ve Token FinOps Sınırları (`AIP-C01` Kaynaklı)
- **Model Özelleştirme, RAG & Vektör Deposu Sınırları:** Sık değişen bilgi, kaynak atfı (`RetrieveAndGenerate citations`) ve GDPR anında silme → `RAG (Bedrock Knowledge Bases)`; üslup/format öğretme → `Supervised Fine-Tuning (PEFT/LoRA/QLoRA)` veya tercih hizalama `DPO`; dev etiketsiz alan jargonu → `Continual Pre-training`; büyük öğretmen model kalitesini küçük/ucuz öğrenci modele aktarma → **`Model Distillation`**. Vektör depoları: en düşük maliyetli S3 yerel sunucusuz vektör (%90 tasarruf) → **`Amazon S3 Vectors`**; `BM25 + Dense` Hybrid Search → **`OpenSearch Serverless`**; ilişkisel SQL `JOIN + ACID` → **`Aurora pgvector (HNSW/IVFFlat)`**; çok zıplamalı varlık grafiği → **`Neptune Analytics (GraphRAG)`**. Parçalama & getirme: küçük çocukta ara + büyük ebeveyni ver = `Hierarchical Chunking`; kesin SKU/hata kodu = `Hybrid Search`; 14. sıradaki doğru parçayı ilk 5'e taşıma = **`Reranking (Amazon/Cohere Rerank)`**; çok modlu (PDF+görsel+ses+video) JSON şema çıkarımı = **`Bedrock Data Automation (BDA)`**; `Titan Embeddings v1->v2` geçişinde tüm külliyat **re-embed** edilmelidir!
- **Bedrock API, AgentCore/MCP & Kurumsal Entegrasyon Sınırları:** Çoklu model geçişi, `toolConfig` ve akış → **`Converse / ConverseStream`** (`InvokeModel` yalnızca Embedding, Canvas/Reel veya modele özel ham parametrelerde kullanılır!). Ajan platformları: hızlı OpenAPI + Lambda + `Return of Control (ROC)` = `Bedrock Agents`; çerçeveden bağımsız (`Strands/LangGraph`), **8 saate kadar microVM izolasyonu**, `Gateway (MCP)`, `Memory`, `Identity (OAuth)` ve `Observability` = **`Amazon Bedrock AgentCore`**. Evrensel araç protokolü = **`MCP (Model Context Protocol)`**. `API Gateway REST` **29 sn** sert entegrasyon limiti nedeniyle uzun GenAI işlerinde `SQS + 202 Accepted` veya `ConverseStream (WebSocket / Lambda Streaming)` şarttır; binlerce S3 belgesini paralel işleme = `Step Functions Distributed Map`. Prompt sürümleme (kod dağıtmadan) = `Bedrock Prompt Management`; deklaratif DAG = `Bedrock Flows`; açık ağırlıklı S3/HF modeli sunucusuz çalıştırma = `Custom Model Import`.
- **AI Emniyeti, Güvenlik, FinOps, Gözlemlenebilirlik & Değerlendirme Sınırları:** `Bedrock Guardrails`: RAG halüsinasyon/sadakat kontrolü = **`Contextual Grounding Check`** (`Grounding + Relevance`); politika kurallarına karşı matematiksel biçimsel doğrulama = **`Automated Reasoning Checks`**; SageMaker/harici LLM'e uygulama = **`ApplyGuardrail` API**. Çok kiracılı RAG yetkilendirmesi ASLA prompt'a bırakılmaz → JWT'den zorunlu **Pre-Retrieval Metadata Filtering**! `CloudTrail` prompt/yanıt metni TUTMAZ → tam girdi/çıktı arşivi için **`Bedrock Model Invocation Logging`** (+ `S3 Object Lock Compliance Mode` + `KMS CMK aws:SourceArn` + `PrivateLink`). Token FinOps: ortak uzun sistem promptu/doküman öneki **%90 indirim** = **`Prompt Caching`**; aynı soruya FM çağırmadan önbellekten tam yanıt = **`Semantic Caching (ElastiCache/OpenSearch)`**; asenkron S3 toplu iş **%50 indirim** = **`Batch Inference`**; kolay/zor sorgu yönlendirme = **`Intelligent Prompt Routing`**; hız artışı = **`Latency-Optimized Inference`**. Kota aşımı: `ThrottlingException` yalnızca RPM değil `Input + max_tokens` **TPM** kotasından da doğar → `max_tokens` kıs + `Exponential Backoff with Jitter` + `Cross-Region Inference Profile (CRIS)` (AB yerleşimi için `eu.*`, ASLA Global değil!). RAGAS ayrımı: düşük `Context Recall/Precision` = **Retrieval** hatası (Chunking/Hybrid/Rerank); yüksek Recall + düşük `Faithfulness` = **Generation** halüsinasyonu (`Prompt/Temp/Contextual Grounding`); `ROUGE/BLEU` halüsinasyonu yakalamaz (`LLM-as-a-Judge` şart!). Lambda'dan sıfır gecikmeli metrik = `CloudWatch EMF` + `X-Ray / OpenTelemetry`.

---

## Bölüm 5: Sertifika Bazlı Araştırma Bulguları, Karar Ağaçları (Mermaid) ve Kaynakçalar

> Her tamamlanan sertifika için buraya bir alt bölüm eklenecektir (`### 5.1 CLF-C02`, `### 5.2 SAA-C03`, ..., `### 5.12 AIP-C01`).

### 5.0 AIF-C01 (Referans Altın Standart)
- **Detaylı Referans Dosyası:** `Source_Master_v2.2.md` (4 Mermaid karar ağacı, 7 hızlı eleme kuralı, 6 perspektifli stres testi metrikleri).
- **Blind QA Geriye Dönük İyileştirme (`00_AIF-C01_AI_Practitioner` paketinde):** Bağımsız Kör Denetim sırasında yakalanan 16 sorudaki (`Q06, Q13, Q15–Q21, Q23–Q25, Q28, Q30, Q35, Q39`) eski v2.0 şık dengelemesinden kalma çeldirici harf referansı çelişkileri düzeltilmiş, `target_study_hours` toplamı `30.5` saate senkronize edilmiş ve uzun şık yanlılığı (`%57.7` → `%25`) giderilmiştir.

### 5.1 CLF-C02 — AWS Certified Cloud Practitioner
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/01_CLF-C02_Cloud_Practitioner/CLF_C02_Master_AI_Tutor_Context.json` (v2.1, 1-space, 0 hata/0 uyarı) ve `CLF_C02_Progress.json` (v3.0).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 4 Domain (`Cloud Concepts %24`, `Security and Compliance %30`, `Cloud Technology and Services %34`, `Billing, Pricing, and Support %12`), 19 resmi Task Statement, 65 soru (50 scored + 15 unscored), 90 dakika, geçme puanı 700/1000.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Adaylar en çok **AWS CAF 6 Perspektifi** (4–6 soru, özellikle `People` vs `Governance`), **Shared Responsibility** incelikleri (`Patch Management` / `RDS` vs `EC2`), **Athena vs Aurora** isim benzerliği, **Security Group vs NACL**, **Compute Savings Plans vs RI** ve **"Utility > Cheapest"** tuzağından puan kaybediyor. GenAI farkındalığında `Amazon Bedrock` (sunucusuz FM API) vs `Amazon SageMaker` ayrımı net biçimde test ediliyor.
- **Karar Ağacı 1 — Güvenlik ve İzleme Seçimi:**
```mermaid
flowchart TD
    Q["Güvenlik / İzleme İhtiyacı"] -->|"Kim hangi API çağrısını yaptı?"| CT["AWS CloudTrail"]
    Q -->|"Kaynak yapılandırması ve uyumluluk geçmişi?"| CFG["AWS Config"]
    Q -->|"CPU, RAM metriği ve alarm?"| CW["Amazon CloudWatch"]
    Q -->|"Tehdit / Zafiyet / PII?"| SEC{"Ne arıyoruz?"}
    SEC -->|"Loglarda canlı tehdit ve anomali"| GD["Amazon GuardDuty"]
    SEC -->|"EC2 / ECR yazılım CVE açıkları"| INS["Amazon Inspector"]
    SEC -->|"S3 içinde hassas PII verisi"| MAC["Amazon Macie"]
    SEC -->|"DDoS vs Katman 7 SQLi/XSS"| NET{"Saldırı Türü?"}
    NET -->|"DDoS Koruması"| SH["AWS Shield"]
    NET -->|"SQLi / XSS / HTTP Kuralları"| WAF["AWS WAF"]
```
- **Karar Ağacı 2 — Depolama ve Maliyet Araçları:**
```mermaid
flowchart TD
    S["Depolama / Maliyet İhtiyacı"] -->|"Veri Depolama Türü"| ST{"Nasıl Erişilecek?"}
    ST -->|"HTTP API / Statik Web / Data Lake"| S3["Amazon S3"]
    ST -->|"Tek EC2 + Tek AZ Blok Disk"| EBS["Amazon EBS"]
    ST -->|"Multi-AZ Paylaşımlı Linux NFS"| EFS["Amazon EFS"]
    ST -->|"Yerinde Önbellekli Hibrit S3"| SGW["AWS Storage Gateway"]
    S -->|"FinOps / Maliyet Aracı"| FIN{"Zaman ve Amaç?"}
    FIN -->|"Kurulum öncesi fiyat tahmini"| CALC["AWS Pricing Calculator"]
    FIN -->|"Geçmiş harcama analizi ve tahmin"| CE["AWS Cost Explorer"]
    FIN -->|"Eşik aşımı uyarısı ve aksiyon"| BUD["AWS Budgets"]
```
- **7 Hızlı Sınav Eleme Kuralı (`CLF-C02`):**
  1. `Security Group` şıkkında `DENY` geçiyorsa veya `NACL` şıkkında `stateful` geçiyorsa anında ele.
  2. `Most cost-effective` sorusunda teknik/erişilebilirlik gereksinimini bozan (ör. canlı veritabanına `Spot`) şıkkı sırf ucuz diye seçme (`Utility > Cheapest`).
  3. `Fargate` veya `Lambda` da kapsansın diyorsa `Reserved Instances` yerine `Compute Savings Plans` seç.
  4. `Query S3 data directly with SQL (serverless)` diyorsa `Amazon Aurora` tuzağını ele, `Amazon Athena` seç.
  5. `Patch guest OS on EC2` = Müşteri; `Patch OS/DB engine on RDS` = AWS; `Patch Management` genel başlığı = Paylaşılan Kontrol.
  6. `7/24 technical support + full Trusted Advisor at lowest cost` = `AWS Business Support` (`Developer` ele!).
  7. `Download SOC/ISO/PCI reports or sign BAA` = `AWS Artifact`; `Enforce guardrails across member accounts` = `AWS Organizations SCP`.
- **Doğrulanan Kaynaklar:**
  - AWS Official CLF-C02 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-cloud-practitioner/
  - AWS Cloud Adoption Framework (CAF) & Well-Architected Framework: https://aws.amazon.com/architecture/well-architected/
  - Tutorials Dojo CLF-C02 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.2 SAA-C03 — AWS Certified Solutions Architect – Associate
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/02_SAA-C03_Solutions_Architect_Associate/SAA_C03_Master_AI_Tutor_Context.json` (v2.1, 1-space, %6.5 whitespace, 0 hata/0 uyarı) ve `SAA_C03_Progress.json` (v3.0, 40 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 4 Domain (`Design Secure Architectures %30`, `Design Resilient Architectures %26`, `Design High-Performing Architectures %24`, `Design Cost-Optimized Architectures %20`), 14 resmi Task Statement (D1: 3, D2: 2, D3: 5, D4: 4), 65 soru (50 scored + 15 unscored), 130 dakika, geçme puanı 720/1000.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Sınav uzun 3–5 cümlelik senaryolar üzerinden son cümledeki kısıtı (`most cost-effective`, `least operational overhead`, `sub-millisecond latency`) yakalamayı ölçer. Güncel kapsamda **CloudFront OAC** (eski OAI yerine, SSE-KMS desteğiyle), **Amazon VPC Lattice** (proxy'siz L7 mikroservis ağı), **EBS io2 Block Express** (256K IOPS), **FSx OpenZFS / NetApp ONTAP**, **Aurora Serverless v2**, **RDS Proxy** ve **Gateway vs. Interface VPC Endpoint** maliyet ayrımı yüksek frekansla test edilir.
- **Karar Ağacı 1 — VPC Bağlantı ve Yük Dengeleme Seçimi:**
```mermaid
flowchart TD
    NET["VPC / Trafik İhtiyacı"] -->|"VPC / Servis Bağlantısı"| VPC{"Topoloji ve Kısıt?"}
    VPC -->|"2-3 çakışmayan VPC tam L3 erişim"| PEER["VPC Peering (Non-Transitive)"]
    VPC -->|"Çoklu VPC + VPN/DX hub-and-spoke"| TGW["AWS Transit Gateway"]
    VPC -->|"Çakışan CIDR'da tek yönlü L4 servis"| PL["AWS PrivateLink (Interface Endpoint)"]
    VPC -->|"Proxy'siz L7 mTLS / IAM AuthZ"| LAT["Amazon VPC Lattice"]
    NET -->|"S3 / DynamoDB özel erişim"| END{"Nereden Erişiliyor?"}
    END -->|"VPC içi ($0 ücretsiz)"| GW["Gateway VPC Endpoint"]
    END -->|"On-prem VPN/DX üzerinden"| IF["Interface VPC Endpoint"]
    NET -->|"Yük Dengeleyici Katmanı"| ELB{"Protokol?"}
    ELB -->|"L7 HTTP/HTTPS path routing + WAF"| ALB["Application Load Balancer"]
    ELB -->|"L4 TCP/UDP + Statik IP + Kaynak IP"| NLB["Network Load Balancer"]
    ELB -->|"L3 Üçüncü parti Firewall/IPS"| GWLB["Gateway Load Balancer (GENEVE)"]
```
- **Karar Ağacı 2 — Depolama, Veritabanı ve Felaket Kurtarma (DR) Seçimi:**
```mermaid
flowchart TD
    ARCH["Depolama / Veri / DR"] -->|"Paylaşımlı Dosya Sistemi"| FS{"OS ve İş Yükü?"}
    FS -->|"Linux Multi-AZ NFSv4 + Lambda"| EFS["Amazon EFS"]
    FS -->|"Windows SMB + Active Directory"| FSXW["FSx for Windows File Server"]
    FS -->|"S3 destekli HPC/ML POSIX hızı"| FSXL["FSx for Lustre"]
    FS -->|"NFS+SMB+iSCSI / NetApp SnapMirror"| FSXO["FSx for NetApp ONTAP"]
    ARCH -->|"DB Darboğazı / Küresel"| DB{"Gereksinim?"}
    DB -->|"Otomatik AZ Failover (HA)"| MAZ["RDS Multi-AZ"]
    DB -->|"Yoğun Okuma / BI Raporlama"| RR["RDS / Aurora Read Replica"]
    DB -->|"Lambda max_connections patlaması"| PRX["Amazon RDS Proxy"]
    DB -->|"DynamoDB mikrosaniye okuma"| DAX["DynamoDB DAX"]
    DB -->|"Çoklu Bölge <1sn okuma & <1dk DR"| AGB["Aurora Global Database"]
    ARCH -->|"DR Stratejisi (RTO/Maliyet)"| DR{"RTO Hedefi?"}
    DR -->|"Saatler (En ucuz)"| BR["Backup & Restore"]
    DR -->|"10-30 dk (Veri canlı, sunucu kapalı)"| PLT["Pilot Light"]
    DR -->|"Dakikalar (Küçültülmüş sistem açık)"| WRM["Warm Standby"]
    DR -->|"~0 Kesinti (Tam kapasite çoklu bölge)"| ACT["Multi-Site Active-Active"]
```
- **7 Hızlı Sınav Eleme Kuralı (`SAA-C03`):**
  1. `Private subnet -> S3 / DynamoDB` için `Interface Endpoint` veya `NAT Gateway` şıkkını ele, ücretsiz `Gateway VPC Endpoint` seç (yalnızca `on-prem -> S3` ise Interface Endpoint!).
  2. `Offload read queries` sorusunda `RDS Multi-AZ` şıkkını anında ele (`Read Replica` veya `ElastiCache` seç); `Automatic failover` sorusunda tek başına `Read Replica` şıkkını ele (`Multi-AZ` seç).
  3. Yeni CloudFront + S3 + SSE-KMS güvenliği sorularında eski `OAI` şıkkını ele, güncel `OAC (Origin Access Control)` seç.
  4. `Windows SMB + AD` sorusunda `EFS` şıkkını ele (`FSx for Windows`); `Boot volume` sorusunda `st1/sc1 HDD` şıkkını ele (`gp3/io2 SSD`).
  5. `Fargate + Lambda + Multi-Region` indirim esnekliği sorusunda `EC2 Instance Savings Plans` veya `Standard RI` şıklarını ele, `Compute Savings Plans` seç.
  6. `Direct Connect with end-to-end encryption in transit` sorusunda tek başına `Direct Connect` şıkkını ele, `Direct Connect + Site-to-Site VPN` (veya MACsec) seç.
  7. `Unpredictable S3 access with zero retrieval fees` = `S3 Intelligent-Tiering`; `Quarterly access with millisecond retrieval` = `S3 Glacier Instant Retrieval` (`Glacier Flexible` ele!).
- **Doğrulanan Kaynaklar:**
  - AWS Official SAA-C03 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-solutions-architect-associate/
  - AWS Well-Architected Framework (6 Pillars & DR Whitepaper): https://aws.amazon.com/architecture/well-architected/
  - Tutorials Dojo SAA-C03 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.3 DVA-C02 — AWS Certified Developer – Associate
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/03_DVA-C02_Developer_Associate/DVA_C02_Master_AI_Tutor_Context.json` (v2.1, 1-space, %6.34 whitespace, 0 hata/0 uyarı) ve `DVA_C02_Progress.json` (v3.0, 40 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 4 Domain (`Development with AWS Services %32`, `Security %26`, `Deployment %24`, `Troubleshooting and Optimization %18`), 13 resmi Task Statement (D1: 3, D2: 3, D3: 4, D4: 3), 65 soru (50 scored + 15 unscored), 130 dakika, geçme puanı 720/1000.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Adaylar en çok **IAM Trust Policy vs. Permission Policy & KMS Key Policy**, **ECS Task Role vs. Execution Role**, **Lambda Concurrency (`Reserved` vs `Provisioned` vs `SnapStart` [Java 11+, Python 3.12+, .NET 8+])**, **SQS `ReportBatchItemFailures` vs. Kinesis `BisectBatchOnFunctionError`**, **DynamoDB RCU/WCU matematiği + LSI vs. GSI**, **API Gateway Proxy `502` / 29sn `504` / VTL**, **CodeDeploy `appspec.yml` kancaları** ve **X-Ray Annotations vs. Metadata / CloudWatch EMF** ayrımlarından puan kaybediyor. Not: Temmuz 2024'te yeni müşteri alımı durdurulan `AWS CodeCommit`, Kasım 2025'te tekrar General Availability'ye açılmıştır (`CodeConnections` ile birlikte bilinmelidir).
- **Karar Ağacı 1 — Serverless Compute, Mesajlaşma ve DynamoDB Seçimi:**
```mermaid
flowchart TD
    DEV["Geliştirici İhtiyacı"] -->|"Lambda Cold Start / Eşzamanlılık"| LAM{"Kısıt Nedir?"}
    LAM -->|"RDS koruma / tavan sınırı"| RES["Reserved Concurrency (+ RDS Proxy)"]
    LAM -->|"Her dilde sıfır cold start"| PRV["Provisioned Concurrency (Alias/Version)"]
    LAM -->|"Java/Python/.NET düşük maliyetli hız"| SNP["Lambda SnapStart"]
    LAM -->|"SQS/Kinesis kısmi hata"| ESM{"Kaynak Türü?"}
    ESM -->|"SQS Batch"| RBI["ReportBatchItemFailures"]
    ESM -->|"Kinesis / DDB Streams"| BIS["BisectBatchOnFunctionError"]
    DEV -->|"DynamoDB Sorgu / İndeks / Cache"| DDB{"Gereksinim?"}
    DDB -->|"Mevcut tabloya farklı PK"| GSI["Global Secondary Index (Eventually)"]
    DDB -->|"Oluşturmada aynı PK + Strongly"| LSI["Local Secondary Index (max 10 GB)"]
    DDB -->|"Kod değiştirmeden µs okuma"| DAX["DynamoDB DAX (Eventually)"]
    DDB -->|"Leaderboard / RDS Cache"| RED["ElastiCache for Redis/Valkey"]
```
- **Karar Ağacı 2 — Kimlik, Şifreleme, CI/CD ve Gözlemlenebilirlik:**
```mermaid
flowchart TD
    SEC["Güvenlik / CI-CD / İzleme"] -->|"Kimlik & Şifreleme"| ID{"İhtiyaç?"}
    ID -->|"Giriş/MFA -> JWT"| UP["Cognito User Pools"]
    ID -->|"JWT -> S3/DDB geçici STS"| IP["Cognito Identity Pools"]
    ID -->|"4 KB üstü KMS şifreleme"| ENV["Envelope Encryption (GenerateDataKey)"]
    ID -->|"Otomatik RDS şifre rotasyonu"| SM["AWS Secrets Manager"]
    ID -->|"Ücretsiz hiyerarşik config"| SSM["SSM Parameter Store (SecureString)"]
    SEC -->|"CI/CD & Gözlemlenebilirlik"| OPS{"Araç?"}
    OPS -->|"Docker build / Test -> buildspec.yml"| CB["CodeBuild (Privileged Mode)"]
    OPS -->|"Canary/Linear/Hook -> appspec.yml"| CD["CodeDeploy (BeforeAllowTraffic / ValidateService)"]
    OPS -->|"X-Ray iz filtreleme"| ANN["X-Ray Annotations (Indexed)"]
    OPS -->|"Sıfır API gecikmeli metrik"| EMF["CloudWatch EMF (stdout JSON)"]
```
- **7 Hızlı Sınav Eleme Kuralı (`DVA-C02`):**
  1. `FilterExpression` şıkkında `reduces RCU` geçiyorsa veya `GSI` şıkkında `Strongly Consistent` geçiyorsa anında ele.
  2. `Encrypt 10 MB file with kms:Encrypt` şıkkını ele (`4 KB` sınırı!) — `kms:GenerateDataKey` (Envelope Encryption) seç.
  3. `Automatic RDS credential rotation` sorusunda `SSM Parameter Store` şıkkını ele, `AWS Secrets Manager` seç.
  4. `API Gateway HTTP API` şıkkında `VTL Mapping Template`, `Usage Plans/API Keys` veya `Response Caching` varsa anında ele (`REST API` seç).
  5. `Lambda inside VPC` veya `29s timeout` sorularında Lambda Timeout'u 5 dk yapma şıkkını API Gateway `504` için ele (sert 29 sn sınırı -> asenkron SQS/Step Functions!).
  6. `X-Ray filter/search traces by userId` sorusunda `Metadata` şıkkını ele (`Annotations` seç); `PutMetricData latency` sorusunda `CloudWatch EMF` seç.
  7. `CodeDeploy Lambda` için `BeforeInstall`/`ValidateService` (EC2!) şıklarını ele (`BeforeAllowTraffic` + `PutLifecycleEventHookExecutionStatus` seç); `Cross-Account CodePipeline` için `aws/s3` ele (`CMK` seç).
- **Doğrulanan Kaynaklar:**
  - AWS Official DVA-C02 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-developer-associate/
  - AWS Lambda SnapStart, DynamoDB Developer Guide, CodeDeploy AppSpec & AWS X-Ray Docs (`docs.aws.amazon.com`)
  - Tutorials Dojo DVA-C02 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.4 SOA-C02 — AWS Certified SysOps Administrator – Associate
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/04_SOA-C02_SysOps_Administrator_Associate/SOA_C02_Master_AI_Tutor_Context.json` (v2.1, 1-space, %6.42 whitespace, 0 hata/0 uyarı) ve `SOA_C02_Progress.json` (v3.0, 40 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation + CloudOps `SOA-C03` Geçiş Notu):**
  - Resmi `SOA-C02` Exam Guide: 6 Domain (`Monitoring, Logging, and Remediation %20`, `Reliability and Business Continuity %16`, `Deployment, Provisioning, and Automation %18`, `Security and Compliance %16`, `Networking and Content Delivery %18`, `Cost and Performance Optimization %12`), 14 resmi Task Statement (D1: 2, D2: 3, D3: 2, D4: 2, D5: 3, D6: 2), 65 soru (50 scored + 15 unscored), 130 dakika, geçme puanı 720/1000. Etkileşimli Exam Labs kaldırılmıştır; sınav çoktan seçmeli ve çoklu yanıt formatındadır.
  - **2025/2026 CloudOps (`SOA-C03`) Güncellemesi:** AWS, `SOA-C02` sınavını **29 Eylül 2025** itibarıyla emekliye ayırmış ve **30 Eylül 2025**'te adını **AWS Certified CloudOps Engineer – Associate (`SOA-C03`)** olarak güncellemiştir. `SOA-C03`'te Cost & Performance Optimization başlığı Domain 1 içine alınarak **5 Domain** yapısına geçilmiştir (`D1 Monitoring/Logging/Analysis/Remediation/Performance %22`, `D2 Reliability %22`, `D3 Deployment/Provisioning/Automation %22`, `D4 Security %16`, `D5 Networking %18`) ve AWS CDK, ECS/EKS CloudWatch Agent konteyner izleme ile CloudWatch Network Monitoring kapsamı genişletilmiştir.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Üç klasik Associate sınavının en zoru olarak kabul edilir; yalnızca servislerin ne yaptığını değil **ne yapamadığını ve kısıtların nasıl aşıldığını** ölçer (Unified CW Agent vs Detailed Monitoring, VPC Flow Logs `REJECT` + stateless NACL geçici portları, IPv6 Egress-Only IGW, SSM 3 VPC Endpoint, CFN `UpdateReplacePolicy` vs `DeletionPolicy` + `CreationPolicy`, ASG `ELB` Health Check + Warm Pools + Lifecycle Hooks, AWS Backup/S3 Object Lock Compliance Mode).
- **Karar Ağacı 1 — İzleme, Otomatik Düzeltme ve SSM/CFN Operasyon Seçimi:**
```mermaid
flowchart TD
    OPS["SysOps / CloudOps İhtiyacı"] -->|"İzleme & Log"| MON{"Ne Ölçülecek?"}
    MON -->|"EC2 RAM / Disk doluluğu"| CWA["Unified CloudWatch Agent"]
    MON -->|"Log deseni -> Alarm"| MF["CW Logs Metric Filter"]
    MON -->|"Gerçek zamanlı log akışı"| SF["CW Logs Subscription Filter"]
    MON -->|"Çoklu alarm AND/OR gürültü azaltma"| CMP["CW Composite Alarms"]
    OPS -->|"Otomatik Düzeltme / Filo"| REM{"Hedef ve Tür?"}
    REM -->|"StatusCheckFailed_System"| REC["CW Alarm EC2 Recover"]
    REM -->|"Config ihlali otomatik düzeltme"| CFG["AWS Config + SSM Automation"]
    REM -->|"Bastion olmadan kabuk erişimi"| SES["SSM Session Manager (3 VPC Endpoint)"]
    REM -->|"Planlı OS yama / Sürekli durum"| SSM{"Yama mı Durum mu?"}
    SSM -->|"Bakım penceresinde OS yaması"| PAT["SSM Patch Manager"]
    SSM -->|"30 dk periyotlu Desired State"| STM["SSM State Manager"]
    OPS -->|"CloudFormation Koruma/Sinyal"| CFN{"Risk?"}
    CFN -->|"UpdateStack replacement veri kaybı"| URP["UpdateReplacePolicy Retain/Snapshot"]
    CFN -->|"UserData bitmeden tamamlama"| CRP["CreationPolicy + cfn-signal"]
```
- **Karar Ağacı 2 — Ağ Sorun Giderme, Dayanıklılık ve WORM Koruma Seçimi:**
```mermaid
flowchart TD
    NET["Ağ / Dayanıklılık / Yedekleme"] -->|"Ağ Sorunu veya IPv6"| VPC{"Semptom / Kural?"}
    VPC -->|"Flow Logs inbound ACCEPT + outbound REJECT"| NACL["Stateless NACL Ephemeral Ports 1024-65535"]
    VPC -->|"Tekil saldırgan IP'sini VPC'de engelle"| DENY["NACL Explicit Deny (SG'de Deny yok)"]
    VPC -->|"Private subnet IPv6 yalnızca çıkış"| EIGW["Egress-Only Internet Gateway"]
    VPC -->|"Canlı paket olmadan yol analizi"| RCH["VPC Reachability Analyzer"]
    NET -->|"ASG / ELB / Route 53"| HA{"Kesinti Nedeni?"}
    HA -->|"Web süreci çöktü ama ASG değiştirmiyor"| ELB["ASG Health Check Type = ELB"]
    HA -->|"Ağır boot süresi + Scale-out gecikmesi"| WRM["ASG Warm Pools (Stopped)"]
    HA -->|"Private VPC içi Route 53 Health Check"| R53["Route 53 Alarm-Based Health Check"]
    NET -->|"Silinemez WORM Yedekleme"| WRM2{"Servis?"}
    WRM2 -->|"S3 Root dahil süre bitmeden silinemez"| OLC["S3 Object Lock Compliance Mode"]
    WRM2 -->|"Merkezi çoklu servis WORM kasa"| BVL["AWS Backup Vault Lock Compliance"]
```
- **7 Hızlı Sınav Eleme Kuralı (`SOA-C02`):**
  1. `Monitor EC2 memory (RAM) or disk space` sorusunda `Detailed Monitoring` şıkkını anında ele (`Unified CloudWatch Agent` seç).
  2. `Private subnet IPv6 outbound-only` sorusunda `NAT Gateway` şıkkını ele (`Egress-Only Internet Gateway` seç); `Private S3/DDB` sorusunda `NAT Gateway` ele (`Gateway VPC Endpoint` seç).
  3. `Block a specific malicious IP at subnet/VPC level` sorusunda `Security Group Deny` şıkkını anında ele (`Network ACL Explicit Deny` seç); Flow Logs `ACCEPT` + dönüş `REJECT` ise `Stateless NACL Ephemeral Ports` seç.
  4. `Web server crashes on EC2, ALB marks unhealthy, ASG ignores it` sorusunda `Health Check Type = ELB` seç (`EC2` sağlık kontrolü uygulama çöküşünü görmez!).
  5. `Preserve RDS/EBS when CloudFormation stack updates replace the resource` sorusunda tek başına `DeletionPolicy` veya `Termination Protection` şıklarını ele (`UpdateReplacePolicy: Retain/Snapshot` seç); `UserData bitmesini bekle` için `DependsOn` ele (`CreationPolicy + cfn-signal` seç).
  6. `Prevent even AWS Root user from deleting S3 objects/backups` sorusunda `Governance Mode` veya `MFA Delete` şıklarını ele (`Compliance Mode` seç).
  7. `Include RAM in Compute Optimizer` için `Unified CloudWatch Agent` şarttır; `Share encrypted EBS/RDS snapshot cross-account` için `aws/ebs` ele (`Customer Managed KMS Key` seç).
- **Doğrulanan Kaynaklar:**
  - AWS Official SOA-C02 & CloudOps Engineer – Associate (SOA-C03) Exam Pages & Exam Guides: https://aws.amazon.com/certification/certified-cloudops-engineer-associate/
  - AWS Systems Manager, CloudFormation Best Practices, VPC Flow Logs & AWS Backup Documentation (`docs.aws.amazon.com`)
  - Tutorials Dojo SOA-C02 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.5 DEA-C01 — AWS Certified Data Engineer – Associate
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/05_DEA-C01_Data_Engineer_Associate/DEA_C01_Master_AI_Tutor_Context.json` (v2.1, 1-space, %6.39 whitespace, 0 hata/0 uyarı) ve `DEA_C01_Progress.json` (v3.0, 40 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation + Exam Guide v1.1):**
  - Resmi Exam Guide: 4 Domain (`Data Ingestion and Transformation %34`, `Data Store Management %26`, `Data Operations and Support %22`, `Data Security and Governance %18`), 17 resmi Task Statement (D1: 4, D2: 4, D3: 4, D4: 5), 65 soru (50 scored + 15 unscored), 130 dakika, geçme puanı 720/1000.
  - **2025/2026 Exam Guide v1.1 Güncellemeleri:** `Apache Iceberg` / açık tablo formatları (`Amazon S3 Tables`, ACID, Time Travel), `Amazon Data Firehose` (doğrudan Iceberg'e akış dahil), `Redshift Zero-ETL` ve `Amazon DataZone` kapsamı güçlendirilmiş; `AWS Cloud9`, `AWS CodeCommit` ve klasik `AWS SCT` vurgusu blueprints dışına çıkarılmıştır.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Adaylar en çok **Kinesis Data Streams vs. Data Firehose** (`IteratorAgeMilliseconds` & `Hot Shard`), **Redshift `DISTSTYLE KEY/ALL/EVEN` + `Sort Keys` + `Spectrum` vs. `Athena`**, **Glue `Job Bookmarks` (`DynamicFrame` + `job.commit` zorunluluğu) & `groupFiles` OOM**, **EMR `Spot Task` vs. `Core On-Demand`**, **Step Functions vs. `MWAA`**, **Athena `Parquet + Partition Projection`**, **Glue Data Quality (DQDL) vs. `Macie` vs. `DetectPII`** ve **Lake Formation FGAC (`IAMAllowedPrincipals` kaldırma + `LF-Tags`)** ayrımlarından puan kaybediyor.
- **Karar Ağacı 1 — Veri Alımı (Ingestion), ETL ve Orkestrasyon Seçimi:**
```mermaid
flowchart TD
    ING["Veri Alımı / ETL / Orkestrasyon"] -->|"Akış / Kaynak Türü"| STR{"Kısıt ve Kaynak?"}
    STR -->|"Saniye altı + Replay + Enhanced Fan-Out"| KDS["Amazon Kinesis Data Streams"]
    STR -->|"Yakın gerçek zamanlı (60sn) S3/Redshift/Iceberg"| FH["Amazon Data Firehose"]
    STR -->|"Mevcut Apache Kafka / >1 MB mesaj"| MSK["Amazon MSK"]
    STR -->|"Canlı DB CDC replikasyonu"| DMS["AWS DMS (Full Load + CDC)"]
    STR -->|"SaaS (Salesforce/SAP) kodsuz alım"| APF["Amazon AppFlow"]
    STR -->|"Aurora/RDS/DDB -> Redshift ETL'siz"| ZETL["Redshift Zero-ETL"]
    ING -->|"Dönüştürme Motoru"| ETL{"Kim ve Nasıl?"}
    ETL -->|"Sunucusuz PySpark + Data Catalog + Bookmarks"| GLU["AWS Glue ETL (DynamicFrame)"]
    ETL -->|"Kodsuz görsel analist temizliği + profil"| DBW["AWS Glue DataBrew"]
    ETL -->|"Özel Spark/C++/HBase + Spot Task düğümleri"| EMR["Amazon EMR (Core On-Demand, Task Spot)"]
    ING -->|"Orkestrasyon"| ORC{"Gereksinim?"}
    ORC -->|"Sunucusuz AWS-native (uzun ETL)"| SFN["AWS Step Functions Standard"]
    ORC -->|"Mevcut Python Airflow DAG göçü"| MWAA["Amazon MWAA"]
```
- **Karar Ağacı 2 — Veri Deposu, Format, Kalite ve Lakehouse Yönetişimi:**
```mermaid
flowchart TD
    STO["Veri Deposu / Kalite / Güvenlik"] -->|"Veri Deposu & Sorgu"| DB{"Erişim Deseni?"}
    DB -->|"Büyük SQL JOIN / BI Veri Ambarı"| RS["Amazon Redshift (RA3 / Serverless RPU)"]
    DB -->|"S3 üzerinde sunucusuz SQL + maliyet limiti"| ATH["Amazon Athena (Workgroups + Partition Projection)"]
    DB -->|"Sıcak Redshift + Soğuk S3 JOIN"| SPC["Amazon Redshift Spectrum"]
    DB -->|"Tam metin / Log / Fuzzy arama"| OS["Amazon OpenSearch Service"]
    DB -->|"Binlerce BI kullanıcısına hızlı pano"| QSP["Amazon QuickSight SPICE"]
    STO -->|"Dosya Formatı & Tablo"| FMT{"İhtiyaç?"}
    FMT -->|"Analitik tarama tasarrufu (sütun bazlı)"| PRQ["Apache Parquet / ORC (+ Snappy)"]
    FMT -->|"Akış yazma + şema evrimi sözleşmesi"| AVR["Apache Avro (+ Glue Schema Registry)"]
    FMT -->|"S3 ACID / GDPR DELETE / Time Travel"| ICE["Apache Iceberg / Amazon S3 Tables"]
    STO -->|"Kalite & Güvenlik"| SEC{"Kontrol?"}
    SEC -->|"Null/Unique/Range kuralları + Karantina"| DQ["AWS Glue Data Quality (DQDL)"]
    SEC -->|"S3 at-rest PII keşfi vs ETL içi maskeleme"| PII{"Nerede?"}
    PII -->|"S3 kova tarama"| MAC["Amazon Macie"]
    PII -->|"ETL satır içi redaksiyon"| DPII["Glue DetectPII"]
    SEC -->|"S3 satır/sütun/hücre erişimi"| LF["AWS Lake Formation (Data Filters + LF-Tags)"]
```
- **7 Hızlı Sınav Eleme Kuralı (`DEA-C01`):**
  1. `Near real-time delivery to S3/Redshift with zero shard management` sorusunda `Kinesis Data Streams + KCL` şıkkını ele, `Amazon Data Firehose` seç (`Sub-second` veya `Replay` varsa KDS!).
  2. `Kinesis IteratorAgeMilliseconds is increasing` sorusunda `Add more shards` şıkkını ele — sorun tüketicidedir (`Consumer concurrency / ParallelizationFactor / Enhanced Fan-Out` artır!).
  3. `Glue Job Bookmarks enabled but still reprocessing all files` sorusunda `spark.read` kullanan çözümü ele — `DynamicFrame` + `transformation_ctx` + `job.commit()` şarttır!
  4. `Reduce EMR compute cost with Spot without losing HDFS data` sorusunda `Spot Core nodes` şıkkını anında ele — yalnızca `Task` düğümleri Spot olmalı!
  5. `Two large Redshift tables joined frequently on order_id` sorusunda `DISTSTYLE ALL` veya `EVEN` şıklarını ele (`DISTSTYLE KEY` seç); `Archive old Redshift data to S3 Parquet` için `COPY` ele (`UNLOAD` seç!).
  6. `Enforce column/row/cell-level access on S3 for Athena without duplicating data` sorusunda `S3 Bucket Policy` veya `Access Points` şıklarını ele — `AWS Lake Formation` (`IAMAllowedPrincipals` kaldırılarak!) seç.
  7. `Validate null/range rules and quarantine bad rows` sorusunda `Amazon Macie` şıkkını ele (`AWS Glue Data Quality DQDL` seç); `Audit who read S3 Parquet files (GetObject)` için varsayılan CloudTrail Event History'yi ele (`CloudTrail S3 Data Events` seç!).
- **Doğrulanan Kaynaklar:**
  - AWS Official DEA-C01 Exam Page & Exam Guide (v1.1): https://aws.amazon.com/certification/certified-data-engineer-associate/
  - AWS Glue, Kinesis, Data Firehose, Redshift, Athena, Apache Iceberg & Lake Formation Documentation (`docs.aws.amazon.com`)
  - Tutorials Dojo DEA-C01 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.6 MLA-C01 — AWS Certified Machine Learning Engineer – Associate
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/06_MLA-C01_Machine_Learning_Engineer_Associate/MLA_C01_Master_AI_Tutor_Context.json` (v2.1, 1-space, %6.31 whitespace, 0 hata/0 uyarı) ve `MLA_C01_Progress.json` (v3.0, 40 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation + MLA-C02 Geçiş Notu):**
  - Resmi Exam Guide: 4 Domain (`Data Preparation for Machine Learning %28`, `ML Model Development %26`, `Deployment and Orchestration of ML Workflows %22`, `ML Solution Monitoring, Maintenance, and Security %24`), 12 resmi Task Statement (`1.1`–`4.3`), 65 soru (50 scored + 15 unscored), 130 dakika, geçme puanı 720/1000.
  - **2025/2026 Güncelleme & `MLA-C02` Geçiş Notu:** AWS, Eylül 2026 itibarıyla GenAI/LLM, Bedrock ajan iş akışları, SageMaker HyperPod ve SageMaker Unified Studio kapsamını genişleten **MLA-C02** beta geçişini duyurmuştur (İngilizce MLA-C01 son sınav tarihi 28 Eylül 2026). Ayrıca eski `Amazon Elastic Inference` emekliye ayrılmış olup güncel sınavlarda `AWS Inferentia (ml.inf2) + Neuron SDK`, `SageMaker Inference Components` ve `SageMaker Savings Plans` öne çıkmaktadır.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Adaylar gerçek sınavın denemelerden daha senaryo odaklı olduğunu ve en çok **Pipe Mode vs Fast File Mode vs File Mode**, **Data Leakage sırası (split BEFORE scaling/imputing/SMOTE)**, **Hyperband vs Bayesian HPO**, **SMDDP vs SMP**, **4 SageMaker Çıkarım Modu (özellikle Async 1 GB / 1 saat + SNS)**, **MME vs Inference Components**, **Shadow Testing vs A/B**, **Model Monitor (Data Quality vs Model Quality Ground Truth şartı) vs Clarify** ve **`EnableNetworkIsolation=True` vs `VpcConfig`** ayrımlarında zorlandığını raporlamaktadır.
- **Karar Ağacı 1 — Veri Alımı, Eğitim ve Dağıtık Ölçekleme Seçimi:**
```mermaid
flowchart TD
    ML1["Veri Alımı & Eğitim İhtiyacı"] -->|"S3 -> Eğitim Konteyneri"| ING{"Kısıt ve Ölçek?"}
    ING -->|"POSIX arayüzü + sıfır EBS ön-indirme"| FFM["SageMaker Fast File Mode"]
    ING -->|"RecordIO-Protobuf FIFO akışı"| PIP["SageMaker Pipe Mode"]
    ING -->|"Çok düğümlü GPU + milyonlarca küçük dosya"| FSX["Amazon FSx for Lustre"]
    ML1 -->|"Model Geliştirme & HPO"| TRN{"Darboğaz Nedir?"}
    TRN -->|"Kötü HPO denemelerini erken kes"| HYP["HPO: Hyperband"]
    TRN -->|"Veri büyük, model 1 GPU'ya sığar"| DDP["SMDDP (Data Parallelism)"]
    TRN -->|"Dev model 1 GPU VRAM'e sığmıyor"| SMP["SMP (Model Parallelism)"]
    TRN -->|"Eğitim maliyetini %90 düşür"| SPT["Managed Spot + S3 Checkpointing"]
    TRN -->|"Veri Sızıntısı Önleme"| LEAK["Split FIRST -> Fit Train ONLY -> Transform Val/Test"]
```
- **Karar Ağacı 2 — Çıkarım Modu, MLOps Orkestrasyon, İzleme ve Güvenlik Seçimi:**
```mermaid
flowchart TD
    ML2["Çıkarım / İzleme / Güvenlik"] -->|"Endpoint Çıkarım Modu"| INF{"Yük & Trafik?"}
    INF -->|"Sürekli <6MB <60sn ms gecikme"| RT["Real-Time Inference"]
    INF -->|"Aralıklı <4MB scale-to-zero"| SL["Serverless Inference"]
    INF -->|"<=1GB <=1saat + SNS bildirimi"| ASY["Asynchronous Inference"]
    INF -->|"Çevrimdışı S3 toplu skorlama"| BT["Batch Transform"]
    INF -->|"Binlerce seyrek model tek endpoint"| MME["Multi-Model Endpoints (MME)"]
    INF -->|"Paylaşılan GPU + modele özel Auto Scaling"| IC["Inference Components"]
    ML2 -->|"İzleme & Güvenlik"| MON{"Ne Gerekiyor?"}
    MON -->|"Etiketsiz girdi dağılım kayması"| DQ["Model Monitor: Data Quality"]
    MON -->|"Concept Drift (Ground Truth şart!)"| MQ["Model Monitor: Model Quality"]
    MON -->|"Önyargı & SHAP açıklaması"| CLR["SageMaker Clarify"]
    MON -->|"Sıfır giden ağ (3. parti kod)"| ISO["EnableNetworkIsolation=True"]
    MON -->|"Özel VPC içi RDS + internet yok"| VPC["VpcConfig + VPC Endpoints"]
```
- **7 Hızlı Sınav Eleme Kuralı (`MLA-C01`):**
  1. `POSIX file interface without downloading dataset to EBS` sorusunda `Pipe Mode` veya `File Mode` şıklarını ele, `Fast File Mode` seç; `XGBoost CSV` sorusunda başlık satırlı veya hedefi son sütunda bırakan şıkları ele (`No header + target in column 0`!).
  2. `Scale / impute / SMOTE before train-test split` içeren her şıkkı anında ele (`Split FIRST, fit_transform ONLY on train`).
  3. `500 MB payload / 20-minute inference / SNS notification` sorusunda `Real-Time` ve `Serverless` şıklarını anında ele, `Asynchronous Inference` seç.
  4. `Independent auto scaling per model on shared GPU instances` sorusunda `MME` şıkkını ele (`Inference Components` seç); `Elastic Inference` geçen her şıkkı emekli olduğu için ele (`AWS Inferentia ml.inf2 + Neuron SDK` seç!).
  5. `Validate new model on live traffic with zero customer impact` sorusunda `A/B Production Variants` şıkkını ele (`Shadow Testing` seç).
  6. `Detect Concept Drift / accuracy drop` için `Model Quality Monitor` seçerken `Ground Truth labels` birleştirmesi yoksa o şıkkı ele (`Data Quality Monitor` etiketsiz çalışır).
  7. `Container must reach private RDS in VPC` sorusunda `EnableNetworkIsolation=True` şıkkını ele (çünkü VPC içi dahil tüm ağı keser — `VpcConfig + VPC Endpoints` seç; yalnızca `zero outbound calls allowed` dendiğinde `EnableNetworkIsolation=True` seç!).
- **Doğrulanan Kaynaklar:**
  - AWS Official MLA-C01 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/
  - Amazon SageMaker AI Developer Guide (Input Modes, Feature Store, Distributed Training, Hosting, Pipelines, Model Monitor, Clarify, Security): `docs.aws.amazon.com`
  - Tutorials Dojo MLA-C01 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.7 SAP-C02 — AWS Certified Solutions Architect – Professional
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/07_SAP-C02_Solutions_Architect_Professional/SAP_C02_Master_AI_Tutor_Context.json` (v2.1, 1-space, %5.84 whitespace, 0 hata/0 uyarı) ve `SAP_C02_Progress.json` (v3.0, 60 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 4 Domain (`Design Solutions for Organizational Complexity %26`, `Design for New Solutions %29`, `Continuous Improvement for Existing Solutions %25`, `Accelerate Workload Migration and Modernization %20`), 20 resmi Task Statement (`1.1`–`4.4`), 75 soru (65 scored + 10 unscored), 180 dakika, geçme puanı 750/1000.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Sınav 100–200 kelimelik yoğun kurumsal senaryolarla ciddi okuma dayanıklılığı ve zaman yönetimi (~2.4 dk/soru) gerektirir; dört şıkkın tamamı teknik olarak çalışabilir görünür ancak yalnızca bir tanesi son cümledeki rekabet eden kısıtları (`lowest operational overhead`, `most cost-effective`, `RPO < 5s`, `zero downtime`) ihlal etmez. En yüksek hata oranları **SCP Management Account istisnası**, **TGW Appliance Mode & BGP Local Preference vs AS_PATH Prepending**, **On-Prem -> S3 Interface vs Gateway Endpoint**, **CloudFormation StackSets `SERVICE_MANAGED`**, **Route 53 ARC & S3 MRAP**, **AWS MGN vs DRS & DMS Limited LOB + SCT** ve **Cross-AZ veri transferi / RI-SP Sharing** konularında toplanmaktadır.
- **Karar Ağacı 1 — Kurumsal Çoklu Hesap Yönetişimi ve Hibrit Ağ Seçimi:**
```mermaid
flowchart TD
    ENT["Kurumsal Yönetişim & Hibrit Ağ"] -->|"Çoklu Hesap & Yetki Sınırı"| IAM{"Kontrol İhtiyacı?"}
    IAM -->|"Üye hesap üst tavanı (Root dahil)"| SCP["AWS Organizations SCP (Management Hariç)"]
    IAM -->|"Geliştirici rol yaratırken yetki tavanı"| PB["IAM Permissions Boundary"]
    IAM -->|"3. Parti Confused Deputy koruması"| EXT["Cross-Account Role + sts:ExternalId"]
    IAM -->|"OU'ya yeni hesap girince otomatik stack"| STK["CFN StackSets SERVICE_MANAGED"]
    IAM -->|"Subnet / TGW / DNS kuralı paylaşımı"| RAM["AWS Resource Access Manager"]
    ENT -->|"Hibrit Bağlantı & DNS"| NET{"Trafik / Protokol?"}
    NET -->|"On-Prem -> S3 özel IP erişimi"| IFP["Interface VPC Endpoint (PrivateLink)"]
    NET -->|"Stateful NGFW asimetrik paket düşmesi"| APP["TGW Appliance Mode (+ GWLB)"]
    NET -->|"BGP: Çıkış (On-Prem->AWS) vs Dönüş"| BGP["Çıkış: Local Pref | Dönüş: AS_PATH Prepend"]
    NET -->|"On-Prem -> AWS DNS vs AWS -> On-Prem"| DNS["Inbound Endpoint | Outbound + Rule"]
```
- **Karar Ağacı 2 — Çoklu Bölge DR, Göç ve Modernizasyon Seçimi:**
```mermaid
flowchart TD
    MIG["Dayanıklılık, Göç & Modernizasyon"] -->|"Çoklu Bölge DR & Depolama"| DR{"RTO / Veri İhtiyacı?"}
    DR -->|"Kota kontrolü + DNS-bağımsız anahtar"| ARC["Route 53 ARC (Readiness + Routing)"]
    DR -->|"Küresel tek S3 uç noktası"| MRAP["S3 Multi-Region Access Points (MRAP)"]
    DR -->|"İlişkisel <1sn RPO / Planlı RPO=0"| AUR["Aurora Global DB (+ RDS Proxy)"]
    DR -->|"Aktif-Aktif küresel NoSQL yazma"| DDB["DynamoDB Global Tables"]
    MIG -->|"Sunucu & Veritabanı Göçü"| TOOL{"İş Yükü Türü?"}
    TOOL -->|"Sürekli blok replikasyonlu Rehost"| MGN["AWS MGN (DR+Failback ise AWS DRS)"]
    TOOL -->|"VMware araçlarını bozmadan taşıma"| REL["Relocate (VMware Cloud on AWS)"]
    TOOL -->|"Oracle/SQL -> Aurora + Prosedür"| DMS["AWS SCT + AWS DMS (Limited LOB + CDC)"]
    TOOL -->|"100+ TB yavaş hat (<100 Mbps)"| SNW["AWS Snowball Edge (Hızlı hat: DataSync)"]
    MIG -->|"Modernizasyon"| MOD{"Hedef?"}
    MOD -->|"Monoliti kesintisiz kademeli bölme"| STR["Strangler Fig (Refactor Spaces)"]
    MOD -->|"K8s yükü olmadan >15 dk konteyner"| ECS["Amazon ECS on Fargate (+ App2Container)"]
```
- **7 Hızlı Sınav Eleme Kuralı (`SAP-C02`):**
  1. `Apply SCP to restrict Management Account` veya `SCP grants permissions directly` içeren şıkları anında ele (SCP izin vermez ve Management Account'u etkilemez!).
  2. `Access S3 from on-premises over Direct Connect using Gateway VPC Endpoint` şıkkını anında ele (`Interface VPC Endpoint` seç); `Stateful firewall behind TGW drops packets` sorusunda `Appliance Mode` içermeyen şıkları ele.
  3. `Influence AWS-to-on-premises return traffic` sorusunda `BGP Local Preference` şıkkını ele (`AS_PATH Prepending` seç; Local Preference yalnızca giden tarafı etkiler).
  4. `Auto-deploy stacks when new account joins OU` sorusunda `SELF_MANAGED` StackSets şıkkını ele (`SERVICE_MANAGED + AutoDeployment` seç); `Prevent untagged EC2 creation` için tek başına `Tag Policies` şıkkını ele (`Tag Policies + SCP` seç).
  5. `Migrate stored procedures with DMS only` veya `Speed up DMS BLOB migration with Full LOB Mode` şıklarını anında ele (`AWS SCT + Limited LOB Mode` seç!).
  6. `Run Docker containers with lowest operational overhead` (Kubernetes/Helm geçmiyorsa) sorusunda `Amazon EKS` şıkkını ele (`Amazon ECS on AWS Fargate` seç).
  7. `Encrypt 50 million existing S3 objects retroactively` sorusunda yalnızca `S3 Default Encryption` açan şıkkı ele (`S3 Batch Operations Copy` seç); `Compute Optimizer memory metrics` için `Detailed Monitoring` şıkkını ele (`Unified CloudWatch Agent` seç).
- **Doğrulanan Kaynaklar:**
  - AWS Official SAP-C02 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-solutions-architect-professional/
  - AWS Whitepapers (Multi-Account Strategy, Hybrid Connectivity, Disaster Recovery Workloads, MAP): `docs.aws.amazon.com`
  - Tutorials Dojo SAP-C02 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.8 DOP-C02 — AWS Certified DevOps Engineer – Professional
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/08_DOP-C02_DevOps_Engineer_Professional/DOP_C02_Master_AI_Tutor_Context.json` (v2.1, 1-space, %5.41 whitespace, 0 hata/0 uyarı) ve `DOP_C02_Progress.json` (v3.0, 60 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 6 Domain (`SDLC Automation %22`, `Configuration Management and IaC %17`, `Resilient Cloud Solutions %15`, `Monitoring and Logging %15`, `Incident and Event Response %14`, `Security and Compliance %17`), 19 resmi Task Statement (`1.1`–`6.3`), 75 soru (65 scored + 10 unscored), 180 dakika, geçme puanı 750/1000.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Adaylar en çok çoklu paragraflı uzun senaryolarda 180 dakikalık zaman baskısı altında dört çalışan şık arasından `lowest operational overhead`, `no custom scripts` ve `least privilege` kısıtlarını sağlayan tek mimariyi ayıklamakta zorlanmaktadır. En yüksek hata oranları **Cross-Account CodePipeline Artifact CMK**, **CodeDeploy Lambda `PutLifecycleEventExecutionStatus`**, **CloudFormation `UpdateReplacePolicy` vs `DeletionPolicy` & `CreationPolicy`**, **StackSets `SERVICE_MANAGED`**, **CloudWatch OAM & EMF & 2 Subscription Filter sınırı**, **CloudTrail Digest bütünlük doğrulaması**, **EventBridge `Input Transformer` & `Pipes` & `us-east-1` Health olayları**, **ECS `CannotPullContainerError` (`Task Execution Role` + `S3 Gateway Endpoint`)** ve **Secrets Manager VPC içi rotasyon Lambda'sı** konularında toplanmaktadır. Güncel 2025/2026 bağlamında `AWS CodeConnections`, `Amazon Q Developer`, `CloudWatch OAM` ve `Inspector v2` (EC2/ECR/Lambda) öne çıkarken `OpsWorks` yalnızca legacy göç bağlamında kalmaktadır.
- **Karar Ağacı 1 — SDLC Otomasyonu, IaC Yaşam Döngüsü ve Filo Yapılandırması:**
```mermaid
flowchart TD
    DEV["DevOps SDLC & IaC İhtiyacı"] -->|"CI/CD & Yapıtlar"| CICD{"Sorun / Gereksinim?"}
    CICD -->|"Harici Git (GitHub/GitLab) token'sız bağ"| CON["AWS CodeConnections + Pipeline V2"]
    CICD -->|"Cross-Account Pipeline AccessDenied"| CMK["Artifact S3 CMK + Target kms:Decrypt"]
    CICD -->|"CodeBuild Docker daemon hatası"| PRV["privilegedMode: true + Local Layer Cache"]
    CICD -->|"Özel VPC'de npm/PyPI/Maven önbellek"| ART["AWS CodeArtifact (+ PrivateLink)"]
    CICD -->|"Lambda/ECS Blue-Green doğrulama"| HOK["BeforeAllowTraffic + PutLifecycleEventExecutionStatus"]
    DEV -->|"CloudFormation & SSM Filo"| IAC{"Kapsam?"}
    IAC -->|"UpdateStack Replacement veri kaybı"| URP["UpdateReplacePolicy: Retain/Snapshot"]
    IAC -->|"UserData bitmeden CREATE_COMPLETE"| CRP["CreationPolicy + cfn-signal"]
    IAC -->|"OU'ya yeni hesap girince otomatik yığın"| STK["StackSets SERVICE_MANAGED + AutoDeployment"]
    IAC -->|"Sürekli OS durumu vs. Onaylı yama vs. Golden AMI"| SSM["State Manager | Patch Manager | Image Builder"]
```
- **Karar Ağacı 2 — Gözlemlenebilirlik, Olay Yanıtı ve DevSecOps Otomasyonu:**
```mermaid
flowchart TD
    OPS["Gözlemlenebilirlik / Olay / Güvenlik"] -->|"İzleme & Denetim"| MON{"Hedef?"}
    MON -->|"Veri kopyalamadan çoklu hesap CloudWatch"| OAM["CloudWatch OAM (Sink & Source)"]
    MON -->|"PutMetricData gecikmesiz Lambda metriği"| EMF["CloudWatch Embedded Metric Format (EMF)"]
    MON -->|"Log Group'ta 3+ gerçek zamanlı hedef"| KDS["1 Subscription Filter -> Kinesis Data Streams"]
    MON -->|"CloudTrail S3 değiştirilmedi kanıtı"| DIG["Log File Integrity Validation (Digest)"]
    OPS -->|"Olay Yanıtı & Uyumluluk"| INC{"Olay Türü?"}
    INC -->|"Config ihlalini kodsuz düzelt"| CFG["AWS Config + SSM Automation Runbook"]
    INC -->|"GuardDuty ele geçirilmiş EC2"| QRN["Detach ASG + Quarantine SG + EBS Snapshot"]
    INC -->|"Lambda'sız EventBridge JSON özet / SQS->SFN"| EVB["Input Transformer | EventBridge Pipes"]
    INC -->|"EC2/ECR/Lambda CVE vs İmzalı Lambda paketi"| SEC["Inspector v2 | AWS Signer (Enforce)"]
```
- **7 Hızlı Sınav Eleme Kuralı (`DOP-C02`):**
  1. `Cross-account CodePipeline fails to read S3 artifact` sorusunda `aws/s3` anahtarını veya sadece IAM `AdministratorAccess` ekleyen şıkları ele — **Customer Managed KMS Key (CMK)** + Key Policy şarttır.
  2. `CodeDeploy Lambda/ECS hook hangs 1 hour and fails` sorusunda `ValidateService` (EC2!) şıklarını ele — `BeforeAllowTraffic` + **`codedeploy:PutLifecycleEventExecutionStatus`** seç.
  3. `Preserve RDS/EBS when CloudFormation UpdateStack replaces the resource` sorusunda tek başına `DeletionPolicy` şıkkını ele (`UpdateReplacePolicy` seç); `UserData bitmesini bekle` için tek başına `DependsOn` ele (`CreationPolicy + cfn-signal` seç).
  4. `Remediate non-compliant Security Group / S3 with lowest operational overhead` sorusunda özel Lambda/cron yazan şıkları ele (`AWS Config + SSM Automation Runbook` seç); `GuardDuty compromised EC2` sorusunda `TerminateInstances` şıkkını ele (`Detach ASG + Quarantine SG + EBS Snapshot` seç).
  5. `Centralize CloudWatch across 50 accounts without duplicating log data` sorusunda `Subscription Filter -> OpenSearch/S3` şıklarını ele (`CloudWatch OAM` seç); `Lambda PutMetricData throttling` sorusunda `CloudWatch EMF` seç.
  6. `ECS Fargate private subnet CannotPullContainerError` sorusunda sadece `Task Role` değiştiren veya `S3 Gateway Endpoint` eklemeyen şıkları ele (`Task Execution Role` + `ecr.api` + `ecr.dkr` + **`S3 Gateway Endpoint`** seç!).
  7. `GitHub Actions deploy without static IAM keys` sorusunda `Secrets Manager`'da Access Key saklayan şıkları ele (`IAM OIDC + AssumeRoleWithWebIdentity` seç); `Automatic DB credential rotation` sorusunda `SSM Parameter Store` şıkkını ele (`Secrets Manager` seç).
- **Doğrulanan Kaynaklar:**
  - AWS Official DOP-C02 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-devops-engineer-professional/
  - AWS CodePipeline, CodeBuild, CodeDeploy, CloudFormation, Systems Manager, CloudWatch OAM/EMF, EventBridge, AWS Config & Security Hub Documentation (`docs.aws.amazon.com`)
  - Tutorials Dojo DOP-C02 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.9 ANS-C01 — AWS Certified Advanced Networking – Specialty
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/09_ANS-C01_Advanced_Networking_Specialty/ANS_C01_Master_AI_Tutor_Context.json` (v2.1, 1-space, %5.69 whitespace, 0 hata/0 uyarı) ve `ANS_C01_Progress.json` (v3.0, 60 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 4 Domain (`Network Design %30`, `Network Implementation %26`, `Network Management and Operation %20`, `Network Security, Compliance, and Governance %24`), 16 resmi Task Statement (`1.1`–`4.3`), 65 soru (50 scored + 15 unscored), 170 dakika, geçme puanı 750/1000.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Sınav paket akışı (packet walk), protokol sayıları ve hibrit yönlendirme tuzakları açısından en teknik AWS Specialty sertifikasıdır. Adaylar en çok **BGP Longest Prefix Match vs. Local Preference Communities (`7224:7300`) vs. `AS_PATH`**, **Public VIF (`7224:9100-9300`, `NO_EXPORT`) & 100 Önek Limiti**, **Direct Connect `DXGW` (max 6 TGW / 20 VGW, ancak TGW-to-TGW transit YOK) & `%99.99 SLA` (2 lokasyonda 4 hat)**, **MACsec (`10G/100G Dedicated` şartı) vs. `Private IP VPN`**, **MTU/PMTUD siyah delikleri (TGW `8500` vs VPC `9001`, `ICMP Type 3 Code 4`)**, **TGW `Appliance Mode` + `IGW Edge Association` + `GWLB` (`GENEVE UDP 6081`)**, **Route 53 Resolver (`FORWARD` PHZ'yi ezer -> `SYSTEM` kurtarır, TCP+UDP 53, Cross-Account `CreateVPCAssociationAuthorization`)**, **NLB Hairpinning (`Proxy Protocol v2`, Cross-Zone varsayılan KAPALI)**, **VPC Flow Logs `pkt-srcaddr` & `Traffic Mirroring` (Nitro + `VXLAN UDP 4789`)**, **`AWS Cloud WAN` (`Segments` + `NFG`)**, **`Amazon VPC Lattice`** ve **EKS VPC CNI (`Prefix Delegation` / `Custom Networking` `100.64.0.0/10`)** konularından puan kaybetmektedir.
- **Karar Ağacı 1 — Hibrit Bağlantı, BGP Yol Seçimi ve Çoklu VPC Topolojisi:**
```mermaid
flowchart TD
    HYB["Hibrit & Çoklu VPC Ağ İhtiyacı"] -->|"On-Prem <-> AWS Bağlantı"| DXV{"Gereksinim?"}
    DXV -->|"Çoklu Bölge TGW (1-6 TGW)"| TVIF["Transit VIF + DXGW (1G+ Hosted/Dedicated)"]
    DXV -->|"S3/Genel AWS Servisleri (Public IP)"| PVIF["Public VIF (NO_EXPORT, 7224:9100-9300)"]
    DXV -->|"Şubeler arası VPC'ye girmeden"| SLK["Direct Connect SiteLink"]
    DXV -->|"10G/100G L2 Şifreleme vs 1G/Hosted"| ENC{"Port Türü?"}
    ENC -->|"10G/100G Dedicated / LAG"| MAC["MACsec (IEEE 802.1AE)"]
    ENC -->|"1G veya Hosted Connection"| VPN["Site-to-Site VPN over DX (Private IP VPN)"]
    HYB -->|"BGP Dönüş Yolu (AWS -> On-Prem)"| BGP{"Öncelik Sırası?"}
    BGP -->|"1. Farklı CIDR Uzunluğu (/25 vs /16)"| LPM["Longest Prefix Match Kazanır!"]
    BGP -->|"2. Eşit CIDR + AWS Etiketi"| LOC["7224:7300 > 7224:7200 > 7224:7100"]
    BGP -->|"3. Eşit Topluluk -> Kısa Yol"| ASP["AS_PATH Prepending -> MED"]
    HYB -->|"Çoklu VPC & Çakışan CIDR"| VPC{"Kısıt?"}
    VPC -->|"Çakışan CIDR L4 tek yönlü"| PLK["AWS PrivateLink (NLB)"]
    VPC -->|"Çakışan CIDR L7 + IAM AuthZ"| LAT["Amazon VPC Lattice"]
    VPC -->|"Küresel Politika Güdümlü SD-WAN"| CWN["AWS Cloud WAN (Segments + NFG)"]
    VPC -->|"2 VPC 80TB/ay ($0 TGW ücreti)"| PER["VPC Peering (Kısayol)"]
```
- **Karar Ağacı 2 — İnceleme (Inspection), DNS Hiyerarşisi ve Ağ Sorun Giderme:**
```mermaid
flowchart TD
    SEC["Güvenlik, DNS & Sorun Giderme"] -->|"Firewall & IGW / TGW Akışı"| FW{"Trafik Yönü?"}
    FW -->|"TGW Inspection VPC AZ asimetrisi"| APP["TGW Appliance Mode (+ GWLB GENEVE 6081)"]
    FW -->|"İnternet -> IGW -> ALB öncesi denetim"| EDG["IGW Edge Association Route Table -> NFW/GWLBe"]
    FW -->|"VPC Outbound FQDN + Suricata + TLS"| NFW["AWS Network Firewall"]
    FW -->|"Tüm ağda yasaklı yol denetimi"| NAA["VPC Network Access Analyzer"]
    SEC -->|"Hibrit & Split-Horizon DNS"| DNS{"Senaryo?"}
    DNS -->|"On-Prem -> AWS PHZ"| INB["Resolver Inbound Endpoint (2+ AZ, TCP/UDP 53)"]
    DNS -->|"AWS -> On-Prem AD"| OUT["Outbound Endpoint + RAM Rules"]
    DNS -->|"FORWARD içindeki alt alanı VPC'de tut"| SYS["Daha Spesifik SYSTEM Kuralı"]
    SEC -->|"Arıza İmzası (Troubleshooting)"| TRB{"Semptom?"}
    TRB -->|"Ping OK, büyük aktarım/TLS donuyor"| MTU["PMTUD Black Hole (ICMP T3C4 / MSS Clamping)"]
    TRB -->|"443 ACCEPT + Geçici Port REJECT"| NAC["Stateless NACL Outbound Ephemeral (1024-65535)"]
    TRB -->|"NAT GW arkasındaki gerçek EC2 IP"| FLW["Flow Logs v5: pkt-srcaddr / pkt-dstaddr"]
    TRB -->|"Bant dışı L7 ham paket IDS (VXLAN 4789)"| MIR["VPC Traffic Mirroring (Nitro Zorunlu)"]
```
- **7 Hızlı Sınav Eleme Kuralı (`ANS-C01`):**
  1. `Direct Connect is UP but traffic goes to backup VPN` sorusunda `/25` vs `/16` gibi farklı prefix uzunluğu varsa `DX always beats VPN` şıkkını anında ele — **Longest Prefix Match** her zaman kazanır; ayrıca `7224:7300` Local Pref topluluğunun `AS_PATH` prepending'i yendiğini unutma!
  2. `MACsec on 1 Gbps or Hosted Connection` veya `Transit VIF on 500 Mbps Hosted Connection` şıklarını anında ele (`MACsec` yalnız `10G/100G Dedicated`; `Transit VIF` yalnız `>=1G Hosted` veya `Dedicated`); `99.99% DX SLA` sorusunda tek lokasyonda 2 bağlantı şıkkını ele (**en az 2 lokasyonda 4 bağlantı**!).
  3. `Stateful firewall behind TGW drops return packets` sorusunda `Appliance Mode` içermeyen şıkları ele; `Inspect incoming IGW traffic before ALB` sorusunda yalnızca subnet route değiştiren şıkları ele (**`IGW Edge Association Route Table`** seç!).
  4. `Small ping works, large scp/TLS hangs` sorusunda DNS/SG şıklarını ele — **PMTUD Black Hole (`ICMP Type 3 Code 4` izni + `TCP MSS Clamping`, TGW `8500` MTU)** seç; `Flow Logs inbound ACCEPT + ephemeral port REJECT` sorusunda Security Group'u ele (**`Stateless NACL`** seç!).
  5. `Share Private Hosted Zone with AWS RAM` şıkkını anında ele (`CreateVPCAssociationAuthorization + AssociateVPCWithHostedZone` gerekir; RAM yalnızca Resolver Rules paylaşır!); `PHZ fallback to Public Hosted Zone` şıkkını ele (fallback YOKTUR, `NXDOMAIN` döner!).
  6. `On-premises -> S3 over Direct Connect using private IP via Gateway VPC Endpoint` şıkkını anında ele (**`S3 Interface VPC Endpoint`** seç!); `CloudFront ACM certificate in eu-central-1` veya `Route 53 DNSSEC KMS key in eu-west-1` şıklarını ele (ikisi de **`us-east-1`** zorunludur!).
  7. `VPC Traffic Mirroring on t2.micro (Xen)` veya `VPC Flow Logs capturing 169.254.169.254 IMDS / L7 payload` şıklarını anında ele (`Traffic Mirroring` = Nitro + `VXLAN 4789`; `NAT GW gerçek IP` = `pkt-srcaddr`; `VPC genelinde istenmeyen yol denetimi` = `Network Access Analyzer`!).
- **Doğrulanan Kaynaklar:**
  - AWS Official ANS-C01 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-advanced-networking-specialty/
  - AWS Direct Connect, Transit Gateway, AWS Cloud WAN, VPC Flow Logs, Gateway Load Balancer, Route 53 Resolver & AWS Network Firewall Documentation (`docs.aws.amazon.com`)
  - Tutorials Dojo ANS-C01 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.10 SCS-C02 — AWS Certified Security – Specialty
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/10_SCS-C02_Security_Specialty/SCS_C02_Master_AI_Tutor_Context.json` (v2.1, 1-space, %5.53 whitespace, 0 hata/0 uyarı) ve `SCS_C02_Progress.json` (v3.0, 60 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation & `SCS-C03` Geçiş Notu):**
  - Resmi `SCS-C02` Exam Guide: 6 Domain (`Threat Detection and Incident Response %14`, `Security Logging and Monitoring %18`, `Infrastructure Security %20`, `Identity and Access Management %16`, `Data Protection %18`, `Management and Security Governance %14`), 22 resmi Task Statement (`1.1`–`6.4`), 65 soru (50 scored + 15 unscored), 170 dakika, geçme puanı 750/1000.
  - **`SCS-C03` Yaşam Döngüsü Güncellemesi (2 Aralık 2025):** AWS, `SCS-C02` sürümünü 2 Aralık 2025 itibarıyla emekliye ayırarak **`SCS-C03`** sürümünü devreye almıştır (`Detection %16`, `Incident Response %14`, `Infrastructure Security %18`, `IAM %20` — en yüksek domain!, `Data Protection %18`, `Security Foundations and Governance %14`; ayrıca GenAI/OWASP LLM Top 10 güvenliği, Open Cybersecurity Schema Framework `OCSF` ve Ordering/Matching soru tipleri eklenmiştir). Üretilen paket resmi `SCS-C02` 6-Domain yapısını korurken `SCS-C03` teknik derinliğini de içerir.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Adaylar Tutorials Dojo denemelerinde ilk turda %40–%60 bandında zorlanıp gerçek sınavda en çok "iki makul görünen şık" arasında seçim yapmaktadır. En yüksek hata oranları **IAM politika değerlendirme sırası (aynı hesap Resource Policy istisnası & KMS root delegasyonu kilidi)**, **ele geçirilmiş IAM (`aws:TokenIssueTime`) vs EC2 (`Detach ASG` -> `Quarantine SG` -> `RAM/EBS Snapshot`)**, **`EXTERNAL` KMS otomatik rotasyon yasağı & `DeleteImportedKeyMaterial` 0 gün**, **`CloudHSM` (AWS kurtaramaz)**, **`S3 Server Access Logs` SSE-KMS yasağı & `aws-waf-logs-` ön eki**, **EventBridge `us-east-1` küresel olay kuralı**, **`aws:ViaAWSService` & `sts:ExternalId`**, **`VPC Endpoint Policy` S3 veri sızdırma önleme**, **`CloudFront OAC` + `ALB Bypass`** ve **`Organizations SCP Region Lock` küresel servis muafiyeti** konularında toplanmaktadır.
- **Karar Ağacı 1 — IAM Politika Değerlendirme, KMS Anahtar Yaşam Döngüsü ve Olay Müdahalesi:**
```mermaid
flowchart TD
    SEC1["IAM / KMS / Olay Müdahale"] -->|"IAM Politika Değerlendirme"| IAM{"Politika Akışı?"}
    IAM -->|"1. Herhangi bir yerde Deny"| EXP["Explicit DENY Kazanır!"]
    IAM -->|"2. Üye hesap tavanı"| SCP["Organizations SCP (Management Hariç)"]
    IAM -->|"3. Aynı Hesap vs Çapraz Hesap"| RES{"Resource Policy?"}
    RES -->|"Aynı Hesap (KMS hariç)"| UNI["Resource Allow VEYA Identity Allow"]
    RES -->|"Çapraz Hesap"| INT["Hedef Allow VE Kaynak Identity Allow"]
    IAM -->|"4. Tavan Kesişimi"| BND["Identity ∩ Boundary ∩ Session"]
    SEC1 -->|"KMS / HSM Seçimi"| KMS{"Anahtar İhtiyacı?"}
    KMS -->|"BYOK + Anında Silme (Rotasyon YOK)"| EXT["KMS Origin: EXTERNAL"]
    KMS -->|"Çoklu Bölge Yeniden Şifrelemeden Çöz"| MRK["KMS Multi-Region (mrk-)"]
    KMS -->|"Tek Kiracı FIPS L3 (AWS Kurtaramaz!)"| HSM["AWS CloudHSM / KMS XKS"]
    SEC1 -->|"Ele Geçirilmiş Kaynak (IR)"| IR{"Hedef Nedir?"}
    IR -->|"Sızmış IAM Access Key"| KEY["Deactivate + aws:TokenIssueTime Deny"]
    IR -->|"Ele Geçirilmiş EC2 (ASG)"| EC2["Detach ASG -> Quarantine SG -> RAM/EBS Snap"]
```
- **Karar Ağacı 2 — Tehdit Tespiti, Loglama, Kenar Savunması ve Yönetişim:**
```mermaid
flowchart TD
    SEC2["Tespit, Loglama, Kenar & Yönetişim"] -->|"Tespit & Analiz"| DET{"Ne Arıyoruz?"}
    DET -->|"Canlı tehdit + ajansız EBS malware"| GD["Amazon GuardDuty (+ Detective Kök Neden)"]
    DET -->|"EC2 / ECR / Lambda CVE"| INS["Amazon Inspector v2"]
    DET -->|"S3'te PII Keşfi"| MAC["Amazon Macie"]
    SEC2 -->|"Loglama & Kenar"| LOG{"Gereksinim?"}
    LOG -->|"S3 nesne API + SHA-256 Digest"| CT["CloudTrail Data Events (S3 Logs: SSE-S3!)"]
    LOG -->|"S3 TB arşiv SQL (en ucuz)"| ATH["Athena + Partition Projection (veya CT Lake)"]
    LOG -->|"CloudFront + S3 SSE-KMS & ALB Bypass"| CF["OAC + ALB Prefix List + Custom Header"]
    LOG -->|"EC2 SSRF & Bastion'sız Erişim"| CMP["IMDSv2 (Hop=1) + SSM Session Manager"]
    SEC2 -->|"Yönetişim & WORM"| GOV{"Kısıt?"}
    GOV -->|"Root dahil silinemez WORM"| ORM["S3 Object Lock / Backup Vault Compliance"]
    GOV -->|"AWS Raporları/BAA vs Hesap Kanıtı"| AUD["AWS Artifact | AWS Audit Manager"]
    GOV -->|"Çoklu Hesap WAF/SG/NFW"| FMS["AWS Firewall Manager (AWS Config Şart!)"]
```
- **7 Hızlı Sınav Eleme Kuralı (`SCS-C02`):**
  1. `Same-account S3 Bucket Policy allows user whose Identity policy has no S3 permissions` sorusunda `Access Denied` şıkkını anında ele — aynı hesapta `Resource Policy Allow` yeterlidir (Explicit Deny/SCP/Boundary yoksa); buna karşın `KMS Key Policy` `:root` delegasyonu yoksa IAM Admin bile kilitlenir!
  2. `Compromised EC2 instance` sorusunda `TerminateInstances` veya `RebootInstances` içeren şıkları anında ele (**`ASG DetachInstances` -> `Quarantine SG` -> `Detach IAM Role` -> `Memory Dump + EBS Snapshot`**); `Compromised IAM key with active STS sessions` sorusunda yalnızca anahtar silen şıkları ele (**`aws:TokenIssueTime` Explicit Deny** şarttır!).
  3. `Automatic annual rotation on Origin: EXTERNAL (imported) KMS key` veya `Share aws/ebs / aws/rds encrypted snapshot across accounts` şıklarını anında ele (`EXTERNAL` otomatik dönmez, `DeleteImportedKeyMaterial` 0 günde siler; paylaşım için **CMK** şarttır!).
  4. `S3 Server Access Logs to SSE-KMS bucket` veya `WAF log group named prod-waf-logs` şıklarını anında ele (`Server Access Logs` yalnız `SSE-S3`; WAF hedefi **`aws-waf-logs-`** ile başlamalı; `VPC Flow Logs` `.2` DNS ve `169.254.169.254`'ü kaydetmez!).
  5. `EventBridge rule in eu-central-1 for Root ConsoleLogin / IAM changes` şıkkını ele (**`us-east-1`** zorunludur); `CloudWatch Alarm -> KMS encrypted SNS using aws/sns` şıkkını ele (**CMK + `cloudwatch.amazonaws.com` Key Policy** gerekir!).
  6. `CloudFront OAI with SSE-KMS S3 bucket` veya `AWS WAF attached to NLB` şıklarını anında ele (`OAC` + `KMS Key Policy` seç; ALB bypass için `CloudFront Prefix List + Custom Origin Header`; EC2 SSRF için `IMDSv2 HttpTokens=required`!).
  7. `SCP restricting Management Account` veya `Region-lock SCP without NotAction for IAM/STS/CloudFront` veya `Tag Policy alone blocks untagged EC2` şıklarını anında ele (`Artifact` = AWS raporları/BAA, `Audit Manager` = kendi hesap kanıtın; `Object Lock Compliance Mode` = Root bile silemez!).
- **Doğrulanan Kaynaklar:**
  - AWS Official Security – Specialty Exam Page & Exam Guide (`SCS-C02` & `SCS-C03` transition notices): https://aws.amazon.com/certification/certified-security-specialty/
  - AWS Security Reference Architecture (SRA), AWS KMS Cryptographic Details, AWS Incident Response Guide (`docs.aws.amazon.com`)
  - Tutorials Dojo SCS-C02 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.

### 5.11 MLS-C01 — AWS Certified Machine Learning – Specialty
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/11_MLS-C01_Machine_Learning_Specialty/MLS_C01_Master_AI_Tutor_Context.json` (v2.1, 1-space, %6.26 whitespace, 0 hata/0 uyarı) ve `MLS_C01_Progress.json` (v3.0, 60 saatlik adaptif plan).
- **2025/2026 Müfredat ve Yaşam Döngüsü Bulguları (Triangulation + Mart 2026 Emeklilik Notu):**
  - Resmi `MLS-C01` Exam Guide: 4 Domain (`Data Engineering %20`, `Exploratory Data Analysis %24`, `Modeling %36`, `Machine Learning Implementation and Operations %20`), 15 resmi Task Statement (`1.1`–`4.4`), 65 soru (50 scored + 15 unscored), 180 dakika, geçme puanı 750/1000.
  - **2026 Emeklilik & Halef Yol Notu:** AWS, klasik model-merkezli **`MLS-C01`** sınavını **31 Mart 2026** itibarıyla resmi olarak emekliye ayırmıştır (yeni kayıtlar kapalıdır; 31 Mart 2026 öncesi kazanılan sertifikalar 3 yıllık standart geçerliliklerini korur). AWS, tekil Specialty yolu yerine modern çok katmanlı portföye geçmiştir: **`AIF-C01`** (Foundational), **`MLA-C01 / MLA-C02`** (ML Engineer – Associate) ve **`AIP-C01`** (Generative AI Developer – Professional). Üretilen eğitim paketi ise eksiksiz `MLS-C01` 4-Domain Specialty veri bilimi ve derin ML derinliğini korumaktadır.
  - Reddit `r/AWSCertifications` & `Tutorials Dojo` bulguları: Sınavın %60'ı (EDA %24 + Modeling %36) saf veri bilimi, istatistik, metrik matematiği ve SageMaker yerleşik algoritma sezgisidir. Adaylar en çok **Data Leakage & SMOTE sıralaması (split FIRST)**, **Skewed dağılımda Median vs Mean & Box Plot yorumu**, **Scale-invariant XGBoost vs Z-score PCA/SVM**, **PR-AUC vs ROC-AUC (aşırı dengesiz veri)**, **Precision vs Recall & Threshold ayarı**, **RMSE vs MAE**, **Exploding (`Gradient Clipping`) vs Vanishing (`ReLU/BatchNorm/ResNet`)**, **SageMaker Built-in algoritmalar (`XGBoost CSV header yok + kolon 0`, `DeepAR`, `RCF`, `IP Insights`, `FM`, `Semantic Segmentation`)**, **Hyperband vs Bayesian HPO** ve **`EnableNetworkIsolation=True` vs `VpcConfig`** ayrımlarından puan kaybetmektedir.
- **Karar Ağacı 1 — Veri Hazırlama, EDA ve Model / Algoritma Seçimi (`Domain 1–3`):**
```mermaid
flowchart TD
    DS["Veri Bilimi & Modelleme İhtiyacı"] -->|"Veri Mühendisliği & Format"| ENG{"Gereksinim?"}
    ENG -->|"S3 sub-ms GPU POSIX"| FSX["Amazon FSx for Lustre"]
    ENG -->|"En hızlı SageMaker akışı"| PIP["Pipe Mode (RecordIO-Protobuf)"]
    ENG -->|"Athena SQL scan maliyeti"| PRQ["Apache Parquet / ORC"]
    DS -->|"EDA & Ön İşleme"| EDA{"Veri Özelliği?"}
    EDA -->|"Çarpık/aykırı eksik veri"| MED["Median Imputation + RobustScaler (Train-only!)"]
    EDA -->|"Aşırı dengesiz (%0.5 pozitif)"| IMB["Split FIRST -> Train-only SMOTE / scale_pos_weight"]
    EDA -->|"100K kategori vs Sayısal PCA"| ENC["Feature Hashing | Z-Score + PCA (t-SNE görsel!)"]
    DS -->|"SageMaker Yerleşik Algoritma"| ALG{"Problem Türü?"}
    ALG -->|"Tablo verisi / L1 özellik seçimi"| TAB["XGBoost (No Header, Col 0) | Linear Learner"]
    ALG -->|"Çoklu ilişkili zaman serisi"| DEP["DeepAR (P10/P50/P90, JSONL)"]
    ALG -->|"Etiketsiz anomali / Şüpheli IP"| ANO["Random Cut Forest (CPU) | IP Insights"]
    ALG -->|"Seyrek CTR / Piksel maskesi"| SPC["Factorization Machines | Semantic Segmentation"]
```
- **Karar Ağacı 2 — Değerlendirme Metrikleri, Derin Öğrenme Stabilitesi, MLOps & Güvenlik (`Domain 3–4`):**
```mermaid
flowchart TD
    OPS["Metrik / HPO / Dağıtım / Güvenlik"] -->|"Değerlendirme Metriği"| MET{"Sınıf & Hata Maliyeti?"}
    MET -->|"Aşırı dengesiz sınıf (0.2%)"| PRA["PR-AUC / F1 (ROC-AUC yanıltır!)"]
    MET -->|"FN kritik vs FP kritik"| THR["FN: Recall/Eşik Düşür | FP: Precision/Eşik Yükselt"]
    MET -->|"Büyük hataya ağır ceza vs Aykırı dayanıklı"| REG["RMSE vs MAE"]
    OPS -->|"Derin Öğrenme & HPO"| DL{"Sorun / Strateji?"}
    DL -->|"RNN Loss = NaN (Exploding)"| CLP["Gradient Clipping + Düşük LR"]
    DL -->|"Vanishing Gradient / Küçük veri CV"| VAN["ReLU/BatchNorm/ResNet | Transfer Learning"]
    DL -->|"Kötü HPO denemelerini erken kes"| HYP["Hyperband + Logarithmic LR"]
    OPS -->|"Dağıtım, Edge & Ağ Güvenliği"| SEC{"Kısıt?"}
    SEC -->|"Edge cihaz (Jetson/RPi) vs Bulut çipi"| HW["SageMaker Neo | Inferentia (ml.inf2) + Neuron"]
    SEC -->|"Canlı sıfır risk vs Concept Drift"| MON["Shadow Testing | Model Quality + Ground Truth"]
    SEC -->|"Sıfır giden ağ vs VPC içi RDS"| NET["EnableNetworkIsolation=True | VpcConfig + Endpoints"]
```
- **7 Hızlı Sınav Eleme Kuralı (`MLS-C01`):**
  1. `Apply SMOTE / StandardScaler / Median Imputer before train_test_split` içeren tüm şıkları **Data Leakage** nedeniyle anında ele (`Split FIRST -> Fit/SMOTE on Train ONLY`; zaman serisinde `shuffle` ele, kronolojik böl!).
  2. `0.5% positive fraud dataset` sorusunda `Accuracy` veya tek başına `ROC-AUC` şıklarını ele (`PR-AUC / F1 / Recall` seç); `Mean imputation on extreme-outlier income` şıkkını ele (`Median` seç!).
  3. `Standardize features to improve XGBoost / Random Forest accuracy` şıkkını ele (ağaç modelleri ölçekten bağımsızdır!); `Use t-SNE in real-time inference feature pipeline` şıkkını ele (`PCA` kullan!).
  4. `SageMaker XGBoost CSV parsing error` sorusunda header bırakan veya target'ı son sütunda tutan şıkları ele (`No header + Target in column 0`); `GPU training with Random Cut Forest` şıkkını ele (RCF yalnız CPU'dur!).
  5. `LSTM loss becomes NaN (Exploding Gradient)` sorusunda `Dropout` şıkkını ele (`Gradient Clipping` seç); `Pixel-level boundary mask` sorusunda `Object Detection SSD` şıkkını ele (`Semantic Segmentation` seç!).
  6. `Minimize HPO cost across 6+ hyperparameters` sorusunda `Grid Search` ve `Linear LR scale` şıklarını ele (`Hyperband + Logarithmic scaling` seç); `Elastic Inference` geçen her şıkkı emekli olduğu için ele (`AWS Inferentia ml.inf2` seç!).
  7. `Training container must connect to private RDS in VPC` sorusunda `EnableNetworkIsolation=True` şıkkını ele (`VpcConfig + VPC Endpoints` seç; `EnableNetworkIsolation=True` yalnız mutlak sıfır ağ çağrısı gereken 3. parti kodda kullanılır!).
- **Doğrulanan Kaynaklar:**
  - AWS Official MLS-C01 Exam Page, Exam Guide & March 31, 2026 Retirement Pathway Notices (`AIF-C01` / `MLA-C01` / `AIP-C01`): https://aws.amazon.com/certification/certified-machine-learning-specialty/
  - Amazon SageMaker Built-in Algorithms, Feature Store, Ground Truth, Debugger, HPO, Neo, Model Monitor, Clarify & Security Documentation (`docs.aws.amazon.com`)
  - Tutorials Dojo MLS-C01 Study Path & Cheat Sheets + Reddit `r/AWSCertifications` 2025/2026 aday analizleri.

### 5.12 AIP-C01 — AWS Certified Generative AI Developer – Professional
- **Üretilen Dosyalar:** `AWS_Certifications_Master_Bundle/12_AIP-C01_Generative_AI_Developer_Professional/AIP_C01_Master_AI_Tutor_Context.json` (v2.1, 1-space, %5.81 whitespace, 0 hata/0 uyarı) ve `AIP_C01_Progress.json` (v3.0, 60 saatlik adaptif plan).
- **2025/2026 Müfredat ve Sınav Bulguları (Triangulation):**
  - Resmi Exam Guide: 5 Domain (`Foundation Model Integration, Data Management, and Compliance %31`, `Implementation and Integration %26`, `AI Safety, Security, and Governance %20`, `Operational Efficiency and Optimization for GenAI Applications %12`, `Testing, Validation, and Troubleshooting %11`), 20 resmi Task Statement (`1.1`–`5.2`), 75 soru (65 scored + 10 unscored), 180 dakika, geçme puanı 750/1000.
  - Reddit `r/AWSCertifications`, `AWS Skill Builder` & `Tutorials Dojo` bulguları: Sınav uzun, yoğun senaryolu Professional sorularından oluşur; şıklar çoğu kez yalnız birkaç kritik anahtar kelimeyle ayrılır. Adaylar en çok **Prompt Caching (%90 input) vs. Semantic Caching (%100 FM bypass) vs. Batch Inference (%50 async)**, **Amazon S3 Vectors vs. OpenSearch Serverless (Hybrid Search) vs. Aurora pgvector vs. Neptune Analytics GraphRAG**, **Hierarchical Chunking & Reranking**, **Bedrock Data Automation (BDA) vs. Textract**, **Converse / ConverseStream vs. InvokeModel**, **Bedrock AgentCore (8h microVM, Gateway MCP, Memory, Identity, Observability) vs. Bedrock Agents (ROC)**, **Guardrails Contextual Grounding Check vs. Automated Reasoning Checks & `ApplyGuardrail` API**, **Pre-Retrieval Metadata Filtering (JWT `tenant_id`)**, **Model Invocation Logging vs. CloudTrail**, **Cross-Region Inference Profiles (AB `eu.*` vs Global)**, **TPM (`input + max_tokens`) Throttling**, ve **RAGAS (`Context Recall` vs `Faithfulness` + `LLM-as-a-Judge`)** konularında zorlanmaktadır.
- **Karar Ağacı 1 — GenAI Mimarisi, RAG Vektör/Parçalama, AgentCore/MCP ve API Seçimi (`Domain 1–2`):**
```mermaid
flowchart TD
    GAI["GenAI Geliştirme & Mimari İhtiyacı"] -->|"FM Uyarlama Stratejisi"| ADP{"Ana Gereksinim?"}
    ADP -->|"Güncel belge + kaynak atfı + GDPR silme"| RAG["RAG: Bedrock Knowledge Bases"]
    ADP -->|"Üslup / katı format (etiketli veri)"| SFT["Fine-Tuning (PEFT/LoRA/QLoRA) veya DPO"]
    ADP -->|"Dev model kalitesini küçük modele kopyala"| DST["Bedrock Model Distillation"]
    GAI -->|"RAG Depolama & Getirme"| VEC{"Sorgu Deseni?"}
    VEC -->|"En ucuz S3 sunucusuz (%90 tasarruf)"| S3V["Amazon S3 Vectors"]
    VEC -->|"Kesin SKU + anlamsal (Hybrid) + Rerank"| OSS["OpenSearch Serverless + Reranker"]
    VEC -->|"SQL JOIN + ACID işlem bütünlüğü"| PGV["Aurora PostgreSQL (pgvector)"]
    VEC -->|"Çok zıplamalı varlık ilişkisi"| GRP["Neptune Analytics (GraphRAG)"]
    GAI -->|"Ajan & API Katmanı"| AGT{"Çalışma Zamanı & Protokol?"}
    AGT -->|"8 saate kadar microVM + Strands/LangGraph + MCP"| AGC["Bedrock AgentCore + MCP Gateway"]
    AGT -->|"Hızlı OpenAPI + Lambda + İnsan Onayı"| BDA["Bedrock Agents + Return of Control"]
    AGT -->|"Modelden bağımsız kod + Tool Use + Akış"| CNV["Converse / ConverseStream API"]
```
- **Karar Ağacı 2 — AI Emniyeti (Guardrails), Token FinOps, Gözlemlenebilirlik ve RAGAS Teşhisi (`Domain 3–5`):**
```mermaid
flowchart TD
    OPS["Güvenlik, FinOps & Troubleshooting"] -->|"Guardrails & Gizlilik"| SEC{"Koruma Hedefi?"}
    SEC -->|"RAG yanıtı kaynağa sadık mı?"| GRD["Contextual Grounding Check"]
    SEC -->|"Biçimsel politika/sigorta kuralı ispatı"| AUT["Automated Reasoning Checks"]
    SEC -->|"Çok kiracılı RAG veri izolasyonu"| ACL["Pre-Retrieval Metadata Filter (JWT)"]
    SEC -->|"Tam prompt/yanıt WORM denetimi"| LOG["Model Invocation Logging -> S3 Object Lock"]
    OPS -->|"Token FinOps & Hız"| FIN{"Desen Nedir?"}
    FIN -->|"Tekrarlayan uzun sistem prompt/doküman"| PRC["Prompt Caching (%90 input indirimi)"]
    FIN -->|"Eşdeğer sık sorulara FM çağırmadan yanıt"| SMC["Semantic Caching (ElastiCache/OpenSearch)"]
    FIN -->|"Gece S3 toplu işleri (asenkron)"| BTC["Batch Inference (%50 indirim)"]
    FIN -->|"AB sınırı içinde throttling önleme"| CRS["EU Cross-Region Inference (eu.*)"]
    OPS -->|"RAGAS Kalite & Hata Teşhisi"| EVL{"Metrik / Hata?"}
    EVL -->|"Düşük Context Recall/Precision"| RET["Retrieval Arızası: Chunking/Hybrid/Rerank"]
    EVL -->|"Yüksek Recall + Düşük Faithfulness"| GEN["Generation Halüsinasyonu: Prompt/Temp/Grounding"]
    EVL -->|"Düşük RPM'de ThrottlingException"| TPM["TPM Kotası: max_tokens kıs + Jitter + CRIS"]
```
- **7 Hızlı Sınav Eleme Kuralı (`AIP-C01`):**
  1. `Frequently changing docs + source citations + GDPR deletion` sorusunda Fine-Tuning ve Continual Pre-training şıklarını anında ele (**RAG / Bedrock Knowledge Bases** seç); `Frontier model too slow/expensive, small model inaccurate` sorusunda **Model Distillation** seç!
  2. `Users ask different questions about the same 30K-token document` sorusunda Semantic Caching'i ele (**Bedrock Prompt Caching** seç); `65% of FAQ queries are semantically identical` sorusunda Prompt Caching'i ele (**Semantic Caching** seç); `Overnight millions of S3 items` sorusunda On-Demand döngü şıklarını ele (**Batch Inference %50** seç)!
  3. `Exact SKU/part numbers missed in RAG` sorusunda saf vektör şıklarını ele (**Hybrid Search BM25 + Vector** seç); `Right chunk stuck at rank #14` sorusunda **Reranking (`Amazon/Cohere Rerank`)** seç; `Sentence matches but surrounding clauses missing` sorusunda **Hierarchical Chunking** seç!
  4. `45-minute Strands/LangGraph agent with MCP tools` sorusunda tek `AWS Lambda (15 dk)` ve `API Gateway REST (29 sn)` şıklarını anında ele (**Bedrock AgentCore Runtime + MCP Gateway** seç); `Switch between Claude and Nova without rewriting parsers` sorusunda `InvokeModel` şıklarını ele (**`Converse` / `ConverseStream`** seç)!
  5. `Mathematically verify LLM outputs against formal policy rules` sorusunda `ROUGE`, `Temperature=0` ve yalnız `Contextual Grounding` şıklarını ele (**Guardrails Automated Reasoning Checks** seç); `Apply Bedrock Guardrails to SageMaker endpoint` sorusunda **`ApplyGuardrail` API** seç!
  6. `Prevent Tenant A from reading Tenant B docs via prompt injection` sorusunda `system prompt` veya `post-retrieval` filtre şıklarını anında ele (**Pre-Retrieval Mandatory Metadata Filtering** seç); `Audit exact prompt/completion text` sorusunda `CloudTrail` şıklarını ele (**Bedrock Model Invocation Logging** seç)!
  7. `High Context Recall (0.94) + Low Faithfulness (0.52)` sorusunda Chunking/Embedding şıklarını ele (**Generation düzeltmesi: Prompt/Temp/Contextual Grounding** seç); `EU data residency + burst throttling` sorusunda **Global CRIS** şıkkını ele (**`eu.*` Geographic CRIS** seç)!
- **Doğrulanan Kaynaklar:**
  - AWS Official AIP-C01 Exam Page & Exam Guide: https://aws.amazon.com/certification/certified-generative-ai-developer-professional/
  - Amazon Bedrock (`Converse`, `Knowledge Bases`, `S3 Vectors`, `BDA`, `Prompt Caching`, `Intelligent Prompt Routing`, `Model Distillation`, `Guardrails Automated Reasoning & Contextual Grounding`, `AgentCore`, `Model Evaluation`), MCP, Strands Agents & Amazon Nova Documentation (`docs.aws.amazon.com`)
  - AWS Skill Builder Official AIP-C01 Practice Sets, Tutorials Dojo AIP-C01 Study Guide & Reddit `r/AWSCertifications` 2025/2026 aday raporları.
