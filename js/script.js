// ---- Data: projects (bilingual) ----
const projects = [
  {
    title: "Hawa",
    tags: ["PHP 8.3", "CodeIgniter 3", "Pusher", "Firebase FCM", "LLM Agent"],
    stack: ["WebSockets", "Firebase", "MySQL"],
    descEn: "Production multi-sided delivery marketplace with customer, store and rider apps and an admin dashboard on one PHP 8.3 / CodeIgniter 3 backend. A real-time dispatch engine over Pusher offers orders fairly to riders, with live GPS tracking and multi-order delivery. Includes an AI shopping assistant with tool calling (OpenAI, Anthropic, Gemini), geo-polygon delivery zones, store wallets and multi-gateway payments.",
    descAr: "منصة توصيل متعددة الأطراف شغالة production، فيها تطبيق للعميل وتطبيق للمتجر وتطبيق للمندوب ولوحة تحكم أدمن، وكلهم على باك إند واحد بـ PHP 8.3 وCodeIgniter 3. محرك توزيع لحظي عبر Pusher بيعرض الطلبات على المناديب بعدل، مع تتبّع GPS لحظي وتوصيل أكتر من طلب في نفس الرحلة. وفيها مساعد تسوّق بالذكاء الاصطناعي بـ tool calling (OpenAI وAnthropic وGemini)، ومناطق توصيل بـ geo-polygon، ومحافظ للمتاجر، ودفع بأكتر من بوابة.",
    link: "https://hawa.nahrdev.net/",
    images: [
      { src: "assets/projects/hawa/landing.jpg", captionEn: "Customer landing page (full page)", captionAr: "الصفحة الرئيسية للعملاء (كاملة)", path: "hawa.nahrdev.net" },
      { src: "assets/projects/hawa/dashboard.jpg", captionEn: "Admin dashboard & order pipeline", captionAr: "لوحة تحكم الأدمن ومسار الطلبات", path: "hawa.nahrdev.net/admin/home" },
      { src: "assets/projects/hawa/partners.jpg", captionEn: "Store (partner) management & settlement", captionAr: "إدارة المتاجر وتسوية مستحقاتها", path: "hawa.nahrdev.net/admin/partners" },
      { src: "assets/projects/hawa/product-create.jpg", captionEn: "Bilingual product form with add-ons", captionAr: "فورم منتج بلغتين مع الإضافات", path: "hawa.nahrdev.net/admin/product/create-product" },
      { src: "assets/projects/hawa/ai-assistant.jpg", captionEn: "Multi-provider AI assistant settings", captionAr: "إعدادات مساعد الذكاء الاصطناعي متعدد المزودين", path: "hawa.nahrdev.net/admin/ai-chat-settings" }
    ]
  },
  {
    title: "KeyGo",
    tags: ["Laravel 13", "Inertia + Vue 3", "Reverb", "MyFatoorah", "40 Modules"],
    stack: ["Laravel", "Vue.js", "WebSockets", "Firebase", "MySQL"],
    descEn: "Airbnb-style holiday-rental platform for Saudi Arabia (chalets, villas, farms, apartments) with a guest app, a host app, a public multilingual website and an Inertia/Vue 3 + TypeScript admin dashboard — all on one Laravel 13 backend of 40 modules (Controller → Service → Repository). Versioned REST API with per-app Sanctum abilities, real-time chat over Reverb, MyFatoorah payments with signed webhooks, refunds and auto-reconciliation, host wallets and payouts, ZATCA-style tax invoices with QR, hardened SMS OTP, FCM push, RBAC with audit log, and 150+ PHPUnit + Playwright tests.",
    descAr: "منصة حجز إقامات سياحية في السعودية بأسلوب Airbnb (شاليهات، فلل، استراحات، مزارع، شقق) فيها تطبيق للضيف وتطبيق للمضيف وموقع عام متعدد اللغات ولوحة تحكم أدمن بـ Inertia وVue 3 وTypeScript — وكلهم على باك إند Laravel 13 واحد فيه 40 موديول (Controller ← Service ← Repository). REST API بإصدارات وصلاحيات Sanctum منفصلة لكل تطبيق، شات لحظي عبر Reverb، مدفوعات MyFatoorah بـ webhooks موقّعة واسترداد ومطابقة تلقائية، محافظ وتحويلات للمضيفين، فواتير ضريبية بـ QR، OTP محمي ضد الإساءة، إشعارات FCM، صلاحيات RBAC مع سجل تدقيق، وأكتر من 150 اختبار PHPUnit وPlaywright.",
    link: null,
    statusEn: "Launching soon",
    statusAr: "قريبًا",
    images: [
      { src: "assets/projects/keygo/landing.jpg", captionEn: "Public website — homepage (full page)", captionAr: "الموقع العام — الصفحة الرئيسية (كاملة)", path: "key-go.com/ar" },
      { src: "assets/projects/keygo/dashboard.jpg", captionEn: "Admin dashboard — money & bookings analytics", captionAr: "لوحة تحكم الأدمن — تحليلات الحجوزات والإيرادات", path: "key-go.com/admin/home" },
      { src: "assets/projects/keygo/properties.jpg", captionEn: "Property moderation with licence status", captionAr: "مراجعة العقارات وحالة التراخيص", path: "key-go.com/admin/property" },
      { src: "assets/projects/keygo/fee-simulator.jpg", captionEn: "Price simulator — guest total, host payout, platform share", captionAr: "محاكي الأسعار — إجمالي الضيف ومستحقات المضيف وحصة المنصة", path: "key-go.com/admin/fee-setting/simulator" },
      { src: "assets/projects/keygo/properties-public.jpg", captionEn: "Property search on the website", captionAr: "البحث عن العقارات في الموقع", path: "key-go.com/ar/properties" },
      { src: "assets/projects/keygo/login.jpg", captionEn: "Admin sign-in", captionAr: "تسجيل دخول الأدمن", path: "key-go.com/admin/login" }
    ]
  },
  {
    title: "Qersh ERP",
    tags: ["NestJS", "TypeScript", "Prisma", "Multi-tenant SaaS", "LLM Agent"],
    stack: ["NestJS", "MySQL"],
    descEn: "Multi-tenant SaaS ERP for companies, built on NestJS + TypeScript + Prisma (57 models, 25 feature modules): sales, purchases, inventory with batches and weighted-average costing, double-entry accounting with chart of accounts, cost centers and bank reconciliation, HR, attendance and payroll, and financial reports with Excel export. Includes plans & licensing, a platform-owner panel, a public demo company, and \"Laura\" — a built-in AI assistant with tool calling over accounting, inventory and HR data (OpenAI, Anthropic, Gemini). Deployed serverless on Vercel.",
    descAr: "نظام ERP سحابي متعدد الشركات (Multi-tenant SaaS) مبني بـ NestJS وTypeScript وPrisma (57 موديل بيانات و25 موديول): مبيعات، مشتريات، مخزون بالدُفعات ومتوسط التكلفة المرجّح، محاسبة بالقيد المزدوج مع دليل حسابات ومراكز تكلفة وتسوية بنكية، موارد بشرية وحضور ورواتب، وتقارير مالية مع تصدير Excel. وفيه خطط وتراخيص، لوحة لصاحب المنصة، شركة ديمو عامة، و\"لورا\" — مساعد ذكاء اصطناعي جوه النظام بـ tool calling على بيانات المحاسبة والمخزون والـ HR (OpenAI وAnthropic وGemini). منشور serverless على Vercel.",
    link: "https://mizan-erp-seven.vercel.app/",
    images: [
      { src: "assets/projects/erp/home.jpg", captionEn: "Company dashboard", captionAr: "لوحة تحكم الشركة", path: "mizan-erp-seven.vercel.app/admin/home" },
      { src: "assets/projects/erp/sales.jpg", captionEn: "Sales invoices", captionAr: "فواتير المبيعات", path: "mizan-erp-seven.vercel.app/admin/sales" },
      { src: "assets/projects/erp/purchases.jpg", captionEn: "Purchases", captionAr: "المشتريات", path: "mizan-erp-seven.vercel.app/admin/purchases" },
      { src: "assets/projects/erp/stock.jpg", captionEn: "Inventory & stock movements", captionAr: "المخزون وحركة الأصناف", path: "mizan-erp-seven.vercel.app/admin/stock" },
      { src: "assets/projects/erp/journal.jpg", captionEn: "Double-entry journal", captionAr: "قيود اليومية (القيد المزدوج)", path: "mizan-erp-seven.vercel.app/admin/journal" },
      { src: "assets/projects/erp/bank.jpg", captionEn: "Bank reconciliation", captionAr: "التسوية البنكية", path: "mizan-erp-seven.vercel.app/admin/bank" },
      { src: "assets/projects/erp/payroll.jpg", captionEn: "HR & payroll", captionAr: "الموارد البشرية والرواتب", path: "mizan-erp-seven.vercel.app/admin/payroll" },
      { src: "assets/projects/erp/report.jpg", captionEn: "Financial reports", captionAr: "التقارير المالية", path: "mizan-erp-seven.vercel.app/admin/reports" }
    ]
  },
  {
    title: "Fixer",
    tags: ["Laravel 12", "Passport", "Reverb", "Stripe", "LLM Agent"],
    stack: ["Laravel", "WebSockets", "Firebase", "MySQL"],
    descEn: "Full-stack Laravel 12 Uber-style car-repair marketplace with a customer app, a mechanic app, and an admin dashboard on one backend — 20+ modules on a Repository/Service Layer architecture with isolated Passport guards. Real-time matching broadcasts each booking only to nearby mechanics offering the same service, with queued jobs expiring or reopening unanswered requests. Live status, chat, and notifications via Laravel Reverb with Firebase fallback, wallet & Stripe payments, OTP + TOTP 2FA, a multi-provider AI assistant (OpenAI, Anthropic, Gemini) on its own queue, and admin reports with Excel/PDF export.",
    descAr: "منصة Laravel 12 متكاملة لصيانة السيارات بأسلوب Uber، بتطبيق للعميل وتطبيق للميكانيكي ولوحة تحكم أدمن على باك إند واحد — أكثر من 20 موديول بنمط Repository/Service Layer وحراس Passport منفصلين. محرك مطابقة لحظي يبعت كل حجز للميكانيكية القريبين اللي بيقدموا نفس الخدمة بس، مع Jobs بتنهي أو تعيد فتح الطلبات اللي محدش رد عليها. تحديثات حالة وشات وإشعارات لحظية عبر Laravel Reverb وFirebase كخط احتياطي، محفظة ومدفوعات Stripe، تحقق OTP وTOTP 2FA، مساعد ذكاء اصطناعي متعدد المزودين (OpenAI, Anthropic, Gemini) على Queue مستقل، وتقارير أدمن مع تصدير Excel/PDF.",
    link: "https://flexr.nahrdev.net/",
    images: [
      { src: "assets/projects/fixer/login.png", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "flexr.nahrdev.net" },
      { src: "assets/projects/fixer/dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "flexr.nahrdev.net/admin/home" },
      { src: "assets/projects/fixer/bookings.png", captionEn: "Booking lifecycle tracking", captionAr: "تتبّع دورة حياة الحجوزات", path: "flexr.nahrdev.net/admin/booking" },
      { src: "assets/projects/fixer/reports.png", captionEn: "Reports & analytics", captionAr: "التقارير والتحليلات", path: "flexr.nahrdev.net/admin/report" },
      { src: "assets/projects/fixer/mechanics.png", captionEn: "Mechanic management & bulk approvals", captionAr: "إدارة الميكانيكية والموافقات الجماعية", path: "flexr.nahrdev.net/admin/mechanic" },
      { src: "assets/projects/fixer/ai-assistant.png", captionEn: "Multi-provider AI assistant settings", captionAr: "إعدادات مساعد الذكاء الاصطناعي متعدد المزودين", path: "flexr.nahrdev.net/admin/aiAssistant" }
    ]
  },
  {
    title: "OctoBoss",
    tags: ["Laravel 12", "Passport", "Reverb", "Firebase FCM", "Wallet System"],
    stack: ["Laravel", "WebSockets", "Firebase", "MySQL"],
    descEn: "Full-stack Laravel 12 on-demand home-services marketplace with a customer app, a worker app, and an admin dashboard — kept isolated via dual Passport guards. Full ticket lifecycle with live GPS tracking and in-app chat, a worker wallet & paid-membership monetization system, and real-time updates via Laravel Reverb with Firebase push as fallback.",
    descAr: "منصة Laravel 12 متكاملة لخدمات المنزل عند الطلب، بتطبيق للعميل وتطبيق للعامل ولوحة تحكم أدمن — مفصولين تمامًا بحارسي Passport. دورة حياة تذاكر كاملة مع تتبّع GPS لحظي وشات داخلي، نظام محفظة وعضويات مدفوعة للعمال، وتحديثات لحظية عبر Laravel Reverb وFirebase كخط احتياطي.",
    link: "https://octoboos.nahrdev.com/",
    images: [
      { src: "assets/projects/octoboss/landing.jpg?v=2", captionEn: "Marketing landing page (full page)", captionAr: "الصفحة الرئيسية التسويقية (كاملة)", path: "octoboos.nahrdev.com" },
      { src: "assets/projects/octoboss/login.jpg?v=2", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "octoboos.nahrdev.com/login" },
      { src: "assets/projects/octoboss/dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "octoboos.nahrdev.com/admin/home" },
      { src: "assets/projects/octoboss/tickets.png", captionEn: "Ticket lifecycle management", captionAr: "إدارة دورة حياة التذاكر", path: "octoboos.nahrdev.com/admin/ticket" },
      { src: "assets/projects/octoboss/workers.png", captionEn: "Worker management", captionAr: "إدارة العمال", path: "octoboos.nahrdev.com/admin/worker" }
    ]
  },
  {
    title: "Qarar",
    tags: ["Laravel 12", "Passport", "Reverb", "Agora", "MyFatoorah"],
    stack: ["Laravel", "WebSockets", "MySQL"],
    descEn: "Full-stack Laravel 12 healthcare booking platform with a multilingual admin dashboard and REST API. Dynamic role & permission system, charity committee workflows, live video/voice consultations via Agora, MyFatoorah payments, and real-time chat via Laravel Reverb.",
    descAr: "منصة حجز مواعيد صحية متكاملة ببنية Laravel 12، بلوحة تحكم متعددة اللغات وREST API. نظام أدوار وصلاحيات ديناميكي، ورش عمل لجان الجمعيات الخيرية، استشارات فيديو وصوت لحظية عبر Agora، مدفوعات MyFatoorah، وشات لحظي عبر Laravel Reverb.",
    link: "https://qarar.nahrdev.com/",
    images: [
      { src: "assets/projects/qarar/login.png", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "qarar.nahrdev.com" },
      { src: "assets/projects/qarar/dashboard.png", captionEn: "Dashboard overview", captionAr: "نظرة عامة على لوحة التحكم", path: "qarar.nahrdev.com/admin/home" },
      { src: "assets/projects/qarar/edit-moderator.png", captionEn: "Edit moderator form", captionAr: "فورم تعديل المشرف", path: "qarar.nahrdev.com/admin/moderator/edit/78" },
      { src: "assets/projects/qarar/roles-permissions.png", captionEn: "Roles & permissions", captionAr: "الأدوار والصلاحيات", path: "qarar.nahrdev.com/admin/roles" },
      { src: "assets/projects/qarar/committee-conversation.png", captionEn: "Committee conversation", captionAr: "محادثة اللجنة", path: "qarar.nahrdev.com/admin/committee-conversation/12" }
    ]
  },
  {
    title: "Rawnq",
    tags: ["Laravel", "Vue.js 3", "Multi-tenant", "Wallet"],
    stack: ["Laravel", "Vue.js", "WebSockets", "MySQL"],
    descEn: "Multi-vendor beauty services marketplace with 35+ independent modules. Wallet system, granular RBAC, multi-language/currency support, real-time scheduling, and multi-gateway payments (Stripe, PayPal, Razorpay, Kashier).",
    descAr: "ماركت بليس متعدد البائعين لخدمات التجميل بأكثر من 35 موديول مستقل. نظام محفظة إلكترونية، صلاحيات دقيقة (RBAC)، دعم متعدد اللغات والعملات، جدولة لحظية، ومدفوعات متعددة البوابات (Stripe, PayPal, Razorpay, Kashier).",
    link: "https://rawnq.nahrdev.com/",
    images: [
      { src: "assets/projects/rawnq/landing.jpg", captionEn: "Marketing landing page (full page)", captionAr: "الصفحة الرئيسية التسويقية (كاملة)", path: "rawnq.nahrdev.com" },
      { src: "assets/projects/rawnq/register.png", captionEn: "Vendor registration", captionAr: "تسجيل حساب مزوّد جديد", path: "rawnq.nahrdev.com/register" },
      { src: "assets/projects/rawnq/login.png", captionEn: "Vendor / admin login", captionAr: "تسجيل دخول المزوّد والأدمن", path: "rawnq.nahrdev.com/login-page" },
      { src: "assets/projects/rawnq/dashboard.png", captionEn: "Analytics dashboard", captionAr: "لوحة التحليلات", path: "rawnq.nahrdev.com/apps" },
      { src: "assets/projects/rawnq/bookings-table.png", captionEn: "Bookings table", captionAr: "جدول الحجوزات", path: "rawnq.nahrdev.com/app/bookings-table-view" },
      { src: "assets/projects/rawnq/pricing.png", captionEn: "Vendor pricing plans", captionAr: "خطط أسعار المزوّدين", path: "rawnq.nahrdev.com/pricing" }
    ]
  },
  {
    title: "KUBA",
    tags: ["Laravel", "Repository Pattern", "Bilingual CMS"],
    stack: ["Laravel", "MySQL"],
    descEn: "Delivery company website with a fully dynamic admin dashboard driving all front-end content. 18+ CRUD modules, bilingual JSON-based translatable fields, and auto-generated per-action permissions.",
    descAr: "موقع شركة شحن وتوصيل بلوحة تحكم ديناميكية بالكامل. أكثر من 18 موديول CRUD، محتوى ثنائي اللغة مبني على JSON، وصلاحيات مولّدة تلقائيًا لكل إجراء.",
    link: "https://kuba.nahrdev.com/",
    images: [
      { src: "assets/projects/kuba/landing.jpg", captionEn: "Homepage (full page)", captionAr: "الصفحة الرئيسية (كاملة)", path: "kuba.nahrdev.com" },
      { src: "assets/projects/kuba/services.jpg", captionEn: "Services page (full page)", captionAr: "صفحة الخدمات (كاملة)", path: "kuba.nahrdev.com/services" },
      { src: "assets/projects/kuba/contact.jpg", captionEn: "Contact page", captionAr: "صفحة التواصل", path: "kuba.nahrdev.com/contact" },
      { src: "assets/projects/kuba/admin-dashboard.jpg", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "kuba.nahrdev.com/admin/home" },
      { src: "assets/projects/kuba/admin-homepage-editor.jpg", captionEn: "Homepage content editor (full page)", captionAr: "محرر محتوى الصفحة الرئيسية (كامل)", path: "kuba.nahrdev.com/admin/homeSetting" },
      { src: "assets/projects/kuba/admin-services.jpg", captionEn: "Services management", captionAr: "إدارة الخدمات", path: "kuba.nahrdev.com/admin/service" }
    ]
  },
  {
    title: "Book Iraq",
    tags: ["Laravel", "Vue.js", "Cron Jobs", "Payments"],
    stack: ["Laravel", "Vue.js", "MySQL"],
    descEn: "Travel and tourism booking platform for hotels, flights, cars, taxis and attractions. Multi-language support, secure payments (Visa/PayPal/Apple Pay/Google Pay), and automated booking-expiration cron jobs.",
    descAr: "منصة حجز سياحة وسفر للفنادق والطيران والسيارات والتاكسي والمعالم السياحية. دعم متعدد اللغات، مدفوعات آمنة (Visa/PayPal/Apple Pay/Google Pay)، وCron Jobs تلقائية لانتهاء صلاحية الحجوزات.",
    link: "https://booking.nahrdev.com/",
    images: [
      { src: "assets/projects/book-iraq/landing.jpg", captionEn: "Homepage (full page)", captionAr: "الصفحة الرئيسية (كاملة)", path: "booking.nahrdev.com" },
      { src: "assets/projects/book-iraq/hotel-search.jpg", captionEn: "Hotel search results", captionAr: "نتائج البحث عن الفنادق", path: "booking.nahrdev.com/hotel" },
      { src: "assets/projects/book-iraq/admin-dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "booking.nahrdev.com/admin" },
      { src: "assets/projects/book-iraq/admin-hotels.png", captionEn: "Hotel management", captionAr: "إدارة الفنادق", path: "booking.nahrdev.com/admin/module/hotel" },
      { src: "assets/projects/book-iraq/admin-pages.png", captionEn: "Page builder", captionAr: "إدارة الصفحات", path: "booking.nahrdev.com/admin/module/page" }
    ]
  },
  {
    title: "Trimly",
    tags: ["Laravel", "WebSockets", "Multi-app"],
    stack: ["Laravel", "Vue.js", "WebSockets", "Firebase", "MySQL"],
    descEn: "Beauty services marketplace with a responsive website and two mobile apps (User & Freelancer). Real-time notifications, freelancer wallet system, subscription management, and a revenue analytics dashboard.",
    descAr: "ماركت بليس لخدمات التجميل بموقع متجاوب وتطبيقين موبايل (مستخدم وفريلانسر). إشعارات لحظية، محفظة إلكترونية للفريلانسرز، إدارة اشتراكات، ولوحة تحليلات أداء.",
    images: [
      { src: "assets/projects/trimly/landing.jpg", captionEn: "Homepage (full page)", captionAr: "الصفحة الرئيسية (كاملة)", path: "trimlydev.nahrdev.com" },
      { src: "assets/projects/trimly/login.jpg", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "trimlydev.nahrdev.com/login-page" },
      { src: "assets/projects/trimly/register.png", captionEn: "Vendor registration", captionAr: "تسجيل حساب مزوّد جديد", path: "trimlydev.nahrdev.com/register" },
      { src: "assets/projects/trimly/dashboard.png", captionEn: "Performance analytics dashboard", captionAr: "لوحة تحليلات الأداء", path: "trimlydev.nahrdev.com/apps" },
      { src: "assets/projects/trimly/bookings-calendar.png", captionEn: "Booking calendar", captionAr: "تقويم الحجوزات", path: "trimlydev.nahrdev.com/app/bookings" },
      { src: "assets/projects/trimly/vendors.png", captionEn: "Vendor management", captionAr: "إدارة المزوّدين", path: "trimlydev.nahrdev.com/app/user" }
    ],
    link: "https://trimlydev.nahrdev.com/"
  },
  {
    title: "MoveNow",
    tags: ["Laravel", "Stripe", "WebSockets", "Firebase"],
    stack: ["Laravel", "WebSockets", "Firebase", "MySQL"],
    descEn: "Ride-sharing and delivery platform with a REST API for two mobile apps (User & Provider). Real-time trip management via WebSockets, Stripe payments, and provider onboarding with document verification.",
    descAr: "منصة نقل ركاب وتوصيل بـ REST API لتطبيقين (مستخدم ومزوّد خدمة). إدارة رحلات لحظية عبر WebSockets، مدفوعات Stripe، وتسجيل مزوّدي خدمة بتوثيق مستندات.",
    link: "https://movenow.nahrdev.com/",
    images: [
      { src: "assets/projects/movenow/landing.jpg", captionEn: "Marketing landing page (full page)", captionAr: "الصفحة الرئيسية التسويقية (كاملة)", path: "movenow.nahrdev.com" },
      { src: "assets/projects/movenow/login.jpg", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "movenow.nahrdev.com/login" },
      { src: "assets/projects/movenow/dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "movenow.nahrdev.com/admin/home" },
      { src: "assets/projects/movenow/trips.png", captionEn: "Trip management", captionAr: "إدارة الرحلات", path: "movenow.nahrdev.com/admin/trip" },
      { src: "assets/projects/movenow/users.png", captionEn: "User management", captionAr: "إدارة المستخدمين", path: "movenow.nahrdev.com/admin/user" },
      { src: "assets/projects/movenow/transactions.png", captionEn: "Transactions", captionAr: "المعاملات المالية", path: "movenow.nahrdev.com/admin/transaction" }
    ]
  },
  {
    title: "Nesba",
    tags: ["Laravel 10", "Socket.IO", "Redis", "Firebase FCM", "upayments"],
    stack: ["Laravel", "WebSockets", "Firebase", "MySQL"],
    descEn: "Full-stack Laravel 10 e-learning platform organized by grade with video lessons and PDF materials, plus separate student and admin dashboards. Real-time chat via a custom Node.js/Socket.IO + Redis microservice, FCM push, multi-provider SMS OTP, and subscription/coupon management with the upayments gateway.",
    descAr: "منصة Laravel 10 متكاملة للتعليم الإلكتروني منظمة حسب الصف الدراسي بفيديوهات ومواد PDF، مع لوحتين منفصلتين للطالب والأدمن. شات لحظي عبر مايكروسيرفس Node.js/Socket.IO وRedis، إشعارات FCM، تحقق OTP عبر أكتر من مزوّد SMS، وإدارة اشتراكات وكوبونات ببوابة upayments.",
    link: "https://nessba.nahrdev.com/",
    images: [
      { src: "assets/projects/nessba/landing.jpg", captionEn: "Homepage (full page)", captionAr: "الصفحة الرئيسية (كاملة)", path: "nessba.nahrdev.com" },
      { src: "assets/projects/nessba/grades.png", captionEn: "Grades listing", captionAr: "قائمة الصفوف الدراسية", path: "nessba.nahrdev.com/grades" },
      { src: "assets/projects/nessba/course-details.png", captionEn: "Course details & subscription gate", captionAr: "تفاصيل الكورس وبوابة الاشتراك", path: "nessba.nahrdev.com/course-details" },
      { src: "assets/projects/nessba/contact.jpg", captionEn: "Contact us", captionAr: "تواصل معنا", path: "nessba.nahrdev.com/contactus" },
      { src: "assets/projects/nessba/admin-dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "nessba.nahrdev.com/admin/dashboard" },
      { src: "assets/projects/nessba/admin-students.png", captionEn: "Students table (server-side DataTables)", captionAr: "جدول الطلاب (DataTables)", path: "nessba.nahrdev.com/admin/students" }
    ]
  },
  {
    title: "Motah",
    tags: ["Laravel", "Firebase", "Real-time Tracking"],
    stack: ["Laravel", "WebSockets", "Firebase", "MySQL"],
    descEn: "Real-time service booking platform with two mobile apps and an admin dashboard. Live worker tracking, promo codes, reward points, custom fields for team requests, and mutual user/worker ratings.",
    descAr: "منصة حجز خدمات لحظية بتطبيقين موبايل ولوحة تحكم. تتبّع عمال لحظي، أكواد خصم، نقاط مكافآت، حقول مخصصة لطلبات الفرق، وتقييم متبادل بين المستخدم والعامل.",
    link: "https://motah.nahrdev.com/",
    images: [
      { src: "assets/projects/motah/landing.jpg", captionEn: "Marketing landing page (full page)", captionAr: "الصفحة الرئيسية التسويقية (كاملة)", path: "motah.nahrdev.com" },
      { src: "assets/projects/motah/login.png", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "motah.nahrdev.com/login" },
      { src: "assets/projects/motah/dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "motah.nahrdev.com/admin/home" },
      { src: "assets/projects/motah/tickets.png", captionEn: "Service tickets", captionAr: "طلبات الخدمة", path: "motah.nahrdev.com/admin/ticket" },
      { src: "assets/projects/motah/zone-create.jpg", captionEn: "Zone creation (map-based)", captionAr: "إنشاء منطقة خدمة (بالخريطة)", path: "motah.nahrdev.com/admin/zone/create" },
      { src: "assets/projects/motah/complaints.png", captionEn: "Complaints management", captionAr: "إدارة الشكاوى", path: "motah.nahrdev.com/admin/complaint" }
    ]
  },
  {
    title: "HYDRO",
    tags: ["Laravel 12", "Modular Architecture", "RBAC", "RTL / i18n", "MySQL"],
    stack: ["Laravel", "MySQL"],
    descEn: "Full-stack Laravel 12 multilingual CMS & admin dashboard for a hydro-services business, built with a modular architecture (17 self-contained modules) and custom RBAC permissions. Public bilingual (Arabic/English RTL) site covering services, projects, gallery, and careers, with JSON-based translatable content and quote-request/contact workflows.",
    descAr: "منصة CMS ولوحة تحكم Laravel 12 متكاملة ومتعددة اللغات لشركة خدمات هيدروليكية/معدنية، مبنية بمعمارية Modular (17 موديول مستقل) وصلاحيات RBAC مخصصة. موقع عام ثنائي اللغة (عربي/إنجليزي RTL) يغطي الخدمات والمشاريع والمعرض والوظائف، بمحتوى قابل للترجمة JSON-based وworkflows لطلبات عروض الأسعار والتواصل.",
    link: "https://hydro-metal.org/",
    images: [
      { src: "assets/projects/hydro/landing.jpg", captionEn: "Homepage (full page)", captionAr: "الصفحة الرئيسية (كاملة)", path: "hydro-metal.org" },
      { src: "assets/projects/hydro/projects-public.jpg", captionEn: "Projects showcase (full page)", captionAr: "معرض المشاريع (كامل)", path: "hydro-metal.org/projects" },
      { src: "assets/projects/hydro/admin-dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "hydro-metal.org/admin/dashboard" },
      { src: "assets/projects/hydro/admin-projects.png", captionEn: "Project management", captionAr: "إدارة المشاريع", path: "hydro-metal.org/admin/project" },
      { src: "assets/projects/hydro/admin-services.png", captionEn: "Service management", captionAr: "إدارة الخدمات", path: "hydro-metal.org/admin/service" }
    ]
  },
  {
    title: "Iplace24",
    tags: ["Laravel", "MySQL", "AJAX"],
    stack: ["Laravel", "MySQL"],
    descEn: "Car maintenance platform with a web dashboard and two mobile apps (User & Vendor). Nearest service-station discovery, car rental during repair time, remote key drop-off, and secure payments.",
    descAr: "منصة صيانة سيارات بلوحة تحكم وتطبيقين (مستخدم ومزوّد خدمة). اكتشاف أقرب محطات الخدمة، تأجير سيارة وقت الصيانة، تسليم مفاتيح عن بُعد، ومدفوعات آمنة.",
    link: "https://Iplace24.nahrdev.com/",
    images: [
      { src: "assets/projects/iplace24/login.jpg", captionEn: "Admin login", captionAr: "تسجيل دخول الأدمن", path: "iplace24.nahrdev.com/login" },
      { src: "assets/projects/iplace24/dashboard.png", captionEn: "Admin dashboard", captionAr: "لوحة تحكم الأدمن", path: "iplace24.nahrdev.com/admin/home" },
      { src: "assets/projects/iplace24/stations.png", captionEn: "Service stations", captionAr: "محطات الخدمة", path: "iplace24.nahrdev.com/admin/station" },
      { src: "assets/projects/iplace24/station-requests.png", captionEn: "Station requests", captionAr: "طلبات فتح محطة", path: "iplace24.nahrdev.com/admin/stationRequest" },
      { src: "assets/projects/iplace24/cars.png", captionEn: "Car management", captionAr: "إدارة السيارات", path: "iplace24.nahrdev.com/admin/car" },
      { src: "assets/projects/iplace24/add-user.png", captionEn: "Add admin user", captionAr: "إضافة مستخدم أدمن", path: "iplace24.nahrdev.com/admin/user/create" }
    ]
  },
  {
    title: "Wawan GYM",
    tags: ["CakePHP", "MySQL", "AJAX"],
    stack: ["MySQL"],
    descEn: "Gym management dashboard for subscriptions, memberships, coaches, branches and activities, paired with a mobile app offering dynamic, PDF-exportable meal and workout plans for users and coaches.",
    descAr: "لوحة تحكم لإدارة صالة جيم (اشتراكات، عضويات، مدربين، فروع، أنشطة)، مع تطبيق موبايل بخطط غذائية وتمرينية ديناميكية قابلة للتصدير كـ PDF للمستخدمين والمدربين.",
    link: null
  }
];

// ---- i18n ----
const translations = {
  en: {
    nav_about: "About", nav_services: "Services", nav_experience: "Experience",
    nav_skills: "Skills", nav_projects: "Projects", nav_education: "Education", nav_contact: "Contact",
    hero_available: "Available for Work",
    hero_eyebrow: "Hi, I'm",
    hero_name: "Mohamed Essam",
    hero_lead: `Full-Stack Software Engineer building secure, scalable web platforms with
        <strong>PHP, Laravel &amp; Vue.js</strong> — REST APIs, real-time features, and clean modular architecture
        for booking, marketplace and on-demand service products used across mobile apps and dashboards.`,
    hero_cta_projects: "View Projects",
    hero_cta_contact: "Get In Touch",
    stat_projects: "Projects Delivered",
    stat_years: "Years Experience",
    stat_apps: "Mobile Apps Powered",
    stat_gateways: "Payment Gateways",
    about_title: "About Me",
    about_text: `Enthusiastic and dedicated software engineer with a strong foundation in web development and a solid
        understanding of core cloud computing concepts (Amazon EC2, S3, VPC, IAM). I'm passionate about building
        efficient, scalable server-side solutions and keeping up with industry best practices — while collaborating
        effectively in cross-functional teams to ship high-quality, optimized code.`,
    fact_location_label: "Location", fact_location_value: "Cairo, Egypt",
    fact_role_label: "Role", fact_role_value: "Software Engineer",
    fact_focus_label: "Focus", fact_focus_value: "Full-Stack / Laravel & Vue.js",
    fact_experience_label: "Experience", fact_experience_value: "2024 – Present",
    services_title: "What I Do",
    svc1_title: "REST API Development",
    svc1_desc: "Designing secure, well-tested Laravel APIs (Passport/Sanctum auth) that power mobile and web clients.",
    svc2_title: "Database Design",
    svc2_desc: "Modeling and optimizing MySQL schemas — indexing, relationships, and query tuning for scale.",
    svc3_title: "Real-Time Features",
    svc3_desc: "Live chat, notifications and tracking with Laravel Reverb, WebSockets and Firebase.",
    svc4_title: "Payments & Messaging",
    svc4_desc: "Stripe, PayPal, Razorpay, Kashier and MyFatoorah payments, plus Twilio SMS notifications end-to-end.",
    experience_title: "Experience",
    exp_role: "Software Engineer",
    exp_date: "June 2024 – Present",
    exp_company: "Nahr Development Software and Marketing Company — Remote",
    exp_li1: "Developing and maintaining secure, scalable web applications using PHP and Laravel.",
    exp_li2: "Designing and optimizing database schemas for performance and scalability.",
    exp_li3: "Building efficient RESTful APIs and integrating advanced Laravel features.",
    exp_li4: "Applying clean architecture principles to ensure code is reusable, testable, and maintainable.",
    skills_title: "Skills",
    skill_backend_title: "Back-End", skill_frontend_title: "Front-End", skill_tools_title: "Tools & Cloud",
    projects_title: "Projects",
    filter_all: "All",
    education_title: "Education & Certifications",
    edu1_title: "Bachelor of Computer Science",
    edu1_sub: "Higher Technological Institute, 10th of Ramadan City",
    edu2_title: "PHP, OOP, Laravel, MySQL, RESTful API",
    edu2_sub: "CLS Learning Solutions",
    edu3_title: "PHP, OOP, Laravel, MySQL, RESTful API",
    edu3_sub: "Udemy — Piotr Jura",
    contact_title: "Get In Touch",
    contact_text: "Open to full-stack / backend opportunities with Laravel & Vue.js and interesting collaborations. Feel free to reach out.",
    footer_copy: "©",
    footer_text: "Mohamed Essam. Built with HTML, CSS & vanilla JS.",
    footer_ds: "Design system",
    view_project: "View live site",
    view_gallery: "Screenshots",
    private_project: "Private / not public yet",
    view_shots: "View project screenshots",
    skip_link: "Skip to content",
    nav_hire: "Hire me",
    theme_toggle: "Toggle color theme",
    hero_cta_cv: "Download CV",
    exp_current: "Current",
    edu_cert: "Certification",
    contact_email_cta: "Send an email",
    featured: "Featured"
  },
  ar: {
    nav_about: "نبذة عني", nav_services: "الخدمات", nav_experience: "الخبرة",
    nav_skills: "المهارات", nav_projects: "المشاريع", nav_education: "التعليم", nav_contact: "تواصل",
    hero_available: "متاح للعمل",
    hero_eyebrow: "أهلاً، أنا",
    hero_name: "محمد عصام",
    hero_lead: `مهندس برمجيات Full-Stack، بأبني منصات ويب آمنة وقابلة للتوسع باستخدام
        <strong>PHP وLaravel وVue.js</strong> — REST APIs، خصائص لحظية، وهيكلة معمارية نظيفة لمنتجات الحجز
        والماركت بليس والخدمات الفورية اللي بتتستخدم في تطبيقات الموبايل ولوحات التحكم.`,
    hero_cta_projects: "شوف المشاريع",
    hero_cta_contact: "تواصل معايا",
    stat_projects: "مشروع منجز",
    stat_years: "سنين خبرة",
    stat_apps: "تطبيق موبايل مدعوم",
    stat_gateways: "بوابة دفع",
    about_title: "نبذة عني",
    about_text: `مهندس برمجيات شغوف وطموح، عنده أساس قوي في تطوير الويب وفهم جيد لمفاهيم الحوسبة السحابية
        الأساسية (Amazon EC2, S3, VPC, IAM). بحب أبني حلول Server-side فعّالة وقابلة للتوسع، وبتابع أحدث
        الممارسات في المجال باستمرار — مع القدرة على التعاون الفعّال مع فرق متعددة التخصصات لتسليم كود
        عالي الجودة ومُحسّن الأداء.`,
    fact_location_label: "الموقع", fact_location_value: "القاهرة، مصر",
    fact_role_label: "الدور", fact_role_value: "مهندس برمجيات",
    fact_focus_label: "التخصص", fact_focus_value: "Full-Stack / Laravel وVue.js",
    fact_experience_label: "الخبرة", fact_experience_value: "2024 – حتى الآن",
    services_title: "خدماتي",
    svc1_title: "تطوير REST APIs",
    svc1_desc: "تصميم APIs آمنة ومُختبرة بلارافيل (Passport/Sanctum) بتشغّل تطبيقات الموبايل والويب.",
    svc2_title: "تصميم قواعد البيانات",
    svc2_desc: "تصميم وتحسين قواعد بيانات MySQL — Indexing، العلاقات، وتحسين الاستعلامات لدعم التوسع.",
    svc3_title: "الخصائص اللحظية",
    svc3_desc: "شات لحظي، إشعارات، وتتبّع باستخدام Laravel Reverb وWebSockets وFirebase.",
    svc4_title: "المدفوعات والرسائل",
    svc4_desc: "دمج بوابات دفع Stripe وPayPal وRazorpay وKashier وMyFatoorah، بالإضافة لإشعارات SMS عبر Twilio بشكل كامل.",
    experience_title: "الخبرة العملية",
    exp_role: "مهندس برمجيات",
    exp_date: "يونيو 2024 – حتى الآن",
    exp_company: "شركة نهر للتطوير البرمجي والتسويق — عن بُعد",
    exp_li1: "تطوير وصيانة تطبيقات ويب آمنة وقابلة للتوسع باستخدام PHP وLaravel.",
    exp_li2: "تصميم وتحسين مخططات قواعد البيانات لتحسين الأداء والقابلية للتوسع.",
    exp_li3: "بناء RESTful APIs فعّالة ودمج ميزات Laravel المتقدمة.",
    exp_li4: "تطبيق مبادئ الهيكلة النظيفة لضمان كود قابل لإعادة الاستخدام والاختبار والصيانة.",
    skills_title: "المهارات",
    skill_backend_title: "الباك اند", skill_frontend_title: "الفرونت اند", skill_tools_title: "الأدوات والكلاود",
    projects_title: "المشاريع",
    filter_all: "الكل",
    education_title: "التعليم والشهادات",
    edu1_title: "بكالوريوس علوم حاسب",
    edu1_sub: "المعهد العالي للتكنولوجيا، العاشر من رمضان",
    edu2_title: "PHP, OOP, Laravel, MySQL, RESTful API",
    edu2_sub: "CLS Learning Solutions",
    edu3_title: "PHP, OOP, Laravel, MySQL, RESTful API",
    edu3_sub: "Udemy — Piotr Jura",
    contact_title: "تواصل معايا",
    contact_text: "متاح لفرص عمل Full-Stack / باك اند بـ Laravel وVue.js وأي تعاون مثير للاهتمام. تواصل معايا في أي وقت.",
    footer_copy: "©",
    footer_text: "محمد عصام. الموقع مبني بـ HTML وCSS وJavaScript خالص.",
    footer_ds: "نظام التصميم",
    view_project: "شوف الموقع",
    view_gallery: "الصور",
    private_project: "مشروع خاص / لسه مش متاح للعامة",
    view_shots: "شوف صور المشروع",
    skip_link: "انتقل للمحتوى",
    nav_hire: "اشتغل معايا",
    theme_toggle: "تبديل الوضع الفاتح/الداكن",
    hero_cta_cv: "حمّل السيرة الذاتية",
    exp_current: "حاليًا",
    edu_cert: "شهادة",
    contact_email_cta: "ابعت إيميل",
    featured: "مميز"
  }
};

const rolesByLang = {
  en: ["Full-Stack Software Engineer", "Laravel & Vue.js Developer", "REST API Builder", "Real-time Systems Engineer"],
  ar: ["مهندس برمجيات Full-Stack", "مطوّر Laravel وVue.js", "مطوّر REST APIs", "مهندس أنظمة لحظية"]
};


// ---- Safe storage (private mode / blocked storage must not break the page) ----
const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
};

const root = document.documentElement;
let currentLang = store.get("lang") === "ar" ? "ar" : "en";
let roleIndex = 0, charIndex = 0, deleting = false, typingTimer = null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function t(key) { return translations[currentLang][key]; }

function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  store.set("lang", currentLang);
  root.lang = currentLang;
  root.dir = currentLang === "ar" ? "rtl" : "ltr";

  const dict = translations[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  // Only trusted, hard-coded strings from `translations` are injected here.
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  document.getElementById("langSelect").value = currentLang;
  renderProjects(currentActiveFilter);
  restartTyping();
}

// ---- Theme ----
const themeToggle = document.getElementById("themeToggle");
function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  store.set("theme", theme);
}
themeToggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
});

// ---- Icons used in rendered markup ----
const ICON_IMAGES = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>';
const ICON_EXTERNAL = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

// ---- Render projects + filters ----
const projectsGrid = document.getElementById("projectsGrid");
const filtersWrap = document.getElementById("projectFilters");
let currentActiveFilter = "all";

function buildProjectCard(p, featured) {
  const card = document.createElement("article");
  card.className = "card card-interactive project-card" + (featured ? " is-featured" : "");

  const hasGallery = Array.isArray(p.images) && p.images.length > 0;
  const domain = p.link ? new URL(p.link).host.toLowerCase() : "";
  const chromeUrl = domain || (hasGallery ? p.images[0].path.split("/")[0] : "");
  const chrome = `<span class="mockup-chrome"><span class="mockup-dot"></span><span class="mockup-dot"></span><span class="mockup-dot"></span>${chromeUrl ? `<span class="mockup-url mono">${chromeUrl}</span>` : ""}</span>`;
  const cover = hasGallery
    ? `<button type="button" class="project-cover" aria-label="${t("view_shots")}: ${p.title}">
         <span class="mockup-frame">
           ${chrome}
           <img src="${p.images[0].src}" alt="" loading="lazy" decoding="async" width="1366" height="854">
         </span>
         <span class="gallery-badge">${ICON_IMAGES}${p.images.length}</span>
       </button>`
    : `<div class="project-cover" aria-hidden="true">
         <span class="mockup-frame">
           ${chrome}
           <span class="project-cover-empty">${p.title}</span>
         </span>
       </div>`;

  const actions = [
    p.link ? `<a class="btn btn-primary btn-sm" href="${p.link}" target="_blank" rel="noopener noreferrer">${t("view_project")}${ICON_EXTERNAL}</a>` : "",
    hasGallery ? `<button type="button" class="btn btn-secondary btn-sm project-shots">${ICON_IMAGES}${t("view_gallery")} <span class="mono">${p.images.length}</span></button>` : "",
    !p.link ? `<span class="project-status">${(currentLang === "ar" ? p.statusAr : p.statusEn) || t("private_project")}</span>` : ""
  ].join("");

  card.innerHTML = `
    ${cover}
    <div class="project-body">
      ${featured ? `<span class="badge badge-accent">${t("featured")}</span>` : ""}
      <h3>${p.title}</h3>
      ${domain ? `<a class="project-domain mono" href="${p.link}" target="_blank" rel="noopener noreferrer">${domain}${ICON_EXTERNAL}</a>` : ""}
      <p>${currentLang === "ar" ? p.descAr : p.descEn}</p>
      <div class="project-tags">${p.tags.map(tag => `<span class="chip chip-sm">${tag}</span>`).join("")}</div>
      <div class="project-actions">${actions}</div>
    </div>`;

  if (hasGallery) {
    card.querySelectorAll(".project-cover, .project-shots").forEach(el =>
      el.addEventListener("click", (e) => openLightbox(p.images, 0, e.currentTarget)));
  }
  return card;
}

function renderProjects(filter) {
  currentActiveFilter = filter;
  const filtered = filter === "all" ? projects : projects.filter(p => p.stack.includes(filter));
  const fragment = document.createDocumentFragment();
  filtered.forEach((p, i) => fragment.appendChild(buildProjectCard(p, filter === "all" && i === 0)));
  projectsGrid.replaceChildren(fragment);
}

function buildFilters() {
  const counts = {};
  projects.forEach(p => p.stack.forEach(tag => { counts[tag] = (counts[tag] || 0) + 1; }));
  const filterTags = ["Laravel", "Vue.js", "NestJS", "WebSockets", "Firebase", "MySQL"].filter(tag => counts[tag]);

  filterTags.forEach(tag => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.dataset.filter = tag;
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = tag;
    const count = document.createElement("span");
    count.className = "filter-count";
    count.textContent = counts[tag];
    btn.appendChild(count);
    filtersWrap.appendChild(btn);
  });

  filtersWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filtersWrap.querySelectorAll(".filter-btn").forEach(b => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderProjects(btn.dataset.filter);
  });
}

// ---- Lightbox ----
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxUrl = document.getElementById("lightboxUrl");

let galleryImages = [];
let galleryIndex = 0;
let lightboxOpener = null;

function openLightbox(images, index, opener) {
  galleryImages = images;
  galleryIndex = index;
  lightboxOpener = opener || null;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => lightboxClose.focus());
}

function updateLightbox() {
  const img = galleryImages[galleryIndex];
  const caption = currentLang === "ar" ? img.captionAr : img.captionEn;
  lightboxImg.src = img.src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightboxUrl.textContent = img.path || "";
  lightboxCounter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
  lightboxImg.parentElement.scrollTop = 0;
  const multi = galleryImages.length > 1;
  lightboxPrev.hidden = !multi;
  lightboxNext.hidden = !multi;
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lightboxOpener) lightboxOpener.focus();
}

function stepImage(delta) {
  galleryIndex = (galleryIndex + delta + galleryImages.length) % galleryImages.length;
  updateLightbox();
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => stepImage(-1));
lightboxNext.addEventListener("click", () => stepImage(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepImage(-1);
  if (e.key === "ArrowRight") stepImage(1);
  if (e.key === "Tab") {
    // Keep focus inside the dialog
    const focusables = [...lightbox.querySelectorAll("button:not([hidden])")];
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// ---- Language dropdown ----
document.getElementById("langSelect").addEventListener("change", (e) => applyLanguage(e.target.value));

// ---- Mobile nav toggle ----
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
function setNavOpen(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}
navToggle.addEventListener("click", () => setNavOpen(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setNavOpen(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNavOpen(false); });

// ---- Scroll-driven UI (single rAF-throttled passive listener) ----
const navWrap = document.querySelector(".nav-wrap");
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
let scrollTicking = false;

function onScrollFrame() {
  const y = window.scrollY;
  navWrap.classList.toggle("scrolled", y > 8);
  backToTop.classList.toggle("visible", y > 600);

  let current = "";
  const probe = y + 140;
  sections.forEach(sec => { if (probe >= sec.offsetTop) current = sec.id; });
  navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScrollFrame); }
}, { passive: true });

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("in-view"));
}

// ---- Typing effect for role ----
function restartTyping() {
  roleIndex = 0; charIndex = 0; deleting = false;
  if (typingTimer) clearTimeout(typingTimer);
  const typedEl = document.getElementById("typedRole");
  if (prefersReducedMotion) { typedEl.textContent = rolesByLang[currentLang][0]; return; }
  typedEl.textContent = "";
  typeLoop();
}

function typeLoop() {
  const roles = rolesByLang[currentLang];
  const current = roles[roleIndex];
  const typedEl = document.getElementById("typedRole");
  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      typingTimer = setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  typingTimer = setTimeout(typeLoop, deleting ? 35 : 65);
}

// ---- Footer year ----
document.getElementById("year").textContent = new Date().getFullYear();

// ---- Init ----
buildFilters();
applyLanguage(currentLang);
onScrollFrame();
