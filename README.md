# Full Stack Web Application - Case Study

Bu proje, React frontend ve NestJS backend ile geliştirilmiş tam yığın (full stack) bir web uygulamasıdır. Kullanıcı ve post yönetimi için CRUD operasyonları içerir.

## 📁 Proje Yapısı

```
Case/
├── backend/                    # NestJS API Server
│   ├── src/
│   │   ├── users/             # Kullanıcı modülü
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── users.module.ts
│   │   ├── posts/             # Post modülü
│   │   │   ├── posts.controller.ts
│   │   │   ├── posts.service.ts
│   │   │   └── posts.module.ts
│   │   ├── app.module.ts      # Ana modül
│   │   └── main.ts           # Uygulama giriş noktası
│   ├── package.json
│   └── README.md             # Backend dokümantasyonu
├── frontend/                  # React Frontend
│   ├── src/
│   │   ├── components/        # React bileşenleri
│   │   │   ├── Header/
│   │   │   ├── Breadcrumb/
│   │   │   ├── Users/
│   │   │   └── Posts/
│   │   ├── pages/            # Sayfa bileşenleri
│   │   │   ├── Homepage.tsx
│   │   │   ├── UserList.tsx
│   │   │   └── PostList.tsx
│   │   ├── services/         # API servisleri
│   │   │   └── api.ts
│   │   ├── types/            # TypeScript tipleri
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── README.md             # Frontend dokümantasyonu
└── README.md                 # Bu dosya (Ana dokümantasyon)
```

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Node.js (v18 veya üzeri)
- npm veya yarn

### Kurulum ve Çalıştırma

1. **Projeyi klonlayın:**
   ```bash
   git clone <repository-url>
   cd Case
   ```

2. **Backend'i başlatın:**
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```
   Backend http://localhost:3000 adresinde çalışacaktır.

3. **Frontend'i başlatın (yeni terminal):**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend http://localhost:5173 adresinde çalışacaktır.

4. **Uygulamayı kullanın:**
   - Tarayıcınızda http://localhost:5173 adresine gidin
   - Ana sayfadan "Kullanıcılar" veya "Postlar" bölümlerine geçin

## 🛠️ Teknolojiler

### Frontend
- **React 18** - UI kütüphanesi
- **TypeScript** - Tip güvenliği
- **Vite** - Hızlı geliştirme ortamı
- **React Router** - Sayfa yönlendirme
- **Tailwind CSS** - CSS framework
- **React Icons** - Icon library
- **Fetch API** - HTTP istekleri

### Backend
- **NestJS** - Node.js framework
- **TypeScript** - Tip güvenliği
- **Express** - HTTP server (NestJS içinde)
- **CORS** - Cross-origin istekler

## 📋 Özellikler

### Kullanıcı Yönetimi
- ✅ Kullanıcı listesi görüntüleme
- ✅ Yeni kullanıcı oluşturma
- ✅ Kullanıcı düzenleme
- ✅ Kullanıcı silme
- ✅ Kullanıcı bilgileri: id, name, username, email, address, phone, website, company

### Post Yönetimi
- ✅ Post listesi görüntüleme
- ✅ Yeni post oluşturma
- ✅ Post düzenleme
- ✅ Post silme
- ✅ Kullanıcıya göre filtreleme
- ✅ Post bilgileri: userId, id, title, body
- ✅ Kullanıcı-post ilişkisi

### UI/UX Özellikleri
- ✅ Modern ve responsive tasarım (Tailwind CSS)
- ✅ Kullanıcı dostu arayüz
- ✅ Loading ve error durumları
- ✅ Form validasyonu
- ✅ Onay dialogları
- ✅ Responsive grid layout
- ✅ Dark theme tasarım
- ✅ Icon kullanımı (React Icons)

## 🔧 API Endpoints

### Kullanıcılar
- `GET /users` - Tüm kullanıcıları getir
- `GET /users/:id` - Belirli kullanıcıyı getir
- `POST /users` - Yeni kullanıcı oluştur
- `PUT /users/:id` - Kullanıcıyı güncelle
- `DELETE /users/:id` - Kullanıcıyı sil

### Postlar
- `GET /posts` - Tüm postları getir
- `GET /posts?userId=:id` - Belirli kullanıcının postlarını getir
- `GET /posts/:id` - Belirli postu getir
- `POST /posts` - Yeni post oluştur
- `PUT /posts/:id` - Postu güncelle
- `DELETE /posts/:id` - Postu sil

## 📱 Kullanım

1. **Ana Sayfa**: Uygulamanın giriş noktası, kullanıcı ve post bölümlerine yönlendirme
2. **Kullanıcılar**: Kullanıcı CRUD operasyonları
3. **Postlar**: Post CRUD operasyonları ve kullanıcıya göre filtreleme

## 🎯 Case Gereksinimleri Karşılanması

### PHASE 1: React + Vite Frontend ✅
- ✅ React + TypeScript + Vite projesi
- ✅ Homepage componenti
- ✅ User List ve Post List componentleri
- ✅ CRUD operasyonları
- ✅ Kullanıcı-post ilişkisi (userId)
- ✅ Modern UI/UX tasarımı
- ✅ ESLint uyumluluğu

### PHASE 2: Backend Integration ✅
- ✅ NestJS backend server
- ✅ CRUD API endpoints
- ✅ Hardcoded initial data
- ✅ Frontend-backend entegrasyonu
- ✅ Fetch API kullanımı
- ✅ Ayrı portlarda çalışma
- ✅ ESLint uyumluluğu

## 📚 Geliştirme

### Backend Geliştirme
```bash
cd backend
npm run start:dev    # Development mode
npm run build        # Production build
npm run start:prod   # Production mode
npm run lint         # ESLint kontrolü
npm run test         # Test çalıştır
```

### Frontend Geliştirme
```bash
cd frontend
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Production preview
npm run lint         # ESLint kontrolü
```
## 🔍 Veri Yapıları

### Kullanıcı (User)
```typescript
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}
```

### Post
```typescript
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
```

## 🐛 Hata Ayıklama

### Yaygın Sorunlar
1. **Port 3000 kullanımda**: Backend için farklı port kullanın
2. **CORS hatası**: Backend'de CORS ayarlarını kontrol edin
3. **TypeScript hatası**: `npm run build` ile kontrol edin
4. **API bağlantı hatası**: Backend'in çalıştığından emin olun