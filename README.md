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

### các lệnh gen code angular
```
// tạo component report trong thư mục feature theo thứ tự lần lượt:
ng g m features/report                                   // tạo file .module.ts
ng g c features/report/report-list --skip-tests          // tạo component report-list
ng g c features/report/report-create-edit --skip-tests   // tạo componnent report-create-edit
ng g s features/report/report --skip-tests               // tạo file service
ng g i features/report/report                            // tạo file model cho component

// cấu trúc thư mục sau khi tạo
report/
├─ report-list/
│   └─ report-list.component.ts
├─ report-create-edit/
│   └─ report-create-edit.component.ts
│─ report.service.ts
│─ report.ts
└─ report.module.ts

// các tham số
--skip-tests : không tạo file .spec.ts
--standalone=false : tạo component basic không stan alone (angular version < 13)
```

### cách cài thành phần cho tailwindcss
```
npm install -D @tailwindcss/forms @tailwindcss/container-queries
-D : chỉ cần cài trên dev, lưu tại devDependencies trong file package.json
```

### prompt cho stitch
```
Bộ Quy Tắc Thiết Kế Dự Án chung:

Framework & Cấu trúc:
- Sử dụng Angular (phiên bản mới nhất, ưu tiên Standalone Component).
- Tách biệt rõ ràng phần HTML và Logic trong file .ts.

Styling (Tailwind CSS):
- Sử dụng 100% Tailwind CSS utility classes để styling, không viết CSS thuần.
- Sử dụng đơn vị spacing hệ thống của Tailwind (ví dụ: p-4, m-2, gap-4).

Hệ thống Thiết kế (Design System):
- Phong cách: Hiện đại, sạch sẽ, tối giản (Minimalism).
- Bo góc (Border Radius): Luôn sử dụng rounded-xl hoặc rounded-2xl cho các card.
- Đổ bóng (Shadow): Sử dụng shadow-sm hoặc shadow-md cho các thành phần nổi.
- Màu sắc chủ đạo: Blue-600 cho Primary Action, Gray-900 cho tiêu đề, Gray-500 cho văn bản phụ.
- Font chữ: Font không chân (Sans-serif), phân cấp rõ ràng (Bold cho tiêu đề, Medium cho label).

Tính năng bổ sung:
- Mọi component phải có tính Responsive (tự động thích ứng trên Mobile).
- Thêm các hiệu ứng hover:, transition-all, và duration-300 cho các nút bấm để tăng trải nghiệm người dùng.
```
