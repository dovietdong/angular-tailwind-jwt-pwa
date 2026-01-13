# AngularJwtAuth

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.17.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## setup
link hướng dẫn: https://claude.ai/share/dc4a3bac-eed8-41ae-b0a1-d90fcc76f654

### cấu trúc dự án
src/
├── app/
│   ├── core/                    # Singleton services, guards
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts
│   │   │   └── error.interceptor.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   └── storage.service.ts
│   │   └── core.module.ts
│   │
│   ├── shared/                  # Shared components, directives, pipes
│   │   ├── components/
│   │   ├── directives/
│   │   ├── pipes/
│   │   └── shared.module.ts
│   │
│   ├── features/                # Feature modules
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── auth.module.ts
│   │   ├── dashboard/
│   │   └── profile/
│   │
│   ├── app-routing.module.ts
│   └── app.module.ts

# Angular Classic - JWT Authentication với ReqRes API

## 📦 BƯỚC 1: TẠO PROJECT & CÀI ĐẶT

```bash
# Tạo Angular project (classic - không standalone)
ng new angular-jwt-auth --routing --style=css --standalone=false
cd angular-jwt-auth

# Cài đặt dependencies
npm install jwt-decode
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

## 🎨 BƯỚC 2: CẤU HÌNH TAILWIND CSS

### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
}
```

### src/styles.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Mobile-first base styles */
* {
  @apply antialiased;
}

body {
  @apply bg-gray-50 text-gray-900;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}
```

## 📁 BƯỚC 3: TẠO CẤU TRÚC THỦ CÔNG

```bash
# Core module
ng g module core
ng g service core/services/auth
ng g service core/services/storage
ng g guard core/guards/auth
ng g guard core/guards/role
ng g interceptor core/interceptors/auth
ng g interceptor core/interceptors/error

# Shared module
ng g module shared

# Feature modules
ng g module features/auth --routing
ng g component features/auth/login
ng g component features/auth/register

ng g module features/dashboard --routing
ng g component features/dashboard/dashboard
ng g component features/dashboard/admin-panel
ng g component features/dashboard/user-panel

# Shared components
ng g component shared/components/navbar
ng g component shared/components/loading
```

## 📱 MOBILE-FIRST BREAKPOINTS

```
Default: Mobile (< 640px)     - Single column, stacked layout
sm:     Tablet (≥ 640px)      - 2 columns where appropriate
md:     Desktop small (≥ 768px) - Full features
lg:     Desktop large (≥ 1024px) - Optimized spacing
```

## 🚀 NEXT STEPS

Tạo từng file code chi tiết theo thứ tự:

1. ✅ Models & Interfaces
2. ✅ Core Services (Auth, Storage)
3. ✅ Guards & Interceptors
4. ✅ Auth Module (Login/Register)
5. ✅ Dashboard Module (Admin/User Panels)
6. ✅ Routing Configuration
7. ✅ App Module Setup

### deploy vercel:
- npm run build
- vercel               // dùng cho test
- vercel --prod        // dùng cho prod , link truy cập: https://angular-jwt-auth-ruby.vercel.app

### deploy với ngrok
1. npm run build
2. vite preview --host
3. ngrok http 4200 --host-header=rewrite

### tài khoản đăng nhập
link backend (sử dụng ngrok): https://extracorporeal-untortiously-ellie.ngrok-free.dev/api/Auth/login
role admin: admin@example.com / Admin@123
role user: user@example.com / User@123


