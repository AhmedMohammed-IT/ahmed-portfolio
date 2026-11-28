/**
 * Core identity + contact details — Arabic. Keep in sync with ../en/profile.js.
 * Source: Ahmed's CV (Ahmed Rsume.pdf).
 */
export const profile = {
  name: 'أحمد الطلول',
  shortName: 'أحمد',
  field: 'تقنية المعلومات',
  role: 'الدعم التقني ودعم التطبيقات',
  availability: 'متاح لوظائف الدعم التقني ودعم التطبيقات',
  tagline:
    'أحل مشاكل التطبيقات والحسابات وWindows للعملاء والشركاء والموظفين، وأبني مشاريع ويب متكاملة لأفهم الأنظمة التي أدعمها.',
  location: 'سكاكا، السعودية',

  email: 'Ahmed.M.Saif.IT@gmail.com',
  phone: '0558287245',
  phoneIntl: '+966558287245',
  showPhone: false,

  // نفس ملف السيرة الذاتية (إنجليزي) يُستخدم لكل اللغات.
  cvUrl: '/Ahmed-CV.pdf',
  cvDownloadName: 'Ahmed-AL-Talool-CV.pdf',

  heroFacts: [
    { icon: 'pin', text: 'سكاكا، السعودية' },
    { icon: 'briefcase', text: 'حضوري أو عن بُعد، في أي مدينة بالسعودية' },
  ],

  // الواجهة الرئيسية (حسب التصميم المعتمد)
  hero: {
    greeting: 'مرحباً.. أنا',
    displayName: 'أحمد محمد',
    altName: 'Ahmed Mohammed AL-Talool',
    headline: 'أخصائي دعم تقني وتطوير الأنظمة',
    slogan: 'أحول التحديات التقنية إلى حلول مبتكرة … لأصنع فرقاً حقيقياً',
    motto: ['طموح أكبر ..', 'وقادر على تحقيقه'],
    portraitAlt: 'صورة أحمد محمد',
  },

  // أرقام من السيرة الذاتية المعتمدة فقط
  stats: [
    { icon: 'inbox', value: '~100', label: 'حالة دعم أعالجها يوميًا' },
    { icon: 'target', value: '+96%', label: 'تُحل من أول تواصل' },
    { icon: 'userCheck', value: '+6,000', label: 'حساب فعّلته وتحققت منه' },
    { icon: 'award', value: '3', label: 'شهادات متخصصة' },
  ],
}

export const socialLinks = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/AhmedMohammed-IT' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmed-al-talool' },
  { id: 'email', label: 'البريد الإلكتروني', url: `mailto:${profile.email}` },
]
