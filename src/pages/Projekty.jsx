import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import CaseStudyCard from "../components/CaseStudyCard.jsx";
import { useLanguage } from "../LanguageContext.jsx";

const content = {
  sk: {
    eyebrow: 'Projekty',
    title: 'Vybrané projekty a moja rola v nich.',
    subtitle: 'Pri každom projekte uvádzam kontext zadania, čo som robil a aký bol výsledok.',
    caseStudies: [
      {
        slug: 'nebankovka',
        tag: '01 / Nebankovka',
        title: 'Funkčný analytik',
        context: 'Tento projekt sa zameriaval na poskytovanie pôžičok klientom nebankovej spoločnosti. Súčasťou projektu bolo navrhnúť a implementovať viacero nových produktov do existujúceho riešenia.',
        role: `Na projekte som pôsobil ako funkčný analytik a podieľal som sa na návrhu nového produktu. V rámci tejto úlohy som si prehĺbil znalosti finančnej matematiky (najmä tým, že mojou úlohou bolo jej zmapovanie a zdokumentovanie) a fungovania bankovníctva.
        Zadanie prichádzalo priamo od klienta, mojou úlohou bolo vykomunikovať jeho predstavy a pretaviť ich do funkčného zadania spracovateľného pre vývojový tím. To zahŕňalo analýzu a pochopenie potrieb klienta,
        ktoré som následne spracoval do funkčnej špecifikácie obsahujúcej use case scenáre, ER diagramy a ďalšie UML diagramy relevantné pre danú problematiku.
        Na projekte som tiež úzko spolupracoval s UX tímom, kde som zabezpečoval, aby návrhy dávali funkčný zmysel. Okrem nových produktov som analyzoval aj nové funkcionality systému, napríklad „Gateway" pre nových klientov,
        čo v preklade znamená, že som s klientom definoval sadu pravidiel, kedy môže klient dostať úver.
        Ďalšou oblasťou, ktorú je vhodné zmieniť a na ktorej som sa tiež podieľal, bola nová administratívna service pre call centrum. Išlo o prechod z existujúceho riešenia tretej strany na nové interné riešenie.
        Podieľal som sa na analýze zobrazovania klientských prípadov a na pridávaní nových funkcionalít, ktoré uľahčujú prácu call centra.`,
        result: 'Acquisition service, nový finančný produkt, nové procesy dokumentácie, nová logika bonusových sadzieb, nová administratívna service',
        tags: ['Aktivity diagram', 'Use case scenáre', 'User stories', 'Sekvenčný diagram', 'ER Diagram', 'Jira', 'Confluence', 'Balsamiq', 'AI', 'Draw.io', 'Wireframes', 'Figma'],
      },
      {
        slug: 'sportove-centra',
        tag: '02 / IS pre športové centrá',
        title: 'Funkčný analytik + QA',
        context: 'Tento projekt sa zameriaval na informačný systém pre správu športových centier. Systém slúžil na rezervácie športovísk a kurzov, správu členstiev a rozvrhov, sledovanie progresu športovca, plánovanie tréningov a priebeh testov, pričom bolo potrebné ho napojiť aj na služby tretích strán.',
        role: `V projekte išlo o presun zo starého systému do nového. Mojou úlohou bolo s klientom vykomunikovať želanú funkcionalitu a navrhnúť nové riešenie, ktoré by zodpovedalo ich požiadavkám. V rámci projektu som navrhol správu testov, správu testovacích relácií a priebeh testov.
        Ďalšou časťou systému bolo napojenie na externú službu, ktorá klientovi dodávala testovacie zariadenia a poskytovala výsledné dáta, ktoré sa museli zobrazovať v našom systéme. V rámci toho som navrhol, ako sa dáta budú zobrazovať, a úzko som spolupracoval s vývojom na návrhu prepojenia týchto systémov cez API. Súčasťou mojej úlohy bolo aj samotné testovanie týchto zariadení, aby som overil, že namerané dáta zodpovedajú realite a správne sa zobrazujú v systéme.
        Zároveň som klienta presvedčil, aby prešiel na nový a modernejší dizajn systému. To sa mi podarilo hlavne pomocou prototypov, ktoré som vytvoril pomocou AI (Claude a mnou vytvorených skills). To umožnilo klientovi vyskúšať si systém tak, ako by fungoval v reálnej prevádzke.`,
        result: 'Nový systém prepojený s externou službou pre testovacie zariadenia cez API, moderný dizajn overený klikateľnými prototypmi, úspešný presun klienta zo starého riešenia',
        tags: ['API integrácia', 'Prototypovanie', 'Testovanie', 'Akceptačné kritériá', 'Jira', 'Confluence', 'Balsamiq', 'AI'],
      },
      {
        slug: 'socialna-siet',
        tag: '03 / Sociálna sieť',
        title: 'QA + Funkčný analytik',
        context: 'Tento projekt sa zaoberal sociálnou sieťou pre fanúšikov športu. Na stránkach sa zobrazovali články a videá z udalostí a pozvánky na nové udalosti. V rámci systému bolo možné zakúpiť si členstvá a užívateľom boli pridelené rôzne výhody.',
        role: `Na tomto projekte som pôsobil predovšetkým ako QA a sekundárne aj ako analytik. V rámci analytickej časti som navrhoval základnú funkcionalitu a wireframe, ktorý bol neskôr použitý pri vývoji.
        Na tomto projekte som si hlavne osvojil základy manuálneho testovania. Mojou úlohou bolo manuálne testovať funkcionalitu, spisovať testovacie scenáre v nástroji Xray a testovať API.
        Súčasťou mojej práce bolo aj zaznamenávanie a reportovanie nájdených chýb v Jire, ich overovanie po oprave a vykonávanie regresného testovania pred jednotlivými release-mi, aby nové zmeny nepokazili existujúcu funkcionalitu.`,
        result: 'Otestovaná funkcionalita, spísané testovacie scenáre',
        tags: ['Xray', 'Manuálne testovanie', 'Testovacie scenáre', 'User stories', 'Smoke testy', 'Regresné testovanie', 'Jira', 'Confluence', 'Balsamiq'],
      },
    ],
  },
  en: {
    eyebrow: 'Projects',
    title: 'Selected projects and my role in them.',
    subtitle: 'For each project I outline the context, what I did, and the outcome.',
    caseStudies: [
      {
        slug: 'nebankovka',
        tag: '01 / Non-bank lender',
        title: 'Functional Analyst',
        context: 'This project focused on providing loans to a non-bank lending company\'s clients. Part of the project was to design and implement several new products into the existing solution.',
        role: `On this project I worked as a functional analyst and took part in designing a new product. In this role I deepened my knowledge of financial mathematics (mainly because it was my job to map and document it) and how lending actually works.
        Requirements came directly from the client, and my job was to draw out their vision and turn it into a functional specification the development team could work with. That meant analyzing and understanding the client's needs,
        which I then wrote up into a functional specification containing use case scenarios, ER diagrams, and other UML diagrams relevant to the domain.
        I also worked closely with the UX team on this project, making sure the designs made functional sense. Besides the new products, I also analyzed new system functionality, such as a "Gateway" for new clients,
        which meant defining, together with the client, a set of rules for when a client can be approved for a loan.
        Another area worth mentioning that I also worked on was a new admin service for the call center. It involved moving from an existing third-party solution to a new internal one.
        I worked on the analysis of how client cases are displayed and on adding new functionality that makes the call center's work easier.`,
        result: 'Acquisition service, a new financial product, new documentation processes, new bonus rate logic, a new admin service',
        tags: ['Activity diagram', 'Use case scenarios', 'User stories', 'Sequence diagram', 'ER diagram', 'Jira', 'Confluence', 'Balsamiq', 'AI', 'Draw.io', 'Wireframes', 'Figma'],
      },
      {
        slug: 'sportove-centra',
        tag: '02 / Sports center IS',
        title: 'Functional Analyst + QA',
        context: 'This project focused on an information system for managing sports centers. The system handled facility and course bookings, membership and schedule management, tracking athlete progress, training planning, and test workflows, and needed to be connected to third-party services.',
        role: `The project involved migrating from an old system to a new one. My job was to work out the desired functionality with the client and design a new solution that matched their requirements. As part of the project I designed test management, test session management, and the test workflow.
        Another part of the system was integrating with an external service that supplied the client's testing equipment and provided the resulting data, which had to be displayed in our system. As part of that I designed how the data would be displayed and worked closely with development on connecting these systems via an API. Part of my job was also testing the equipment itself, to verify the measured data matched reality and displayed correctly in the system.
        I also convinced the client to move to a newer, more modern system design. I managed that mainly through prototypes I built with AI (Claude and skills I created myself), which let the client click through the system as it would actually work.`,
        result: 'A new system connected to the external testing-equipment service via API, a modern design validated through clickable prototypes, a successful migration for the client from the old solution',
        tags: ['API integration', 'Prototyping', 'Testing', 'Acceptance criteria', 'Jira', 'Confluence', 'Balsamiq', 'AI'],
      },
      {
        slug: 'socialna-siet',
        tag: '03 / Social network',
        title: 'QA + Functional Analyst',
        context: 'This project was a social network for sports fans. The site displayed articles and videos from events and invitations to upcoming events. Users could purchase memberships within the system and were granted various perks.',
        role: `On this project I worked primarily as QA and secondarily as an analyst. On the analysis side I designed the core functionality and a wireframe that was later used in development.
        This project is where I really learned the basics of manual testing. My job was to manually test functionality, write test scenarios in Xray, and test the API.
        Part of my work also involved logging and reporting bugs found in Jira, verifying them after fixes, and running regression testing before each release, to make sure new changes didn't break existing functionality.`,
        result: 'Tested functionality, written test scenarios',
        tags: ['Xray', 'Manual testing', 'Test scenarios', 'User stories', 'Smoke tests', 'Regression testing', 'Jira', 'Confluence', 'Balsamiq'],
      },
    ],
  },
}

function Projekty() {
  const location = useLocation()
  const { lang } = useLanguage()
  const t = content[lang]

  useEffect(() => {
    if (!location.hash) return
    const target = document.querySelector(location.hash)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [location])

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
            {t.caseStudies.map((studie) => (
                <CaseStudyCard key={studie.slug} slug={studie.slug} tags={studie.tags} title={studie.title} tag={studie.tag} role={studie.role} context={studie.context} result={studie.result}></CaseStudyCard>
            ))}
          </div>
        </section>
      </>
  )
}

export default Projekty
