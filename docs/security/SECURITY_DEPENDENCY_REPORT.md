# تقرير أمان الاعتماديات — SECURITY_DEPENDENCY_REPORT.md

## 1. البيئة والأدوات
- **Node.js**: `v24.14.0`
- **npm**: `11.9.0`
- **الأمر المنفذ**: `npm audit` داخل `c:\xampp\htdocs\qadyFN\qady-vue`

## 2. حزم الإنتاج (Production Dependencies)
- `vue`: `^3.5.13`
- `vue-router`: `^4.5.0`
- `pinia`: `^2.3.1`
- `@phosphor-icons/vue`: `^2.2.1`

## 3. حزم التطوير (Dev Dependencies)
- `vite`: `^6.1.0` (installed `6.4.6`)
- `@vitejs/plugin-vue`: `^5.2.1`
- `tailwindcss`: `^4.0.9`
- `@tailwindcss/postcss`: `^4.0.9`

## 4. نتائج الفحص (`npm audit`)
- **إجمالي الحزم المفحوصة**: `134` (`29 prod`, `106 dev`, `82 optional`).
- **الثغرات المكتشفة**: `0 critical`, `0 high`, `0 moderate`, `0 low`, `0 info` (**Total: 0 vulnerabilities**).
- **ملاحظة**: لم يتم تثبيت أي اعتماديات إضافية أو ترقية إصدارات رئيسية؛ تم الاعتماد على `node:test` المدمج في Node.js لتشغيل اختبارات الأمان.
