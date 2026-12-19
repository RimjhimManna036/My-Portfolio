const achievements = [
  {
    year: '2026',
    title: "Featured in GRAFFITI'26",
    description:
      "My writing was officially published in our college magazine GRAFFITI'26, giving me the opportunity to showcase my creativity and writing.",
    link: "public/documents/publication.pdf",
    linkText: 'View Publication'
  },
  {
    year: 'Higher Secondary',
    title: 'Academic Excellence',
    description:
      'Secured 1st position in my school and received a Merit Award from my Block (Kolaghat, East Midnapore) for my Higher Secondary performance.',
    link: 'public/documents/HS Achievements .pdf',
    linkText: 'View My Recognition'
  },
  {
    year: 'Academic Recognition',
    title: 'Gold Medal',
    description:
      'Achieved a Gold Medal in the International English Olympiad. Preparing for the examination helped me strengthen my English language skills and improve my grammatical knowledge, vocabulary, and understanding of the language.',
    link: 'public/documents/IEO Cetificate.webp',
    linkText: 'View My Recognition',
    gold: true
  }
]

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section section">
      <div className="section-title">
        <span>MY</span>
        <h2>Achievements</h2>
      </div>

      <p className="section-subtitle">
        Milestones, recognitions, and achievements from my academic journey.
      </p>

      <div className="achievements-timeline">
        {achievements.map(item => (
          <article className="achievement-item" key={item.title}>
            <div className={`achievement-dot ${item.gold ? 'gold-dot' : ''}`} />

            <div className={`achievement-card ${item.gold ? 'gold-card' : ''}`}>
              <span className="achievement-year">{item.year}</span>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <a
                className="achievement-link"
                href={item.link}
                target="_blank"
                rel="noreferrer"
              >
                {item.linkText} <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}