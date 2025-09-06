# Backend - NestJS API Server

Bu proje, NestJS backend ve React frontend ile geliştirilmiş tam stack web uygulamasıdır. Kullanıcı ve post yönetimi için CRUD operasyonları sağlar.

## 📁 Proje Yapısı

```
Case/
├── backend/          # NestJS API Server
│   ├── src/
│   │   ├── users/    # Kullanıcı modülü
│   │   ├── posts/    # Post modülü
│   │   └── ...
│   └── package.json
└── frontend/         # React Frontend
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── types/
    └── package.json
```

## 🚀 Hızlı Başlangıç

### Backend'i Çalıştırma
```bash
cd backend
npm install
npm run start:dev
```
Backend http://localhost:3000 adresinde çalışacaktır.

---

Bu backend, NestJS framework'ü kullanılarak geliştirilmiş RESTful API sunucusudur. Kullanıcı ve post yönetimi için CRUD operasyonları sağlar.

## 🛠️ Teknolojiler

- **NestJS** - Node.js framework
- **TypeScript** - Tip güvenliği
- **Express** - HTTP server (NestJS içinde)
- **CORS** - Cross-origin istekler için etkinleştirilmiş

## 📦 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development mode'da çalıştır
npm run start:dev

# Production build
npm run build

# Production mode'da çalıştır
npm run start:prod
```

## 🚀 Çalıştırma

### Development Mode
```bash
npm run start:dev
```
Server http://localhost:3000 adresinde çalışacaktır.

### Production Mode
```bash
npm run build
npm run start:prod
```

## 📋 API Endpoints

### Kullanıcılar (Users)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/users` | Tüm kullanıcıları getir |
| GET | `/users/:id` | Belirli kullanıcıyı getir |
| POST | `/users` | Yeni kullanıcı oluştur |
| PUT | `/users/:id` | Kullanıcıyı güncelle |
| DELETE | `/users/:id` | Kullanıcıyı sil |

#### Kullanıcı Veri Yapısı
```typescript
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

interface Geo {
  lat: string;
  lng: string;
}

interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}
```

#### Örnek İstekler

**Tüm kullanıcıları getir:**
```bash
GET http://localhost:3000/users
```

**Yeni kullanıcı oluştur:**
```bash
POST http://localhost:3000/users
Content-Type: application/json

{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "address": {
    "street": "Kulas Light",
    "suite": "Apt. 556",
    "city": "Gwenborough",
    "zipcode": "92998-3874",
    "geo": {
      "lat": "-37.3159",
      "lng": "81.1496"
    }
  },
  "phone": "1-770-736-8031 x56442",
  "website": "hildegard.org",
  "company": {
    "name": "Romaguera-Crona",
    "catchPhrase": "Multi-layered client-server neural-net",
    "bs": "harness real-time e-markets"
  }
}
```

### Postlar (Posts)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/posts` | Tüm postları getir |
| GET | `/posts?userId=:id` | Belirli kullanıcının postlarını getir |
| GET | `/posts/:id` | Belirli postu getir |
| POST | `/posts` | Yeni post oluştur |
| PUT | `/posts/:id` | Postu güncelle |
| DELETE | `/posts/:id` | Postu sil |

#### Post Veri Yapısı
```typescript
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
```

#### Örnek İstekler

**Tüm postları getir:**
```bash
GET http://localhost:3000/posts
```

**Belirli kullanıcının postlarını getir:**
```bash
GET http://localhost:3000/posts?userId=1
```

**Yeni post oluştur:**
```bash
POST http://localhost:3000/posts
Content-Type: application/json

{
  "userId": 1,
  "title": "Yeni post başlığı",
  "body": "Post içeriği buraya yazılır"
}
```

## 🏗️ Proje Yapısı

```
src/
├── app.module.ts          # Ana modül
├── main.ts               # Uygulama giriş noktası
├── users/                # Kullanıcı modülü
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
└── posts/                # Post modülü
    ├── posts.controller.ts
    ├── posts.service.ts
    └── posts.module.ts
```

## 🔧 Geliştirme Komutları

```bash
# ESLint kontrolü
npm run lint

# Test çalıştır
npm run test

# Test coverage
npm run test:cov

# E2E testler
npm run test:e2e

# Format kod
npm run format
```

## 📊 Veri Yönetimi

- Veriler şu anda memory'de (hardcoded) tutulmaktadır
- Her yeniden başlatmada veriler sıfırlanır
- Production ortamında veritabanı entegrasyonu eklenebilir

## 🌐 CORS Yapılandırması

CORS tüm origin'ler için etkinleştirilmiştir. Production ortamında güvenlik için belirli origin'lerle sınırlandırılmalıdır.

## 🚀 Deployment

### Environment Variables
```bash
PORT=3000  # Server portu (varsayılan: 3000)
```

### Heroku Deployment
```bash
# Procfile oluştur
echo "web: npm run start:prod" > Procfile

# Heroku'ya deploy et
git push heroku main
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
```

## 🔍 Hata Ayıklama

### Log Seviyeleri
- Development mode'da detaylı loglar
- Production mode'da minimal loglar

### Common Issues
1. **Port 3000 kullanımda**: Farklı port kullanın
2. **CORS hatası**: Frontend URL'ini kontrol edin
3. **TypeScript hatası**: `npm run build` ile kontrol edin

## 📝 Notlar

- API RESTful standartlarına uygun geliştirilmiştir
- Tüm endpoint'ler JSON formatında veri döner
- Error handling implement edilmiştir
- TypeScript tip güvenliği sağlanmıştır
