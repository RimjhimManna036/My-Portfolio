const skills = [
  {
    number: '01',
    category: 'Core Skill',
    title: 'Programming',
    description:
      'Building my programming fundamentals and problem-solving abilities through hands-on practice and academic work.',
    tags: [
      'Currently strengthening my DSA and problem-solving skills using Java.',
      'Java',
      'C',
      'Python'
    ]
  },
  {
    number: '02',
    category: 'Development',
    title: 'Web Development',
    description:
      'Creating responsive and interactive web experiences while learning modern development technologies.',
    tags: []
  },
  {
    number: '03',
    category: 'Personal Skills',
    title: 'Soft Skills',
    description:
      'Developing the interpersonal and professional skills needed to work effectively with others and manage responsibilities.',
    tags: [
      'Time Management',
      'Problem Solving',
      'Communication',
      'Teamwork'
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section section">
      <div className="skills-header">
        <span className="section-label">WHAT I WORK WITH</span>

        <h2>
          My <span>Skills</span>
        </h2>

        <p>
          Technologies and skills I have been learning and developing
          throughout my academic journey.
        </p>
      </div>

      <div className="skills-timeline">
        {skills.map(skill => (
          <article className="skill-item" key={skill.number}>
            <div className="skill-marker">
              <span />
            </div>

            <div className="skill-card">
              <div className="skill-glow" />

              <div className="skill-top">
                <span className="skill-number">{skill.number}</span>
                <span className="skill-category">{skill.category}</span>
              </div>

              <h3>{skill.title}</h3>
              <p>{skill.description}</p>

              <div className="skill-tags">
                {skill.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}