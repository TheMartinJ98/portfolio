import {Link} from "react-router-dom";
import "./Domov.css"
import SkillBar from "../components/SkillBar.jsx";
import { useLanguage } from "../LanguageContext.jsx";

const content = {
  sk: {
    eyebrow: 'Funkčný analytik / QA',
    heroTitle: 'Prekladám potreby biznisu do špecifikácií, s ktorými vie vývoj pracovať.',
    downloadCv: 'Stiahnuť CV (PDF)',
    viewProjects: 'Pozrieť projekty',
    factExperienceLabel: 'Prax',
    factExperienceValue: '3,5 roka',
    factCertLabel: 'Certifikácia',
    factCertValue: 'ECBA',
    selectedProjects: 'Vybrané projekty',
    selectedSkills: 'Vybrané schopnosti',
    experiences: [
      {
        slug: 'nebankovka',
        tag: '01 / Nebankovka / Ana.',
        title: 'Analýza nových produktov',
        text: 'Analýza a návrh nových produktov pre nebankovú spoločnosť v úzkej spolupráci s vývojovým tímom. Navrhoval som workflow a procesné toky systému priamo s klientom.',
      },
      {
        slug: 'sportove-centra',
        tag: '02 / IS pre športové centrá / Ana. + QA',
        title: 'Informačný systém pre športové centrum',
        text: 'Spolupráca s klientom na aktualizácii a vylepšení existujúceho systému vrátane integrácie so službami tretích strán.',
      },
      {
        slug: 'socialna-siet',
        tag: '03 / Sociálna sieť / Ana. + QA',
        title: 'Návrh systému a QA na projekte',
        text: 'Návrh sociálnej siete umožňujúcej nahrávanie článkov a videí, s možnosťou zakúpenia členstva a vstupeniek na podujatia priamo na platforme. Na projekte som pôsobil aj v role QA.',
      },
    ],
    skills: [
      { name: 'Zber a analýza požiadaviek', level: 'Pokročilý', percent: 85 },
      { name: 'Funkčné špecifikácie', level: 'Pokročilý', percent: 82 },
      { name: 'Use Cases', level: 'Pokročilý', percent: 80 },
      { name: 'UML', level: 'Pokročilý', percent: 78 },
      { name: 'Práca s AI', level: 'Pokročilý', percent: 78 },
      { name: 'Manuálne testovanie', level: 'Mierne pokročilý', percent: 72 },
    ],
  },
  en: {
    eyebrow: 'Functional Analyst / QA',
    heroTitle: 'I translate business needs into specifications developers can work with.',
    downloadCv: 'Download CV (PDF)',
    viewProjects: 'View projects',
    factExperienceLabel: 'Experience',
    factExperienceValue: '3.5 years',
    factCertLabel: 'Certification',
    factCertValue: 'ECBA',
    selectedProjects: 'Selected projects',
    selectedSkills: 'Selected skills',
    experiences: [
      {
        slug: 'nebankovka',
        tag: '01 / Non-bank lender / Analysis',
        title: 'New product analysis',
        text: 'Analysis and design of new products for a non-bank lending company, working closely with the development team. I designed the workflow and process flows directly with the client.',
      },
      {
        slug: 'sportove-centra',
        tag: '02 / Sports center IS / Analysis + QA',
        title: 'Information system for a sports center',
        text: 'Worked with the client on updating and improving the existing system, including integration with third-party services.',
      },
      {
        slug: 'socialna-siet',
        tag: '03 / Social network / Analysis + QA',
        title: 'System design and QA on the project',
        text: 'Design of a social network allowing users to upload articles and videos, with the option to purchase memberships and event tickets directly on the platform. I also worked in a QA role on this project.',
      },
    ],
    skills: [
      { name: 'Requirements gathering & analysis', level: 'Advanced', percent: 85 },
      { name: 'Functional specifications', level: 'Advanced', percent: 82 },
      { name: 'Use Cases', level: 'Advanced', percent: 80 },
      { name: 'UML', level: 'Advanced', percent: 78 },
      { name: 'Working with AI', level: 'Advanced', percent: 78 },
      { name: 'Manual testing', level: 'Upper Intermediate', percent: 72 },
    ],
  },
}

function Domov() {
  const { lang } = useLanguage()
  const t = content[lang]
  const cvFile = lang === 'en' ? 'cv-martin-jevin-en.pdf' : 'cv-martin-jevin.pdf'

  return (
      <>
        <section className="sections">
          <div className="content">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`${import.meta.env.BASE_URL}${cvFile}`} download> {t.downloadCv} </a>
              <Link className="btn btn-secondary" to="/projekty">{t.viewProjects}</Link>
            </div>
          </div>
        </section>

        <section className="sections">
          <div className="content fact-grid">
            <div className="fact">
              <p className="eyebrow">{t.factExperienceLabel}</p>
              <p className="fact-value">{t.factExperienceValue}</p>
            </div>
            <div className="fact">
              <p className="eyebrow">{t.factCertLabel}</p>
              <p className="fact-value">{t.factCertValue}</p>
            </div>
          </div>
        </section>

        <section className="sections">
          <div className="content">
            <p className="eyebrow">{t.selectedProjects}</p>
          </div>
          <div className="content experience-grid">
            {t.experiences.map(experience => (
                <Link className="experience-card" to={`/projekty#${experience.slug}`} key={experience.slug}>
                  <p className="eyebrow">{experience.tag}</p>
                  <h3>{experience.title}</h3>
                  <p>{experience.text}</p>
                </Link>
            ))}
          </div>
        </section>

        <section className="sections">
          <div className="content">
            <p className="eyebrow">{t.selectedSkills}</p>
          </div>
          <div className="content skills-grid">
            {t.skills.map(skill => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} percent={skill.percent}></SkillBar>
            ))}
          </div>
        </section>
      </>
  )

}

export default Domov
