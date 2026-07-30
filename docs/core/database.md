# Database Design

> Postgres via Prisma. `puckData` disimpan sebagai JSONB. Niche/layout/tema/ContentPack ada di kode, bukan tabel.

## ERD

```mermaid
erDiagram
    USER ||--o{ SITE : owns
    USER ||--o{ SUBSCRIPTION : has
    USER ||--o{ ACTIVITY_LOG : logs
    SITE ||--o{ LEAD : receives
    SITE ||--o{ MEDIA : stores
    SITE ||--o| CUSTOM_DOMAIN : maps
    SUBSCRIPTION ||--o{ INVOICE : bills
    USER {
        uuid id PK
        varchar email
        varchar name
        varchar passwordHash
        varchar role
        timestamp deletionRequestedAt
        timestamp createdAt
    }
    SITE {
        uuid id PK
        uuid userId FK
        varchar slug
        varchar title
        varchar status
        text suspendedReason
        timestamp suspendedAt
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
    MEDIA {
        uuid id PK
        uuid siteId FK
        varchar filename
        varchar originalName
        varchar url
        varchar mimeType
        int size
        timestamp uploadedAt
    }
    ACTIVITY_LOG {
        uuid id PK
        uuid userId FK
        varchar activity
        jsonb details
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
| role | varchar | not null, default `user` | `user` \| `admin` \| `superadmin` |
| emailVerified | timestamp | nullable | Auth.js |
| deletionRequestedAt | timestamp | nullable | UU PDP account deletion request |
| createdAt | timestamp | default now | |

> Tabel `Account`, `Session`, `VerificationToken` mengikuti skema adapter Prisma Auth.js.

### Site
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| userId | uuid | FK → User, not null | pemilik |
| slug | varchar | unique, not null | rute publik `instan.page/<slug>` (bisa diedit sebelum publish) |
| title | varchar | not null | |
| status | varchar | not null, default `draft` | `draft` \| `published` \| `archived` \| `offline_downgraded` \| `suspended` |
| suspendedReason | text | nullable | Catatan alasan takedown oleh Superadmin |
| suspendedAt | timestamp | nullable | Waktu penangguhan situs |
| businessTypeId | varchar | not null | id niche (dari kode) |
| layoutId | varchar | not null | id layout (dari kode) |
| themeId | varchar | not null | id tema (dari kode) |
| themeOverrides | jsonb | nullable | override warna/font pelanggan |
| draftData | jsonb | not null | puckData hasil edit (autosave) |
| publishedData | jsonb | nullable | snapshot saat publish |
| publishedAt | timestamp | nullable | |
| createdAt | timestamp | default now | |
| updatedAt | timestamp | | dijaga akurat saat update |

### Media
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| siteId | uuid | FK → Site, not null | relasi situs pemilik media |
| filename | varchar | not null | nama file pada MinIO |
| originalName | varchar | not null | nama asli file saat upload |
| url | varchar | not null | URL publik lokasi file di MinIO |
| mimeType | varchar | not null | jenis MIME file (image/png, dll) |
| size | int | not null | ukuran file dalam bytes |
| uploadedAt | timestamp | default now | waktu upload |

### ActivityLog
| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | uuid | PK | |
| userId | uuid | FK → User, not null | pelaku aktivitas |
| activity | varchar | not null | deskripsi tindakan (mis. `LOGIN`, `PUBLISH_SITE`, `SUSPEND_SITE`, `EXPORT_DATA`) |
| details | jsonb | nullable | metadata konteks tambahan (siteId, ipAddress, reason) |
| createdAt | timestamp | default now | waktu aktivitas |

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
| 2026-07-28 | Tambah tabel `Media` & `ActivityLog` (usulan daffa.md) | metadata upload MinIO & audit trail aktivitas | 2 & 3 |
| 2026-07-28 | Status `offline_downgraded` & `suspended`, kolom `suspendedReason`, `suspendedAt` pada `Site` | FR-12 downgrade site selection & FR-15 admin moderation | 4 & 7 |
| 2026-07-28 | Kolom `role` & `deletionRequestedAt` pada `User` | Role Superadmin & FR-16 UU PDP compliance | 2 & 5 |
