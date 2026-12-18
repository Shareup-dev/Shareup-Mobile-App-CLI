# ShareUpTime — Backend Plan & DB Choices

Bu doküman backend mimari tercihlerini, veri tabanı önerilerini ve entegrasyon notlarını içerir.

1. Özet

- Backend framework: `NestJS` (öneri) — modüler yapı, TypeScript, test ve dokümantasyon desteği.
- API versiyonlama: `/api/v1/...` (mevcut kodla uyumlu)

2. Veritabanı/Servis Seçimleri

- PostgreSQL — birincil ilişkisel veri deposu. (kullanıcılar, post meta, likes, yorumlar, gruplar)
- MongoDB — opsiyonel; post içeriklerinin veya arşiv/analitik dokümanlarının tutulduğu yer.
- Neo4j — sosyal graf, öneri ve ilişki-sorguları için (arkadaşlık, takip grafı). Alternatif olarak graph extension ile PostgreSQL kullanılabilir.
- Redis — cache, pub/sub, rate-limiting, kısa süreli token storage.

3. Örnek veri model (kısa)

- users (postgres): id, email, name, password_hash, profile_picture, created_at
- posts (postgres): id, author_id, body, media_refs(json), created_at, privacy
- comments (postgres): id, post_id, author_id, body, created_at
- friendships (neo4j or postgres): relations to model follows/friends

4. Gerçek Zaman & WebSockets

- Socket.IO namespace ve event'lar. Handshake JWT doğrulaması.
- Notifications publish: backend -> redis pub/sub -> notification service -> socket journal

5. Dosya Depolama

- Media (images, videos): S3 (AWS) veya MinIO for on-prem. Backend yalnızca presigned URL üretir.

6. Monitoring & Observability

- Logging: Pino/Winston, request-id correlation
- Metrics: Prometheus exporter + Grafana dashboards
- Error tracking: Sentry

7. CI/CD & Deployment

- GitHub Actions: lint, tests, build docker image, push to registry
- Infrastructure: Terraform / Bicep for infra-as-code

8. Migration Steps (backend)

1) Scaffold NestJS project with modules: auth, posts, comments, users, notifications, media
2) Implement DB schema migrations (Knex/TypeORM/MikroORM)
3) Implement auth (JWT, refresh), integrate with `authAxios` client on frontend
4) Implement socket.io auth, events & rate-limiting
5) Add E2E tests and API contract (OpenAPI)

9. Security

- Store secrets in vault (Azure KeyVault / AWS Secrets Manager)
- Enforce TLS everywhere, use secure cookie or mobile secure storage for refresh tokens

İsterseniz hemen bu backend scaffold (NestJS basic modules + Dockerfile + example migrations) için dosyalar oluşturabilirim.
