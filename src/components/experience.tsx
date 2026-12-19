const experiences = [
  {
    date: 'Sep 2026 — Present',
    status: true,
    role: 'Member',
    org: 'CUrBrain',
    description:
      'Member of the Tech Club CUrBrain in Geekonix-Science & Technology Club of Techno Main Salt Lake, exploring opportunities to learn, collaborate, and grow through teamwork, technical activities, and club initiatives.',
    meta: ['Geekonix', 'Techno Main Salt Lake'],
    tags: ['Teamwork', 'Collaboration', 'Technical Activities']
  },
  {
    date: 'EDGE 2026',
    role: 'Volunteer',
    org: 'Geekonix — Techno Main Salt Lake',
    description:
      'Volunteered during EDGE 2026, the Annual Techno Management Fest of Techno Main Salt Lake, gaining hands-on experience in teamwork, coordination, event support, and working with a team.',
    meta: ['EDGE 2026', 'Geekonix'],
    tags: ['Teamwork', 'Coordination', 'Event Management']
  },
  {
    date: 'EDGE 2026',
    role: 'Participant',
    org: 'Puzzle Mania — CUrBrain',
    description:
      'Participated in Puzzle Mania in EDGE 2026, placing 5th Runner-up on the leaderboard. The challenge pushed me to solve logical problems within a limited time and under pressure, strengthening my time management, logical thinking, and problem-solving skills.',
    meta: ['EDGE 2026', 'CUrBrain'],
    tags: ['Problem Solving', 'Logical Thinking', 'Time Management'],
    certificate: '/documents/Puzzle Mania.pdf'
  }
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section section">
      <div className="experience-header">
        <span className="section-label">MY EXPERIENCE</span>

        <h2>
          Experience & <span>Activities</span>
        </h2>

        <p>
          Experiences that have helped me develop my skills, confidence,
          teamwork, and practical understanding.
        </p>
      </div>

      <div className="experience-timeline">
        {experiences.map(item => (
          <article
            className="experience-item"
            key={item.role + item.org}
          >
            <div className="experience-marker">
              <span />
            </div>

            <div className="experience-card">
              <div className="experience-glow" />

              <div className="experience-top">
                <span className="experience-date">{item.date}</span>

                {item.status && (
                  <span className="experience-status">
                    <i />
                    Current
                  </span>
                )}
              </div>

              <h3>{item.role}</h3>
              <h4>{item.org}</h4>
              <p>{item.description}</p>

              <div className="experience-meta">
                {item.meta.map((m, i) => (
                  <span className="experience-meta-item" key={m}>
                    <b>{i ? '⌂' : '✦'}</b>
                    {m}
                  </span>
                ))}
              </div>

              <div className="experience-tags">
                {item.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {item.certificate && (
                <div className="experience-link">
                  <a
                    href={item.certificate}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Certificate <span>↗</span>
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}