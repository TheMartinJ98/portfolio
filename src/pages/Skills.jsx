import SkillBar from "../components/SkillBar.jsx";
import { useLanguage } from "../LanguageContext.jsx";
import "./Skills.css"

const content = {
  sk: {
    eyebrow: 'Skills',
    title: 'Čo viem a s čím pracujem denne.',
    subtitle: 'Úrovne vyjadrujú, ako samostatne v danej oblasti pracujem, od podpory tímu po plnú zodpovednosť za výstup.',
    toolsLabel: 'Nástroje',
    categories: [
      {
        name: 'Analýza',
        skills: [
          { name: 'Zber požiadaviek', level: 'Pokročilý', percent: 85 },
          { name: 'Analýza požiadaviek', level: 'Pokročilý', percent: 85 },
          { name: 'Funkčné špecifikácie', level: 'Pokročilý', percent: 82 },
          { name: 'Use Cases', level: 'Pokročilý', percent: 80 },
          { name: 'Spisovanie akceptačných kritérií', level: 'Mierne pokročilý', percent: 68 },
          { name: 'Manuálne testovanie', level: 'Mierne pokročilý', percent: 72 },
        ],
      },
      {
        name: 'Modelovanie',
        skills: [
          { name: 'UML', level: 'Pokročilý', percent: 78 },
          { name: 'PlantUML', level: 'Pokročilý', percent: 80 },
          { name: 'ERD', level: 'Mierne pokročilý', percent: 70 },
          { name: 'BPMN', level: 'Mierne pokročilý', percent: 62 },
          { name: 'Balsamiq', level: 'Mierne pokročilý', percent: 68 },
        ],
      },
      {
        name: 'Technické',
        skills: [
          { name: 'Práca s AI', level: 'Pokročilý', percent: 78 },
          { name: 'Dátový sklad (DWH)', level: 'Mierne pokročilý', percent: 65 },
          { name: 'SQL', level: 'Mierne pokročilý', percent: 65 },
          { name: 'Xray', level: 'Stredný', percent: 50 },
          { name: 'Cypress', level: 'Začiatočník', percent: 25 },
          { name: 'Power BI', level: 'Začiatočník', percent: 30 },
          { name: 'HTML5', level: 'Stredný', percent: 48 },
          { name: 'CSS', level: 'Stredný', percent: 48 },
          { name: 'JavaScript', level: 'Začiatočník', percent: 35 },
          { name: 'React.js', level: 'Začiatočník', percent: 32 },
          { name: 'Object-Oriented Programming (OOP)', level: 'Stredný', percent: 42 },
          { name: 'Node.js', level: 'Začiatočník', percent: 20 },
          { name: 'Vue.js', level: 'Začiatočník', percent: 22 },
          { name: 'Python', level: 'Začiatočník', percent: 25 },
          { name: 'C++', level: 'Začiatočník', percent: 20 },
        ],
      },
    ],
    tools: ['Jira', 'Confluence', 'Balsamiq', 'Draw.io', 'Figma', 'Xray', 'Git', 'Microsoft Office'],
  },
  en: {
    eyebrow: 'Skills',
    title: 'What I know and work with every day.',
    subtitle: 'The levels reflect how independently I work in each area, from supporting the team to taking full ownership of the output.',
    toolsLabel: 'Tools',
    categories: [
      {
        name: 'Analysis',
        skills: [
          { name: 'Requirements gathering', level: 'Advanced', percent: 85 },
          { name: 'Requirements analysis', level: 'Advanced', percent: 85 },
          { name: 'Functional specifications', level: 'Advanced', percent: 82 },
          { name: 'Use Cases', level: 'Advanced', percent: 80 },
          { name: 'Writing acceptance criteria', level: 'Upper Intermediate', percent: 68 },
          { name: 'Manual testing', level: 'Upper Intermediate', percent: 72 },
        ],
      },
      {
        name: 'Modeling',
        skills: [
          { name: 'UML', level: 'Advanced', percent: 78 },
          { name: 'PlantUML', level: 'Advanced', percent: 80 },
          { name: 'ERD', level: 'Upper Intermediate', percent: 70 },
          { name: 'BPMN', level: 'Upper Intermediate', percent: 62 },
          { name: 'Balsamiq', level: 'Upper Intermediate', percent: 68 },
        ],
      },
      {
        name: 'Technical',
        skills: [
          { name: 'Working with AI', level: 'Advanced', percent: 78 },
          { name: 'Data warehouse (DWH)', level: 'Upper Intermediate', percent: 65 },
          { name: 'SQL', level: 'Upper Intermediate', percent: 65 },
          { name: 'Xray', level: 'Intermediate', percent: 50 },
          { name: 'Cypress', level: 'Beginner', percent: 25 },
          { name: 'Power BI', level: 'Beginner', percent: 30 },
          { name: 'HTML5', level: 'Intermediate', percent: 48 },
          { name: 'CSS', level: 'Intermediate', percent: 48 },
          { name: 'JavaScript', level: 'Beginner', percent: 35 },
          { name: 'React.js', level: 'Beginner', percent: 32 },
          { name: 'Object-Oriented Programming (OOP)', level: 'Intermediate', percent: 42 },
          { name: 'Node.js', level: 'Beginner', percent: 20 },
          { name: 'Vue.js', level: 'Beginner', percent: 22 },
          { name: 'Python', level: 'Beginner', percent: 25 },
          { name: 'C++', level: 'Beginner', percent: 20 },
        ],
      },
    ],
    tools: ['Jira', 'Confluence', 'Balsamiq', 'Draw.io', 'Figma', 'Xray', 'Git', 'Microsoft Office'],
  },
}

function Skills() {
  const { lang } = useLanguage()
  const t = content[lang]

  return (
      <>
        <section>
          <div className="content">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
        </section>

        <section>
          <div className="content">
            {t.categories.map((category) => (
                <div key={category.name} className="category">
                  <p>{category.name}</p>
                  <div className="skills-grid">
                    {category.skills.map((skill) => (
                        <SkillBar key={skill.name} name={skill.name} level={skill.level} percent={skill.percent}></SkillBar>
                    ))}
                  </div>
                </div>
            ))}
          </div>
        </section>
        <section>
          <div className="content">
            <div className="category">
              <p>{t.toolsLabel}</p>
              <div className="tools">
                {t.tools.map((tool) => (
                    <span key={tool} className="tag">{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </>
  )

}


export default Skills
