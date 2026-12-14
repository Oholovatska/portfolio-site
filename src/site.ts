// ЗАГАЛЬНІ ДАНІ САЙТУ — ім'я, меню, контакти.
// Змінила тут → змінилось у шапці, футері й на всіх сторінках.

export const site = {
  name: 'Oksana Holovatska',
  title: 'Oksana Holovatska | Product Designer',
  description:
    'Product designer with a frontend background, focused on complex B2B products.',
  email: 'oks.holovatska@gmail.com',
  linkedin: 'https://www.linkedin.com/in/oksana-holovatska-26a34b151/',
  resume: 'https://drive.google.com/file/d/1sQqCIwOoD5evgqKBF1Iy2SQLVKNe7Liz/view',
};

// Пункти меню. external: true — відкривається в новій вкладці.
// projects: true — у пункті випадає список кейсів (береться автоматично з src/content/work/).
export const nav = [
  { label: 'Work', href: '/#work', projects: true },
  { label: 'About', href: '/about' },
  { label: 'Side Quest', href: '/side-quest' },
  { label: 'Resume', href: site.resume, external: true },
];
