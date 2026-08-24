import "./CaseStudyCard.css"
import { useLanguage } from "../LanguageContext.jsx"

const labels = {
    sk: { context: 'Kontext:', role: 'Moja rola:', result: 'Výsledok:' },
    en: { context: 'Context:', role: 'My role:', result: 'Result:' },
}

function CaseStudyCard({ slug, tag, title, context, role, result, tags }) {
    const { lang } = useLanguage()
    const l = labels[lang]

    return (
        <div className="case-study" id={slug}>
            <p className="eyebrow">{tag}</p>
            <h2>{title}</h2>
            <p><strong>{l.context}</strong> {context}</p>
            <p><strong>{l.role}</strong> {role}</p>
            <p><strong>{l.result}</strong> {result}</p>
            <div className="tools">
                {tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                ))}
            </div>
        </div>
    )
}

export default CaseStudyCard;