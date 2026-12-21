// Texts used on the designs. Edit here, then run: node shumoos-media/design/render.mjs

// The slogan: education & upbringing (the Academy) + development & relief (Nasaem).
export const pillars = [
  { ar: 'تربية', en: 'Upbringing', icon: 'heart-handshake', color: '#0B5C96' },
  { ar: 'تعليم', en: 'Education', icon: 'book-open', color: '#1A9FE6' },
  { ar: 'تنمية', en: 'Development', icon: 'sprout', color: '#2E8B3E' },
  { ar: 'إغاثة', en: 'Relief', icon: 'hand-heart', color: '#F08A1C' },
];

export const content = {
  name: { ar: 'مظلة الشموس', en: 'Al-Shumoos Umbrella' },
  tagline: { ar: 'نورٌ يمتدّ… وأثرٌ يبقى', en: 'A light that reaches further, an impact that lasts' },
  academy: { ar: 'أكاديمية الأخلاء التربوية للتعليم المتميز', en: 'Al-Akhilla Educational Academy for Distinguished Education' },
  nasaem: { ar: 'جمعية نسائم الإخاء الخيرية', en: 'Nasaem Al-Ekhaa Charity Association' },
  welcome: {
    kicker: 'أهلًا بكم في الصفحة الرسمية',
    body: 'مظلةٌ تجمع مؤسساتٍ تعمل في التربية والتعليم والتنمية والإغاثة؛ نروي هنا قصص الأثر، ونشارككم أفلامنا وحلقاتنا وأنشطتنا.',
  },
  thumb: { tag: 'تنمية', title: 'عنوان الحلقة هنا', episode: 'الحلقة ٠١' },
  highlights: [
    { slug: 'about', ar: 'من نحن', icon: 'sun', fg: '#F08A1C', bg: 'linear-gradient(160deg,#E52421,#F08A1C 55%,#F6B417)' },
    { slug: 'tarbiya', ar: 'تربية', icon: 'heart-handshake', fg: '#0B5C96', bg: '#0B5C96' },
    { slug: 'taleem', ar: 'تعليم', icon: 'book-open', fg: '#1A9FE6', bg: '#1A9FE6' },
    { slug: 'tanmiya', ar: 'تنمية', icon: 'sprout', fg: '#2E8B3E', bg: '#2E8B3E' },
    { slug: 'ighatha', ar: 'إغاثة', icon: 'hand-heart', fg: '#F08A1C', bg: '#F08A1C' },
    { slug: 'films', ar: 'أفلام', icon: 'film', fg: '#0E7BC2', bg: 'linear-gradient(160deg,#0B5C96,#1A9FE6)' },
    { slug: 'episodes', ar: 'حلقات', icon: 'clapperboard', fg: '#0E7BC2', bg: 'linear-gradient(160deg,#0B5C96,#1A9FE6)' },
  ],
};
