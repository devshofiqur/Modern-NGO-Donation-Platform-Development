/* ==========================================================================
   MASARAT (مسارات) — shared site script
   Sections: i18n dictionary -> language engine -> navbar -> reveal/counters
   -> road-meter fill -> donation form -> FAQ -> lightbox -> contact form
   -> admin dashboard. Vanilla JS throughout, with jQuery used for the
   mobile menu, the lightbox fade, and the back-to-top scroll animation.
   ========================================================================== */

/* ---------------------------------------------------------------------------
   1. TRANSLATIONS
--------------------------------------------------------------------------- */
const MZ_I18N = {
  ar: {
    nav_about: "من نحن", nav_projects: "مشاريعنا", nav_donate: "تبرّع",
    nav_transparency: "الشفافية", nav_testimonials: "آراء", nav_faq: "الأسئلة الشائعة", nav_contact: "تواصل معنا",
    nav_cta: "تبرع الآن",

    hero_eyebrow: "مبادرة مجتمعية غير ربحية",
    hero_title_html: "كل طريق نُعبّده... هو <em>أمل</em> يصل أبعد",
    hero_lead: "«مسارات» منظمة غير ربحية تموّل إنشاء وصيانة الطرق العامة عبر تبرعات الأفراد والشركات، لتقرّب المسافة بين القرى والمدن والخدمات الأساسية.",
    hero_cta_donate: "تبرع الآن", hero_cta_projects: "تعرّف على مشاريعنا",
    hero_stat1: "تبرعات مجمعة", hero_stat2: "طريق تم تمويله", hero_stat3: "مجتمع مستفيد", hero_stat4: "متبرع وداعم",
    scroll_cue: "اكتشف المزيد",

    about_eyebrow: "من نحن", about_title: "نبني الطرق، نبني الفرص",
    about_lead: "تأسست «مسارات» على قناعة بسيطة: الطريق الجيد ليس رصيفًا من الإسفلت فقط، بل خط حياة يصل المريض بالمستشفى، والطالب بمدرسته، والمزارع بسوقه. نموّل مشاريعنا بالكامل من تبرعات الداعمين، ونعمل بشفافية كاملة في كل خطوة.",
    about_p1_title: "لماذا الطرق تهمّنا؟",
    about_p1_body: "في كثير من المناطق، يفصل طريق واحد غير مكتمل بين الأسرة وأقرب مستشفى أو مدرسة. كل مشروع نموّله يقصّر تلك المسافة.",
    about_p2_title: "شفافية لا تتزعزع",
    about_p2_body: "نُصدر تقارير مالية دورية، وننشر تفاصيل كل مشروع وتكلفته الفعلية، لأن ثقتكم هي رأس مالنا الحقيقي.",
    about_p3_title: "أثر يدوم لأجيال",
    about_p3_body: "الطرق التي نبنيها تخدم المجتمعات لعقود، وتُفتح معها فرص اقتصادية واجتماعية جديدة كل يوم.",
    about_badge_title: "+12 سنة", about_badge_sub: "من العمل الإنساني",

    stats_eyebrow: "أثرنا بالأرقام", stats_title: "نتائج ملموسة يصنعها داعمونا",
    stats1_v: "٢.٤+ مليون $", stats1_l: "تبرعات مجمعة",
    stats2_v: "٤٧", stats2_l: "طريقًا تم تمويله",
    stats3_v: "١٣٠+", stats3_l: "مجتمعًا مستفيدًا",
    stats4_v: "٩٬٨٠٠+", stats4_l: "متبرع وداعم",

    projects_eyebrow: "مشاريعنا", projects_title: "مشاريع طرق قيد التمويل الآن",
    projects_lead: "كل مشروع موضّح بنسبة التمويل، والتكلفة، والمجتمع المستفيد، حتى تختار أين يذهب أثر تبرعك بالضبط.",
    proj_funded: "ممتلئ التمويل", proj_active: "يحتاج دعمكم", proj_planning: "قيد التخطيط",
    proj_goal: "الهدف", proj_raised: "تم جمعه", proj_remaining: "المتبقي",
    proj_view: "تفاصيل المشروع",
    proj1_title: "طريق ربط المنطقة الشرقية", proj1_loc: "المنطقة الشرقية، ٤٢ كم",
    proj1_desc: "إنشاء طريق إسفلتي يربط ثلاث قرى زراعية بأقرب مستشفى ومدرسة ثانوية.",
    proj2_title: "طريق المرتفعات الشمالية", proj2_loc: "المرتفعات الشمالية، ١٨ كم",
    proj2_desc: "رصف طريق جبلي وعر كان يُغلق بالكامل في فصل الشتاء ويعزل القرى المحيطة.",
    proj3_title: "رصف شوارع حيّ الأمل", proj3_loc: "حيّ الأمل، ٦ شوارع",
    proj3_desc: "إعادة رصف وتصريف مياه لشبكة شوارع سكنية متهالكة داخل حي الأمل.",
    projects_view_all: "عرض كل المشاريع",

    donate_eyebrow: "تبرّع الآن", donate_title: "تبرعك يُعبّد طريقًا حقيقيًا",
    donate_lead: "كل دولار يُحوَّل مباشرة إلى مشاريع الطرق المعلنة، مع إيصال فوري وتأكيد عبر البريد الإلكتروني.",
    donate_info1: "إيصال تبرع فوري قابل للطباعة", donate_info2: "تتبّع تبرعك حتى اكتمال المشروع",
    donate_info3: "إمكانية إلغاء التبرع الشهري في أي وقت", donate_info4: "جميع المعاملات مشفّرة ومؤمّنة بالكامل",
    donate_freq_once: "تبرع لمرة واحدة", donate_freq_monthly: "تبرع شهري",
    donate_amount_label: "اختر المبلغ", donate_custom_label: "أو أدخل مبلغًا آخر",
    donate_pay_label: "طريقة الدفع",
    donate_name: "الاسم الكامل", donate_email: "البريد الإلكتروني",
    donate_project_label: "وجّه تبرعك لمشروع (اختياري)", donate_project_any: "أي مشروع — حسب الحاجة",
    donate_btn: "تبرّع الآن بأمان", donate_secure_note: "دفع مشفّر بمعيار SSL · بياناتك لا تُخزَّن على خوادمنا",

    transparency_eyebrow: "الشفافية", transparency_title: "إلى أين تذهب كل ريال تتبرع به؟",
    alloc1: "البناء والمواد الخام", alloc2: "الصيانة الدورية للطرق", alloc3: "الإدارة والتشغيل",
    trust1_t: "تقارير مالية مدققة", trust1_d: "تقرير سنوي مستقل متاح للتحميل والمراجعة العامة.",
    trust2_t: "حوكمة مجلس مستقل", trust2_d: "مجلس أمناء متطوع يراقب القرارات المالية والتشغيلية.",
    trust3_t: "تتبّع لكل مشروع", trust3_d: "صفحة عامة لكل مشروع تعرض الإنفاق الفعلي خطوة بخطوة.",

    testi_eyebrow: "آراء وشهادات", testi_title: "أصوات من المجتمعات التي وصلنا إليها",
    testi1: "بعد رصف الطريق، أصبحت رحلة ابني إلى المدرسة عشرين دقيقة بدل ساعة كاملة في الطين شتاءً.", testi1_n: "أحد سكان حيّ الأمل",
    testi2: "تبرعت شهريًا منذ عامين، وتقارير «مسارات» جعلتني أرى أثر كل ريال بوضوح تام.", testi2_n: "متبرع داعم منذ ٢٠٢٤",
    testi3: "الطريق الجبلي الذي موّلته الحملة أنقذ حياة أكثر من مريض كان يصعب نقلهم شتاءً.", testi3_n: "ممرضة في عيادة ريفية",

    faq_eyebrow: "أسئلة شائعة", faq_title: "كل ما تحتاج معرفته قبل التبرع",
    faq1_q: "كيف تُستخدم تبرعاتي؟", faq1_a: "تُخصَّص التبرعات مباشرة لتمويل بناء وصيانة الطرق المعلنة على الموقع، وتُنشر نسبة الإنفاق التفصيلية في تقاريرنا السنوية.",
    faq2_q: "هل أحصل على إيصال تبرع؟", faq2_a: "نعم، يصلك إيصال فوري عبر البريد الإلكتروني فور إتمام التبرع، ويمكنك أيضًا تحميله من صفحة سجل تبرعاتك.",
    faq3_q: "هل يمكنني إلغاء تبرعي الشهري؟", faq3_a: "بالتأكيد، يمكنك إيقاف أو تعديل التبرع الشهري في أي وقت من رابط إدارة التبرعات المرسل في بريد التأكيد.",
    faq4_q: "كيف تُختار المشاريع؟", faq4_a: "يقيّم فريقنا الفني الطرق بناءً على عدد المستفيدين، وقربها من خدمات حيوية كالمستشفيات والمدارس، وحالتها الحالية.",
    faq5_q: "كيف أتطوع أو أبلّغ عن مشروع طريق؟", faq5_a: "يسعدنا ذلك! تواصل معنا عبر نموذج الاتصال أدناه وسيتواصل معك فريقنا بخصوص التطوع أو ترشيح مشروع جديد.",

    contact_eyebrow: "تواصل معنا", contact_title: "نحب أن نسمع منك",
    contact_lead: "سواء كان لديك سؤال عن مشروع، أو رغبة في التطوع، أو شراكة مؤسسية، فريقنا جاهز للرد.",
    contact_email_l: "البريد الإلكتروني", contact_phone_l: "الهاتف", contact_address_l: "العنوان",
    contact_form_name: "الاسم الكامل", contact_form_email: "البريد الإلكتروني",
    contact_form_subject: "الموضوع", contact_form_msg: "رسالتك",
    contact_form_btn: "إرسال الرسالة", contact_form_success: "تم إرسال رسالتك بنجاح! سنعاود التواصل خلال يومي عمل.",

    footer_about: "منظمة غير ربحية تموّل إنشاء وصيانة الطرق العامة عبر تبرعات المجتمع، بشفافية كاملة في كل مشروع.",
    footer_links_t: "روابط سريعة", footer_legal_t: "قانوني", footer_contact_t: "تواصل",
    footer_privacy: "سياسة الخصوصية", footer_terms: "الشروط والأحكام", footer_reports: "التقارير المالية",
    footer_rights: "© 2026 مسارات. جميع الحقوق محفوظة.", footer_admin: "دخول الإدارة",

    modal_title: "شكرًا لك على تبرعك! 🎉", modal_body: "تم استلام تبرعك بنجاح. وصلك إيصال فوري على بريدك الإلكتروني، ويمكنك تتبع أثره من صفحة المشروع.",
    modal_close: "إغلاق",

    pd_breadcrumb_home: "الرئيسية", pd_breadcrumb_projects: "المشاريع",
    pd_gallery_t: "صور المشروع", pd_cost_t: "تفاصيل التكلفة", pd_ba_t: "قبل وبعد",
    pd_cost_item1: "أعمال الحفر والتمهيد", pd_cost_item2: "مواد الإسفلت والرصف",
    pd_cost_item3: "الصرف الصحي والإنارة", pd_cost_item4: "الإشراف الفني والسلامة",
    pd_cost_total: "الإجمالي", pd_ba_before: "قبل", pd_ba_after: "بعد",
    pd_donate_cta: "تبرع لدعم هذا المشروع", pd_share: "مشاركة المشروع",
  },
  en: {
    nav_about: "About", nav_projects: "Projects", nav_donate: "Donate",
    nav_transparency: "Transparency", nav_testimonials: "Stories", nav_faq: "FAQ", nav_contact: "Contact",
    nav_cta: "Donate Now",

    hero_eyebrow: "A community nonprofit initiative",
    hero_title_html: "Every road we pave is <em>hope</em> reaching farther",
    hero_lead: "Masarat is a nonprofit that funds the construction and maintenance of public roads through donations from individuals and businesses — closing the distance between communities and the services they depend on.",
    hero_cta_donate: "Donate Now", hero_cta_projects: "Explore Our Projects",
    hero_stat1: "Raised so far", hero_stat2: "Roads funded", hero_stat3: "Communities served", hero_stat4: "Donors & supporters",
    scroll_cue: "Scroll to explore",

    about_eyebrow: "About Masarat", about_title: "We build roads. We build access.",
    about_lead: "Masarat was founded on a simple belief: a good road is more than asphalt — it's a lifeline connecting a patient to a hospital, a student to a school, a farmer to a market. Every project is funded entirely by donors, and run with full transparency at every step.",
    about_p1_title: "Why roads matter",
    about_p1_body: "In many regions, a single unfinished road separates a family from the nearest hospital or school. Every project we fund shortens that distance.",
    about_p2_title: "Unwavering transparency",
    about_p2_body: "We publish regular financial reports and the real cost of every project, because your trust is our most valuable asset.",
    about_p3_title: "Impact that lasts generations",
    about_p3_body: "The roads we build serve communities for decades, unlocking new economic and social opportunity every day.",
    about_badge_title: "12+ years", about_badge_sub: "of humanitarian work",

    stats_eyebrow: "Our impact in numbers", stats_title: "Real results, built by our donors",
    stats1_v: "$2.4M+", stats1_l: "Total donations",
    stats2_v: "47", stats2_l: "Roads funded",
    stats3_v: "130+", stats3_l: "Communities served",
    stats4_v: "9,800+", stats4_l: "Donors & supporters",

    projects_eyebrow: "Featured projects", projects_title: "Road projects funding right now",
    projects_lead: "Every project shows its funding progress, real cost, and the community it serves — so you know exactly where your donation goes.",
    proj_funded: "Fully funded", proj_active: "Needs your support", proj_planning: "In planning",
    proj_goal: "Goal", proj_raised: "Raised", proj_remaining: "Remaining",
    proj_view: "View project details",
    proj1_title: "Eastern Region Connector Road", proj1_loc: "Eastern Region, 42 km",
    proj1_desc: "A new asphalt road linking three farming villages to the nearest hospital and secondary school.",
    proj2_title: "Northern Highlands Mountain Road", proj2_loc: "Northern Highlands, 18 km",
    proj2_desc: "Paving a rugged mountain route that used to close completely in winter, isolating surrounding villages.",
    proj3_title: "Al-Amal Neighborhood Street Paving", proj3_loc: "Al-Amal District, 6 streets",
    proj3_desc: "Re-paving and drainage repair for an aging residential street network inside Al-Amal district.",
    projects_view_all: "View all projects",

    donate_eyebrow: "Donate now", donate_title: "Your donation paves a real road",
    donate_lead: "Every dollar goes straight to the listed road projects, with an instant receipt and email confirmation.",
    donate_info1: "Instant, printable donation receipt", donate_info2: "Track your gift until the project is complete",
    donate_info3: "Cancel a monthly donation any time", donate_info4: "All transactions are fully encrypted and secure",
    donate_freq_once: "One-time", donate_freq_monthly: "Monthly",
    donate_amount_label: "Choose an amount", donate_custom_label: "Or enter a custom amount",
    donate_pay_label: "Payment method",
    donate_name: "Full name", donate_email: "Email address",
    donate_project_label: "Direct your gift to a project (optional)", donate_project_any: "Any project — wherever needed",
    donate_btn: "Donate securely", donate_secure_note: "SSL-encrypted payment · your card details never touch our servers",

    transparency_eyebrow: "Transparency", transparency_title: "Where every donation actually goes",
    alloc1: "Construction & raw materials", alloc2: "Ongoing road maintenance", alloc3: "Admin & operations",
    trust1_t: "Audited financial reports", trust1_d: "An independent annual report, open for download and public review.",
    trust2_t: "Independent board oversight", trust2_d: "A volunteer board of trustees reviews every financial and operational decision.",
    trust3_t: "Per-project tracking", trust3_d: "Every project has a public page showing real spending, step by step.",

    testi_eyebrow: "Stories & testimonials", testi_title: "Voices from the communities we've reached",
    testi1: "After the road was paved, my son's trip to school went from a full hour in winter mud to twenty minutes.", testi1_n: "Resident, Al-Amal district",
    testi2: "I've given monthly for two years, and Masarat's reports let me see exactly what each dollar built.", testi2_n: "Monthly donor since 2024",
    testi3: "The mountain road this campaign funded has saved patients we used to struggle to transport in winter.", testi3_n: "Nurse, rural clinic",

    faq_eyebrow: "Frequently asked", faq_title: "Everything to know before you give",
    faq1_q: "How are my donations used?", faq1_a: "Donations go directly to funding the construction and maintenance of the listed road projects, with a detailed spending breakdown published in our annual reports.",
    faq2_q: "Will I get a donation receipt?", faq2_a: "Yes — an instant receipt is emailed the moment your donation completes, and it's always available to download from your donation history.",
    faq3_q: "Can I cancel my monthly donation?", faq3_a: "Absolutely. You can pause or change a monthly donation any time using the manage-donation link in your confirmation email.",
    faq4_q: "How are projects selected?", faq4_a: "Our field team evaluates roads based on how many people they serve, proximity to critical services like hospitals and schools, and current condition.",
    faq5_q: "How do I volunteer or nominate a road?", faq5_a: "We'd love that — reach out through the contact form below and our team will follow up about volunteering or nominating a new project.",

    contact_eyebrow: "Get in touch", contact_title: "We'd love to hear from you",
    contact_lead: "Whether it's a question about a project, a volunteering interest, or a corporate partnership, our team is ready to help.",
    contact_email_l: "Email", contact_phone_l: "Phone", contact_address_l: "Address",
    contact_form_name: "Full name", contact_form_email: "Email address",
    contact_form_subject: "Subject", contact_form_msg: "Your message",
    contact_form_btn: "Send message", contact_form_success: "Your message was sent successfully — we'll reply within two business days.",

    footer_about: "A nonprofit funding the construction and maintenance of public roads through community donations, with full transparency on every project.",
    footer_links_t: "Quick links", footer_legal_t: "Legal", footer_contact_t: "Contact",
    footer_privacy: "Privacy Policy", footer_terms: "Terms of Service", footer_reports: "Financial Reports",
    footer_rights: "© 2026 Masarat. All rights reserved.", footer_admin: "Admin Login",

    modal_title: "Thank you for your donation! 🎉", modal_body: "Your donation was received successfully. An instant receipt was sent to your email, and you can track its impact from the project page.",
    modal_close: "Close",

    pd_breadcrumb_home: "Home", pd_breadcrumb_projects: "Projects",
    pd_gallery_t: "Project gallery", pd_cost_t: "Cost breakdown", pd_ba_t: "Before & after",
    pd_cost_item1: "Excavation & site prep", pd_cost_item2: "Asphalt & paving materials",
    pd_cost_item3: "Drainage & lighting", pd_cost_item4: "Engineering & safety oversight",
    pd_cost_total: "Total", pd_ba_before: "Before", pd_ba_after: "After",
    pd_donate_cta: "Donate to support this project", pd_share: "Share this project",
  }
};

/* ---------------------------------------------------------------------------
   2. LANGUAGE ENGINE
--------------------------------------------------------------------------- */
const MZ_DIR = { ar: "rtl", en: "ltr" };

function mzApplyLanguage(lang){
  const dict = MZ_I18N[lang] || MZ_I18N.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = MZ_DIR[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  try { localStorage.setItem("mz_lang", lang); } catch (e) { /* storage unavailable */ }
}

function mzInitLanguage(){
  let saved = "ar";
  try { saved = localStorage.getItem("mz_lang") || "ar"; } catch (e) { /* default ar */ }
  mzApplyLanguage(saved);

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => mzApplyLanguage(btn.dataset.lang));
  });
}

/* ---------------------------------------------------------------------------
   3. NAVBAR + MOBILE MENU (jQuery-assisted)
--------------------------------------------------------------------------- */
function mzInitNavbar(){
  const nav = document.querySelector(".navbar");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".nav-toggle");
  const panel = document.querySelector(".mobile-panel");
  if (toggle && panel && window.jQuery) {
    const $panel = window.jQuery(panel);
    toggle.addEventListener("click", () => {
      const opening = !panel.classList.contains("is-open");
      panel.classList.toggle("is-open", opening);
      toggle.querySelector("i").className = opening ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });
    $panel.find("a").on("click", () => {
      panel.classList.remove("is-open");
      const icon = toggle.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    });
  }
}

/* ---------------------------------------------------------------------------
   4. SCROLL REVEAL + COUNTERS + ROAD METERS
--------------------------------------------------------------------------- */
function mzAnimateCount(el){
  const target = parseFloat(el.dataset.count);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
  const duration = 1400;
  const start = performance.now();
  function tick(now){
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const value = target * eased;
    el.textContent = prefix + value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function mzInitObservers(){
  const revealEls = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll("[data-count]");
  const meters = document.querySelectorAll(".road-meter[data-fill]");

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.hasAttribute("data-count") && !entry.target.dataset.counted) {
        entry.target.dataset.counted = "true";
        mzAnimateCount(entry.target);
      }
      io.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  revealEls.forEach((el) => io.observe(el));
  counters.forEach((el) => io.observe(el));

  const meterIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const pct = entry.target.getAttribute("data-fill") + "%";
      entry.target.style.setProperty("--pct", pct);
      meterIo.unobserve(entry.target);
    });
  }, { threshold: 0.3 });
  meters.forEach((el) => meterIo.observe(el));
}

/* ---------------------------------------------------------------------------
   5. BACK TO TOP (jQuery animate)
--------------------------------------------------------------------------- */
function mzInitBackToTop(){
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", window.scrollY > 480);
  }, { passive: true });
  btn.addEventListener("click", () => {
    if (window.jQuery) {
      window.jQuery("html, body").animate({ scrollTop: 0 }, 600);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

/* ---------------------------------------------------------------------------
   6. DONATION FORM
--------------------------------------------------------------------------- */
function mzInitDonationForm(){
  const form = document.querySelector("#donateForm");
  if (!form) return;

  const freqBtns = form.querySelectorAll(".freq-toggle button");
  freqBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      freqBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  const amountChips = form.querySelectorAll(".amount-chip");
  const customInput = form.querySelector("#customAmount");
  amountChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      amountChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      if (customInput) customInput.value = "";
    });
  });
  if (customInput) {
    customInput.addEventListener("input", () => {
      if (customInput.value) amountChips.forEach((c) => c.classList.remove("is-active"));
    });
  }

  const payMethods = form.querySelectorAll(".pay-method");
  payMethods.forEach((m) => {
    m.addEventListener("click", () => {
      payMethods.forEach((x) => x.classList.remove("is-active"));
      m.classList.add("is-active");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Demo-only: in production this posts to /php/donation-handler.php
    // which creates a Payment Intent with the chosen gateway (Stripe /
    // Apple Pay / Google Pay / local provider) before showing this state.
    mzOpenModal("#donateModal");
    form.reset();
    amountChips.forEach((c) => c.classList.remove("is-active"));
    amountChips[0]?.classList.add("is-active");
    payMethods.forEach((c) => c.classList.remove("is-active"));
    payMethods[0]?.classList.add("is-active");
  });
}

/* ---------------------------------------------------------------------------
   7. MODAL HELPERS
--------------------------------------------------------------------------- */
function mzOpenModal(sel){
  const el = document.querySelector(sel);
  if (el) el.classList.add("is-open");
}
function mzCloseModal(sel){
  const el = document.querySelector(sel);
  if (el) el.classList.remove("is-open");
}
function mzInitModals(){
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => mzCloseModal(btn.getAttribute("data-close-modal")));
  });
  document.querySelectorAll(".mz-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("is-open");
    });
  });
}

/* ---------------------------------------------------------------------------
   8. FAQ ACCORDION
--------------------------------------------------------------------------- */
function mzInitFaq(){
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      item.closest(".faq-list")?.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("is-open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
}

/* ---------------------------------------------------------------------------
   9. GALLERY LIGHTBOX (jQuery fade)
--------------------------------------------------------------------------- */
function mzInitLightbox(){
  const overlay = document.querySelector(".mz-lightbox-overlay");
  if (!overlay || !window.jQuery) return;
  const $overlay = window.jQuery(overlay);
  const img = overlay.querySelector("img");

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      img.setAttribute("src", trigger.getAttribute("data-lightbox"));
      img.setAttribute("alt", trigger.getAttribute("data-lightbox-alt") || "");
      overlay.classList.add("is-open");
      $overlay.stop(true, true).fadeTo(200, 1);
    });
  });
  overlay.querySelector(".mz-lightbox-close")?.addEventListener("click", closeLb);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeLb(); });
  function closeLb(){
    $overlay.stop(true, true).fadeTo(150, 0, () => overlay.classList.remove("is-open"));
  }
}

/* ---------------------------------------------------------------------------
   10. CONTACT FORM (demo submit)
--------------------------------------------------------------------------- */
function mzInitContactForm(){
  const form = document.querySelector("#contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Demo-only: in production this posts to /php/contact-handler.php
    const msg = document.querySelector("#contactSuccess");
    if (msg) {
      msg.classList.add("is-success");
      msg.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    form.reset();
  });
}

/* ---------------------------------------------------------------------------
   11. TRANSPARENCY DONUT CHART (Chart.js — canvas, not SVG)
--------------------------------------------------------------------------- */
function mzInitAllocationChart(){
  const canvas = document.querySelector("#allocationChart");
  if (!canvas || typeof Chart === "undefined") return;
  new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Construction", "Maintenance", "Admin & Ops"],
      datasets: [{
        data: [75, 15, 10],
        backgroundColor: ["#0F6B4B", "#D4A017", "#CFC9B6"],
        borderWidth: 0,
      }],
    },
    options: {
      cutout: "68%",
      plugins: { legend: { display: false }, tooltip: { enabled: true } },
    },
  });
}

/* ---------------------------------------------------------------------------
   12. ADMIN DASHBOARD
--------------------------------------------------------------------------- */
function mzInitAdmin(){
  const sidebar = document.querySelector(".admin-sidebar");
  const toggle = document.querySelector(".admin-sidebar-toggle");
  if (toggle && sidebar) {
    toggle.addEventListener("click", () => sidebar.classList.toggle("is-open"));
  }

  const donationsCanvas = document.querySelector("#donationsTrendChart");
  if (donationsCanvas && typeof Chart !== "undefined") {
    new Chart(donationsCanvas, {
      type: "line",
      data: {
        labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        datasets: [{
          label: "Donations ($)",
          data: [82000,91000,86000,104000,118000,132000,127000,141000,138000,156000,149000,168000],
          borderColor: "#0F6B4B",
          backgroundColor: "rgba(15,107,75,0.12)",
          fill: true,
          tension: 0.35,
          pointRadius: 0,
          borderWidth: 3,
        }],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { ticks: { callback: (v) => "$" + (v/1000) + "k" }, grid: { color: "#ECE8DC" } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  const allocCanvas = document.querySelector("#adminAllocChart");
  if (allocCanvas && typeof Chart !== "undefined") {
    new Chart(allocCanvas, {
      type: "doughnut",
      data: {
        labels: ["Construction","Maintenance","Admin & Ops"],
        datasets: [{ data: [75,15,10], backgroundColor: ["#0F6B4B","#D4A017","#CFC9B6"], borderWidth: 0 }],
      },
      options: { cutout: "65%", plugins: { legend: { position: "bottom" } } },
    });
  }

  document.querySelectorAll(".admin-meter[data-fill]").forEach((el) => {
    el.style.setProperty("--pct", el.getAttribute("data-fill") + "%");
  });
}

/* ---------------------------------------------------------------------------
   13. BOOTSTRAP
--------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  mzInitLanguage();
  mzInitNavbar();
  mzInitObservers();
  mzInitBackToTop();
  mzInitDonationForm();
  mzInitModals();
  mzInitFaq();
  mzInitLightbox();
  mzInitContactForm();
  mzInitAllocationChart();
  mzInitAdmin();

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();
        document.querySelector(id).scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const yearEl = document.querySelector("#currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
