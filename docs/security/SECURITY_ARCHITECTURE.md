# البنية الأمنية للنظام — SECURITY_ARCHITECTURE.md

## 1. نظرة عامة (Executive Overview)
يمثل هذا المستند البنية الأمنية لتطبيق **مكتبة دار القاضي للإصدارات القانونية** (`qady-vue`) بعد إتمام **Phase 1 Security Hardening**. يعتمد التطبيق على **Vue 3 (`3.5.13`) + Pinia (`2.3.1`) + Vue Router (`4.5.0`) + Vite (`6.4.6`)** كواجهة أمامية، مع طبقة خدمات معزولة (`src/services/`) جاهزة للربط مع Backend APIs (Phase 2).

## 2. حدود الثقة (Trust Boundaries)
- **المتصفح (Untrusted Client)**: جميع المدخلات (`search`, `AuthView`, `ProfileView`, `HomeView` inquiry, `CheckoutModal`) وحالة `localStorage` تُعد غير موثوقة أمنياً.
- **حالة المصادقة (`useAuthStore`)**: تُحفظ بيانات المستخدم في الذاكرة فقط (`ref(null)`) ولا تُقرأ من `localStorage`. عند غياب الـ Backend (`VITE_API_BASE_URL` غير معرّف)، تفشل عمليات المصادقة والطلبات والاستفسارات بأمان (**Fail Closed** عبر `SERVICE_UNAVAILABLE`).
- **طبقة الاتصال (`src/services/apiClient.js`)**: مهيأة للعمل مع `credentials: 'include'` (HttpOnly Cookies)، وإرفاق `X-XSRF-TOKEN` للطلبات المغيّرة للحالة، ومهلة زمنية وإلغاء الطلبات عبر `AbortController`.

## 3. الضوابط الأمنية المطبقة (Implemented Controls)
- **XSS Prevention**: منع `v-html`, `innerHTML`, `eval`, `new Function` في `qady-vue/src/`.
- **Prototype Pollution Defense**: `safeParseJson` في `src/utils/security.js` يحذف `__proto__`, `constructor`, `prototype`.
- **Open Redirect Defense**: `safeRedirectPath` في `src/utils/security.js` يرفض المسارات الخارجية و`javascript:` و`data:`.
- **HTTP Security Headers**: مفعّلة في `qady-vue/.htaccess` و`qady-vue/public/.htaccess` و`vite.config.js` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy` مع `frame-ancestors 'none'`).
- **Production Build**: `sourcemap: false` في `vite.config.js` وعزل `dist/` عن ملفات النماذج الأولية القديمة.
