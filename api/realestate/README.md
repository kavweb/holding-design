# Real Estate API (`/api/realestate`)

Backend PHP for database `giigir_realestate_db` with output contract matching frontend `PropertyListing`.

## Setup

1. Tables from the initial schema must already exist.
2. Run migration for featured flag:

```sql
-- phpMyAdmin on giigir_realestate_db
-- see migrations/001_add_is_featured.sql
```

3. Config:

```bash
cp config.example.php config.php
# set DB credentials and admin password_hash
```

Generate hash:

```bash
php -r "echo password_hash('YOUR_STRONG_PASSWORD', PASSWORD_DEFAULT), PHP_EOL;"
```

4. Deploy folder to e.g. `public_html/api/realestate/`

5. Frontend env:

```env
VITE_API_BASE_URL=https://YOUR-DOMAIN/api/realestate
```

## Public endpoints (no auth)

| Method | Path | Notes |
|--------|------|--------|
| GET | `/listings` | published only + filters/pagination |
| GET | `/listings/{id}` | published only |
| GET | `/health` | DB connectivity |

Query params: `q`, `type`, `listingType`, `district`, `neighborhood`, `minPrice`, `maxPrice`, `minArea`, `maxArea`, `bedrooms`, `featured=1`, `sort`, `page`, `perPage`.

Client `status` is **ignored** on public routes.

List response shape:

```json
{ "data": [ /* PropertyListing[] */ ], "meta": { "page": 1, "perPage": 12, "total": 40, "totalPages": 4 } }
```

## Admin endpoints (session)

| Method | Path |
|--------|------|
| POST | `/admin/login` |
| POST | `/admin/logout` |
| GET | `/admin/me` |
| GET | `/admin/listings` |
| GET | `/admin/listings/{id}` |
| PATCH | `/admin/listings/{id}` |

PATCH body may include `status`, `isFeatured`, `featuredSort`, `title`, `mobile`.
