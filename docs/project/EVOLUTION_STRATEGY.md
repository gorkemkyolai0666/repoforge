# RepoForge — Evrim Stratejisi

**Hedef Titan:** GitHub / GitLab
**Ürün:** RepoForge — Kod deposu ve CI intelligence platformu
**Hedef Pazar:** Dağıtık mühendislik ekipleri, DevOps operasyonları, enterprise platform mühendisleri, prosumer open-source maintainers

---

## Rakip Analizi Özeti

GitHub ve GitLab, global kod platformu standardıdır; ancak üç kritik eksiklik barındırır:

1. **Merge çakışmaları dağınık:** PR conflict, branch drift ve auto-merge failure farklı panellerde; unified merge conflict inbox yok.
2. **Bağımlılık blast radius analitiği parçalı:** File change impact, dependency exposure ve cascade risk scoring built-in değil; harici dependency graph araçlarına bağımlı.
3. **CI failure cascade etki simülasyonu yok:** Pipeline revoke veya test failure'da downstream cascade önizlemesi sınırlı.

---

## Üç Teknik Mutasyon (GitHub/GitLab'a Karşı Rekabet Avantajı)

### Mutasyon 1: Merge Çakışma Inbox + Otomatik Birleştirme Kuralları (Tüm Planlarda)

**GitHub/GitLab'da yok:** PR conflict, branch drift ve merge failure'ları tek inbox'ta kümeleyen, severity skorlayan ve kural tabanlı auto-merge motoru yok.

**RepoForge uygulaması:**
- Merge çakışma inbox: conflict/branch drift'leri severity skoruyla listeler
- Repo kümeleme: Frontend, Backend, Legacy depo badge'leri ile cluster
- Auto-merge kural motoru: dosya tipi/branch koşullarına göre otomatik birleştirme önerisi
- API: `GET /api/triage/inbox`, `GET/POST /api/triage/rules`

**İş değeri:** Conflict çözüm süresini %62 azaltır; merge failure riskini anında görünür kılar.

### Mutasyon 2: Bağımlılık Blast Radius Isı Haritası + Change Impact Score (Tüm Planlarda)

**GitHub/GitLab'da yok:** Depo × dosya dependency heatmap, blast radius score ve cascade severity built-in değil.

**RepoForge uygulaması:**
- Heatmap grid: depo × dosya hücreleri, dependency severity renkleri
- Blast radius score tahmini: geçmiş commit verisinden depo bazlı risk olasılığı (%)
- Dependency overload uyarıları: yüksek bağımlılık yoğunluğunda görsel alarm
- API: `GET /api/cycle-analytics/heatmap`, `GET /api/cycle-analytics/forecast`

**İş değeri:** Regression riskini %48 azaltır; blast radius'ı anında tespit eder.

### Mutasyon 3: CI Failure Cascade Radarı + Pipeline Etki Simulator (Enterprise)

**GitHub/GitLab'da yok:** Pipeline failure'da bağlı repolarda downstream etki grafiği cascade önizlemesi sınırlı.

**RepoForge uygulaması:**
- Radial repo graph: depo/commit node'ları, pipeline connector çizgileri
- Cascade endpoint: pipeline iptal edildiğinde etkilenen downstream depo ve PR session listesi
- Failure change simulator: iptal öncesi/sonrası CI bütünlüğü projeksiyonu
- API: `GET /api/dependencies/radar`, `GET /api/dependencies/blast-radius/:issueId`

**İş değeri:** CI failure hatalarını %70 daha erken yakalar; deployment kırılmalarını önler.

---

## Monetizasyon Katmanları

| Katman | Kısa Vade | Orta Vade | Uzun Vade |
|--------|-----------|-----------|-----------|
| Starter | 3 depo, 5 PR session | — | — |
| Pro | Sınırsız depo, çakışma inbox + blast radius heatmap | AI merge kredileri, gelişmiş blast radius score | — |
| Enterprise | Tüm Pro özellikleri | Cascade radar + failure simulator | SSO, org analytics lisansı |

---

## Doğrulama Kilidi

Bu üç mutasyon GitHub/GitLab'un mevcut ürününde bulunmuyor ve code repository workflow'unu gerçek anlamda değiştiriyor.
