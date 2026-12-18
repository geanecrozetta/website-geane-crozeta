import { siteConfig } from './content';
import { contactLinks } from './contacts';

export const siteOrigin = 'https://geane-crozeta-psicologia.matheuabreuu.chatgpt.site';
export const seoRevision = '2026-12-14';

export function pageSEO() {
  return {
    title: 'Geane Crozeta Psicóloga',
    description: 'Psicoterapia para adolescentes, adultos e casais com Geane Crozeta, psicóloga CRP 06/52713. Conheça sua trajetória e agende uma consulta.',
    url: `${siteOrigin}/`,
  };
}

export function structuredData(_privacy: boolean, imageUrl: string) {
  const metadata = pageSEO();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: `${siteOrigin}/`,
        name: pageSEO().title, alternateName: siteConfig.name, inLanguage: 'pt-BR',
        publisher: { '@id': `${siteOrigin}/#geane` },
      },
      {
        '@type': 'Person', '@id': `${siteOrigin}/#geane`, name: siteConfig.fullName,
        alternateName: siteConfig.name, jobTitle: siteConfig.profession, url: `${siteOrigin}/`,
        image: imageUrl,
        identifier: { '@type': 'PropertyValue', propertyID: 'CRP', value: '06/52713' },
        sameAs: [contactLinks.instagram, contactLinks.linkedin, contactLinks.doctoralia, contactLinks.lattes, contactLinks.facebook],
      },
      {
        '@type': 'WebPage', '@id': `${metadata.url}#webpage`, url: metadata.url,
        name: metadata.title, description: metadata.description, inLanguage: 'pt-BR',
        isPartOf: { '@id': `${siteOrigin}/#website` }, about: { '@id': `${siteOrigin}/#geane` },
        dateModified: seoRevision,
      },
    ],
  };
}
