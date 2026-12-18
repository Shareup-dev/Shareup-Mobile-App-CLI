# ShareUpTime — Yeni Proje Mimarisi (Özet)

Bu doküman, yeni React Native frontend ile eşleşecek, temiz, modüler ve çatışmasız bir ShareUpTime mimarisi için rehberdir.

1. Yüksek Seviye Bileşenler

- Frontend (React Native CLI 0.83+)
  - `app/` — ekranlar (`screens/`), bileşenler (`components/`), redux (`redux/`), servisler (`services/`), context'ler (`contexts/`), config (`config/`), assets (`assets/`).
  - Tek bir `authAxios` client tüm API çağrıları için kullanılır.
  - `websocketClient` — Socket.IO istemcisi, handshake JWT ile.

- Backend (Node.js)
  - API sunucusu: `NestJS` veya `Express` (tercih: `NestJS` — modülerlik, tip güvenliği)
  - Gerçek zaman: `socket.io` veya `ws` (aynı protokol ile frontend uyumlu)

2. Veri Katmanı (Önerilen)

- Birincil ilişkisel veri: PostgreSQL (kullanıcılar, postlar, yorumlar, gruplar, transaction benzeri veriler)
- Doküman/medya meta verisi: MongoDB (opsiyonel — esnek JSON dokümanları için)
- Graf verileri / sosyal graf: Neo4j (arkadaşlık grafik ilişkileri, öneri algoritmaları)
- Cache / pub-sub: Redis (oturum, rate-limit, hızlı sayaçlar, pub/sub kanal)

3. Kimlik Doğrulama ve Güvenlik

- JWT for access tokens, refresh-tokens ayrı saklanır (HTTP-only secure cookie önerilir mobilde secure storage kullanın)
- Backend: rate-limiting, input validation (class-validator / Joi), helmet, CORS, içerik güvenliği politikası.
- Dosya yüklemeleri: direkt S3/MinIO kullanımı; backend sadece presigned URL üretir.

4. API Sözleşmesi (kısa örnek)

- Auth
  - POST /api/v1/auth/login => { token, refreshToken }
  - POST /api/v1/auth/refresh => { token }
- Post
  - GET /api/v1/posts?page=&limit=
  - GET /api/v1/posts/:id
  - POST /api/v1/posts
  - PUT /api/v1/posts/:id
  - DELETE /api/v1/posts/:id
- Realtime
  - Socket namespace `/` handshake { token }
  - Events: `new_message`, `typing`, `notification`

5. Deployment önerileri

- Dockerize (multi-stage build): frontend web (if web) ve backend ayrı container'lar
- Orkestrasyon: Kubernetes (AKS/EKS/GKE) veya Docker Compose küçük kurulumlar için
- CI/CD: GitHub Actions — lint/test/build/publish image

6. Migration Plan (yüksek seviye)

1) Kod temizliği: duplicate asset'ler, case-insensitive dosya adları (yapıldı).
2) Yeni RN projesi scaffold (new_frontend/bootstrap.sh) — local makinede çalıştırın.
3) `migrate_components.js` ile komponentleri taşı ve importları düzelt.
4) Backend: yeni Node.js servis scaffold (NestJS) yarat, API contract'ları uygulayın.
5) E2E testler, unit testler, CI pipeline.

7. Operasyonel Notlar

- Sürümleme: semantic-release veya manuel semver.
- Logging: backend için structured logging (Winston / Pino), frontend için Sentry entegrasyonu.
- Monitoring: Prometheus + Grafana veya bulut sağlayıcı APM.

Bu belge başlangıç için yeterli olmalı; isterseniz aynı formatta detaylı ERD, API Spec (OpenAPI/Swagger) ve deployment manifest (k8s) oluşturabilirim.
