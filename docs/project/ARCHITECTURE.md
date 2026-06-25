# RepoForge — Mimari

## Genel Bakış

RepoForge, GitHub/GitLab'un evrimsel varyantı olarak NestJS + Prisma + PostgreSQL backend ve Next.js App Router frontend ile inşa edilmiştir.

```
┌─────────────┐     NEXT_PUBLIC_API_URL     ┌──────────────────┐
│  Next.js    │ ──────────────────────────► │  NestJS API      │
│  Frontend   │         /api prefix          │  (port 5140)     │
│  (4140)     │ ◄────────────────────────── │                  │
└─────────────┘         JWT Bearer           └────────┬─────────┘
                                                      │
                                                      ▼
                                             ┌──────────────────┐
                                             │  PostgreSQL      │
                                             │  (Prisma ORM)    │
                                             └──────────────────┘
```

## Veritabanı İlişkileri

```
Organization (Kod Platform Şirketi) ──┬── Board (Kod Deposu) ── Column ── Issue (Commit) ──┬── Comment
                                      │                                                      ├── IssueLabel ── Label
                                      ├── TeamMember                                         ├── Dependency (Pipeline bağlantısı)
                                      ├── Sprint (PR Oturumu) ── SprintIssue                 └── Ceremony (CI Pipeline Review)
                                      ├── TriageRule (Auto-Merge Kuralları)
                                      └── AuditLog
```

## Backend Modülleri

| Modül | Sorumluluk |
|-------|------------|
| `auth` | JWT login/register, @HttpCode(200) login |
| `triage` | **Mutasyon 1:** Merge çakışma inbox, repo kümeleme, auto-merge kuralları |
| `cycle-analytics` | **Mutasyon 2:** Bağımlılık blast radius ısı haritası, change impact score forecast |
| `dependencies` | **Mutasyon 3:** CI failure cascade radar, pipeline etki simulator |
| `boards` | Kod deposu yönetimi |
| `issues` | Commit kartları |
| `sprints` | PR oturumu planlama |
| `organizations` | Org CRUD, plan tier limits |
| `settings` | Org ayarları, AI merge kredileri |
| `dashboard` | Repo ops KPI istatistikleri |

## API Endpoints (Mutasyonlar)

| Endpoint | Açıklama |
|----------|----------|
| `GET /api/triage/inbox` | Merge çakışma kuyruğu |
| `GET /api/cycle-analytics/heatmap` | Bağımlılık blast radius severity heatmap |
| `GET /api/dependencies/radar` | CI failure cascade grafiği |
| `GET /api/dependencies/blast-radius/:id` | Pipeline failure cascade etkisi |
| `GET /api/health` | Sağlık kontrolü |

## Frontend Layout

| Route | Açıklama |
|-------|----------|
| `/` | Landing page |
| `/login`, `/register` | Kimlik doğrulama |
| `/dashboard` | KPI özeti |
| `/dashboard/triage` | Merge çakışma inbox (Mutasyon 1) |
| `/dashboard/cycle-heatmap` | Bağımlılık blast radius ısı haritası (Mutasyon 2) |
| `/dashboard/dependencies` | CI failure cascade radarı (Mutasyon 3) |
| `/dashboard/boards` | Kod depoları |
| `/dashboard/issues` | Commit geçmişi |
| `/dashboard/settings` | Plan tier, krediler, billing |

## Tasarım Sistemi

Stitch API project `1014296600371485175` — **Graphite Violet & Neon Lime**:
- Background: `#16161A`
- Surface: `#2A2A35`
- Primary: `#A3E635`
- Secondary: `#8B5CF6`
- DM Sans + IBM Plex Mono

## Port Yapılandırması

| Ortam | Backend | Frontend |
|-------|---------|----------|
| Yerel | 5140 | 4140 |
| Production | 8080 (Railway) | Vercel |

## CORS

`backend/src/main.ts` bootstrap() içinde wildcard `origin: '*'` ile global CORS etkin.
