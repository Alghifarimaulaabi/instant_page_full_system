# Database Design

> Postgres via Prisma. `puckData` disimpan sebagai JSONB. Niche/layout/tema/ContentPack ada di kode, bukan tabel.

## ERD

```mermaid
erDiagram
    USER ||--o{ SITE : owns
    USER ||--o{ SUBSCRIPTION : has
    SITE ||--o{ LEAD : receives
    SITE ||--o| CUSTOM_DOMAIN : maps
    SUBSCRIPTION ||--o{ INVOICE : bills
    USER {
        uuid id PK
        varchar email
        varchar name
        varchar passwordHash
        timestamp createdAt
    }
    SITE {
        uuid id PK
        uuid userId FK
        varchar slug
        varchar title
        varchar status
        varchar businessTypeId
        varchar layoutId
        varchar themeId
        jsonb themeOverrides
        jsonb draftData
        jsonb publishedData
        timestamp publishedAt
        timestamp updatedAt
    }
    LEAD {
        uuid id PK
        uuid siteId FK
        varchar name
        varchar phone
        text message
        jsonb payload
        varchar status
        timestamp createdAt
    }
    SUBSCRIPTION {
        uuid id PK
        uuid userId FK
        varchar plan
        varchar status
        timestamp currentPeriodEnd
    }
    INVOICE {
        uuid id PK
        uuid subscriptionId FK
        varchar midtransOrderId
        int amount
        varchar status
        timestamp paidAt
    }
    CUSTOM_DOMAIN {
        uuid id PK
        uuid siteId FK
        varchar domain
        varchar verifyToken
        varchar status
        timestamp verifiedAt
    }
```

## Tables

### User
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| email | varchar | unique, not null | |
| name | varchar | | |
| passwordHash | varchar | nullable | null jika hanya OAuth |
| emailVerified | timestamp | nullable | Auth.js |
| createdAt | timestamp | default now | |

> Tabel `Account`, `Session`, `VerificationToken` mengikuti skema adapter Prisma Auth.js.

### Site
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| userId | uuid | FK → User, not null | pemilik |
| slug | varchar | unique, not null | rute publik `instan.page/<slug>` |
| title | varchar | not null | |
| status | varchar | not null, default `draft` | `draft` \| `published` \| `archived` |
| businessTypeId | varchar | not null | id niche (dari kode) |
| layoutId | varchar | not null | id layout (dari kode) |
| themeId | varchar | not null | id tema (dari kode) |
| themeOverrides | jsonb | nullable | override warna/font pelanggan |
| draftData | jsonb | not null | puckData hasil edit (autosave) |
| publishedData | jsonb | nullable | snapshot saat publish |
| publishedAt | timestamp | nullable | |
| createdAt | timestamp | default now | |
| updatedAt | timestamp | | dijaga akurat saat update |

### Lead
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| siteId | uuid | FK → Site, not null | |
| name | varchar | | dari form |
| phone | varchar | | untuk `wa.me` |
| message | text | | |
| payload | jsonb | | field form lengkap |
| status | varchar | default `new` | `new` \| `contacted` \| `closed` |
| createdAt | timestamp | default now | |

### Subscription
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| userId | uuid | FK → User | |
| plan | varchar | not null | `starter` \| `growth` \| `pro` |
| status | varchar | not null | `active` \| `pending` \| `expired` |
| currentPeriodEnd | timestamp | | untuk gating |

### Invoice
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| subscriptionId | uuid | FK → Subscription | |
| midtransOrderId | varchar | unique | idempotensi webhook |
| amount | int | | rupiah |
| status | varchar | | `pending` \| `paid` \| `failed` |
| paidAt | timestamp | nullable | |

### CustomDomain *(sub-fase akhir v1)*
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| siteId | uuid | FK → Site, unique | satu domain per situs (v1) |
| domain | varchar | unique | mis. `klinikpetsehat.com` |
| verifyToken | varchar | | untuk verifikasi TXT/CNAME |
| status | varchar | | `pending` \| `verified` \| `active` |
| verifiedAt | timestamp | nullable | |

## Migration log

| Date | Change | Reason / feature | Phase |
|---|---|---|---|
| 2026-07-24 | Skema awal: User + Auth.js tables + Site | init auth & persistensi | 2 |
| 2026-07-24 | Tabel Lead | lead capture | 6 |
| 2026-07-24 | Tabel Subscription + Invoice | payment Midtrans | 7 |
| 2026-07-24 | Tabel CustomDomain | custom domain | 9 |
