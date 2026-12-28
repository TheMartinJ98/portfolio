import TimelineEntry from '../components/TimelineEntry.jsx'
import { useLanguage } from '../LanguageContext.jsx'
import './OMne.css'

const content = {
  sk: {
    eyebrow: 'O mne',
    title: 'Analytik s chuťou rozvíjať sa.',
    bioLead: 'Mám 3,5 roka skúseností s biznis a funkčnou analýzou, ktoré dopĺňa certifikácia ECBA.',
    bioParagraph2: `K práci pristupujem systematicky, snažím sa, aby boli požiadavky zrozumiteľné predtým, než sa dostanú do vývoja.
      Najlepšie sa mi darí v tímoch, kde môžem byť pri celom cykle od zberu požiadaviek až po overenie výsledku,
      keďže vďaka skúsenostiam s QA viem posúdiť riešenie z oboch strán, ako analytik aj ako tester. Najviac ma bavia projekty,
      kde treba navrhnúť proces alebo systém od základu, nie len upravovať to, čo už existuje.
      Za dobre odvedenú analýzu považujem takú, po ktorej vývojový tím nemá zbytočné otázky a výsledný produkt sedí s tým, čo klient naozaj potreboval.`,
    bioParagraph3: `Do budúcna by som sa rád posunul smerom k vedeniu analytického tímu. Popri tom ma baví tvoriť prototypy pomocou AI a rád by som sa v tejto oblasti ďalej rozvíjal,
      spolu s bližším prepojením na UX dizajn. Priebežne sa vzdelávam v oblasti AI a programovania.`,
    factRoleLabel: 'Rola',
    factRoleValue: 'Funkčný a biznis analytik / QA',
    factCertLabel: 'Certifikácia',
    factCertValue: 'ECBA',
    factLangLabel: 'Jazyky',
    factLangValue: 'Slovenčina, Angličtina',
    factAvailLabel: 'Dostupnosť',
    factAvailValue: 'Full-time / freelance',
    downloadCv: 'Stiahnuť CV (PDF)',
    educationTitle: 'Vzdelanie',
    experienceTitle: 'Skúsenosti',
    experiences: [
      { date: '11/2026 - súčasnosť', place: 'CEOS Data', title: 'Gen AI Analyst', text: 'Analyzujem biznis požiadavky s podporou generatívnej AI a premieňam ich na funkčné prototypy, na ktorých si možno riešenie overiť. Následne s pomocou AI podporujem aj jeho implementáciu, takže som pri nápade od zadania až po realizáciu.' },
      { date: '02/2023 - 07/2026', place: 'TechFides', title: 'Funkčný analytik', text: 'Analýza a návrh nových modulov informačného systému, vrátane modelovania procesov, definovania používateľských scenárov a validácie požiadaviek s klientom. Súčasťou práce bola aj tvorba UML diagramov a prototypov s využitím AI, ako aj priama komunikácia s klientom počas celého životného cyklu projektu.' },
      { date: '08/2023 - 12/2023', place: 'TechFides', title: 'QA Tester', text: 'Hlavnou náplňou práce bolo manuálne testovanie, testovanie API, reportovanie nájdených chýb a spisovanie testovacích scenárov.' },
    ],
    education: [
      { date: '2021 - 2024', place: 'Mendelova univerzita Brno', title: 'Otvorená informatika / Inžiniersky titul', text: 'V rámci tohto oboru som sa venoval datovej analýze a strojovému učeniu.' },
      { date: '2018 - 2021', place: 'Mendelova univerzita Brno', title: 'Ekonomická informatika / Bakalársky titul', text: 'V rámci tohto oboru som sa špecializoval na vývoj webových aplikácií.' },
      { date: '2014 - 2018', place: 'Gymnázium Jána Adama Raymana', title: 'Stredoškolské vzdelanie', text: 'Všeobecné stredoškolské vzdelanie s dôrazom na matematiku a prírodné vedy.' },
    ],
  },
  en: {
    eyebrow: 'About',
    title: 'An analyst eager to keep growing.',
    bioLead: 'I have 3.5 years of experience in business and functional analysis, backed by ECBA certification.',
    bioParagraph2: `I take a systematic approach to my work, making sure requirements are clear before they reach development.
      I do my best work in teams where I can be involved across the whole cycle, from gathering requirements to verifying the outcome,
      since my QA background lets me assess a solution from both sides, as an analyst and as a tester. I enjoy projects most
      where I get to design a process or system from the ground up, not just tweak something that already exists.
      To me, a well-done analysis is one that leaves the development team with no unnecessary questions and results in a product that matches what the client actually needed.`,
    bioParagraph3: `Going forward, I'd like to move toward leading an analytical team. Alongside that, I enjoy building prototypes with AI and want to keep growing in that area,
      along with getting closer to UX design. I'm continuously learning in the areas of AI and programming.`,
    factRoleLabel: 'Role',
    factRoleValue: 'Functional & Business Analyst / QA',
    factCertLabel: 'Certification',
    factCertValue: 'ECBA',
    factLangLabel: 'Languages',
    factLangValue: 'Slovak, English',
    factAvailLabel: 'Availability',
    factAvailValue: 'Full-time / freelance',
    downloadCv: 'Download CV (PDF)',
    educationTitle: 'Education',
    experienceTitle: 'Experience',
    experiences: [
      { date: '11/2026 - present', place: 'CEOS Data', title: 'Gen AI Analyst', text: 'I analyze business requirements with the support of generative AI and turn them into working prototypes for validating solutions. I also use AI to support implementation, staying involved from the initial request through to delivery.' },
      { date: '02/2023 - 07/2026', place: 'TechFides', title: 'Functional Analyst', text: 'Analysis and design of new information system modules, including process modeling, defining user scenarios, and validating requirements with the client. The role also included creating UML diagrams and prototypes using AI, as well as direct communication with the client throughout the project lifecycle.' },
      { date: '08/2023 - 12/2023', place: 'TechFides', title: 'QA Tester', text: 'The main focus of the role was manual testing, API testing, reporting found defects, and writing test scenarios.' },
    ],
    education: [
      { date: '2021 - 2024', place: 'Mendel University in Brno', title: 'Open Informatics / Master\'s degree', text: 'Within this field I focused on data analysis and machine learning.' },
      { date: '2018 - 2021', place: 'Mendel University in Brno', title: 'Economic Informatics / Bachelor\'s degree', text: 'Within this field I specialized in web application development.' },
      { date: '2014 - 2018', place: 'Gymnázium Jána Adama Raymana', title: 'Secondary education', text: 'General secondary education with an emphasis on mathematics and natural sciences.' },
    ],
  },
}

function OMne() {
  const { lang } = useLanguage()
  const t = content[lang]
  const cvFile = lang === 'en' ? 'cv-martin-jevin-en.pdf' : 'cv-martin-jevin.pdf'

  return (
    <>
      <section>
        <div className="content hero-with-photo">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
          </div>
          <div className="avatar-placeholder">
            <img src={`${import.meta.env.BASE_URL}martin-jevin.jpg`} alt="Martin Jevin" className="avatar-image" />
          </div>
        </div>
      </section>

      <section>
        <div className="content bio-grid">
          <div className="bio-text">
            <p className="bio-lead">{t.bioLead}</p>
            <p>{t.bioParagraph2}</p>
            <p>{t.bioParagraph3}</p>
          </div>
          <div className="fact-sheet">
            <div className="fact-row">
              <span className="eyebrow">{t.factRoleLabel}</span>
              <span>{t.factRoleValue}</span>
            </div>
            <div className="fact-row">
              <span className="eyebrow">{t.factCertLabel}</span>
              <span>{t.factCertValue}</span>
            </div>
            <div className="fact-row">
              <span className="eyebrow">{t.factLangLabel}</span>
              <span>{t.factLangValue}</span>
            </div>
            <div className="fact-row">
              <span className="eyebrow">{t.factAvailLabel}</span>
              <span>{t.factAvailValue}</span>
            </div>
            <a className="btn btn-primary" href={`${import.meta.env.BASE_URL}${cvFile}`} download>{t.downloadCv}</a>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="content">
          <p className="eyebrow section-title">{t.educationTitle}</p>
          <div className="timeline">
            {t.education.map((item) => (
              <TimelineEntry key={item.date + item.place} date={item.date} place={item.place} title={item.title} text={item.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="content">
          <p className="eyebrow section-title">{t.experienceTitle}</p>
          <div className="timeline">
            {t.experiences.map((item) => (
              <TimelineEntry key={item.date + item.place} date={item.date} place={item.place} title={item.title} text={item.text} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default OMne
