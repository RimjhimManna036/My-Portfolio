const education = [
  {
    year: '2025 - PRESENT',
    title: 'B.Tech in Computer Science & Business Systems',
    place: 'Techno Main Salt Lake',
    detail: 'Affiliated to MAKAUT, West Bengal',
    grade: 'YGPA 8.46',
    description:
      "Throughout my first year, I have learned a lot of new things, both inside and outside the classroom. From managing academics and time to working in a team and learning new skills, every experience taught me something valuable. It wasn’t always easy to balance everything, but that’s what made the journey meaningful. Now, I’m carrying those lessons forward as I'm continuing learning and building."
  },
  {
    year: '12th',
    title: 'Higher Secondary Education — WBCHSE',
    place: 'Grade: A+',
    detail:
      'Secured 1st Position in My School while developing a strong foundation in Physics, Chemistry, Mathematics, and Biology during my Higher Secondary education. This phase strengthened my analytical thinking, problem-solving abilities, and conceptual understanding while developing a disciplined and consistent approach to learning.'
  },
  {
    year: '10th',
    title: 'Secondary Education — WBBSE',
    place: 'Grade: AA',
    detail:
      'Secured 1st Position in My School while developing a strong academic foundation through my 10th Board Examination, gaining a clear understanding of fundamental subjects and essential concepts with disciplined study habits, logical thinking, and a consistent approach to learning.'
  }
]

export default function Education() {
  return (
    <section id="education" className="education-section section">
      <div className="section-heading">
        <span>MY ACADEMIC JOURNEY</span>
        <h2>Education</h2>
      </div>

      <div className="education-timeline">
        {education.map(item => (
          <div className="education-item" key={item.year}>
            <div className="timeline-dot" />

            <article className="education-card">
              <span className="education-year">{item.year}</span>

              <h3>{item.title}</h3>
              <h4>{item.place}</h4>

              <p>{item.detail}</p>

              {item.grade && (
                <div className="sgpa-container">
                  <div className="sgpa-box">
                    <span>Current</span>
                    <strong>{item.grade}</strong>
                  </div>

                  <p>{item.description}</p>
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}