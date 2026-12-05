export const navItems = [
  { label: '關於', href: '/about/' },
  { label: '文章', href: '/writing/' },
  { label: '專案', href: '/projects/' },
  { label: '履歷', href: '/resume/' },
  { label: '筆記', href: '/notes/' },
  { label: '音樂', href: '/music/' },
];

export const categories = [
  'Learning',
  'Projects',
  'Music',
  'Life',
  'Travel',
  'Reading',
  'Photography',
];

// 分類與標籤在網址中維持英文，畫面上顯示中文
export const categoryLabels: Record<string, string> = {
  Learning: '學習',
  Projects: '專案',
  Music: '音樂',
  Life: '生活',
  Travel: '旅行',
  Reading: '閱讀',
  Photography: '攝影',
  Events: '活動',
  Website: '網站',
  'Monthly Notes': '月記',
  Academic: '學術',
  Technical: '技術',
  Personal: '個人',
};

export const labelOf = (key: string) => categoryLabels[key] ?? key;

export const categorySlug = (key: string) => key.toLowerCase().replaceAll(' ', '-');

export const socialLinks = [
  { label: 'Email', href: 'mailto:linchenling233@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/jennysloth' },
  { label: 'Instagram', href: 'https://instagram.com/ling.__.0609' },
  { label: 'RSS', href: '/rss.xml' },
  { label: '隱私權', href: '/privacy/' },
];
