export const company = {
  name: 'Texta Consultancy Services', tagline: 'Redefining Recruitment',
  email: 'hrtexta@gmail.com', phone: '+91 88533 92943', telephone: '+918853392943',
  linkedin: 'https://www.linkedin.com/company/textas-consultancy-services/',
};
export const navigation = [['/','Home'],['/about','About Us'],['/services','Services'],['/contact','Contact']] as const;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
