# خطة المعالجة الأمنية — SECURITY_REMEDIATION_PLAN.md

## المرحلة 1 — تأمين الواجهة الأمامية والنشر (مكتملة)
1. إزالة تخزين كلمات المرور والجلسات من `localStorage` وتطبيق Fail Closed في `authService.js`, `orderService.js`, `inquiryService`.
2. توحيد سياسة كلمة المرور (8+ أحرف) وإضافة `autocomplete` وحدود `maxlength`/`minlength`.
3. توحيد رسائل خطأ المصادقة لمنع Account Enumeration.
4. إضافة ترويسات الأمان HTTP Headers في `qady-vue/.htaccess` و`qady-vue/public/.htaccess`.
5. إضافة اختبارات انحدار أمنية (`tests/security.test.mjs`) والتحقق من `npm run build` و`npm audit`.

## المرحلة 2 — بناء وتأمين الـ Backend APIs (تنتظر الموافقة)
1. إنشاء مشروع Laravel API مع Sanctum (HttpOnly, Secure, SameSite=Lax Cookies) وCSRF Protection.
2. تطبيق `RateLimiter` على `/login`, `/register`, `/inquiries`, `/orders`.
3. نقل حساب الأسعار والشحن والكوبونات بالكامل إلى الخادم داخل `DB::transaction`.
4. أرشفة أو إزالة ملفات النماذج الأولية القديمة من الجذر قبل الإطلاق الفعلي وتفعيل HSTS مع شهادة HTTPS.
