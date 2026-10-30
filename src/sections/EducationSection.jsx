import SectionLabel from '../components/SectionLabel.jsx'
import './EducationSection.css'

const courses = [
  {
    subject: 'Finance & probability',
    title: 'Baruch College Pre-MFE Seminar in Probability Theory for Financial Applications',
    status: 'In progress',
  },
  {
    subject: 'Mathematics & probability',
    title: 'UIUC NetMath MATH 285: Introduction to Differential Equations',
    status: 'Done',
    note: 'A+ · 4.00 GPA',
  },
  {
    subject: 'Mathematics',
    title: 'MIT OpenCourseWare: Calculus & Linear Algebra',
    status: 'Done',
  },
  {
    subject: 'Mathematics & probability',
    title: 'Stanford CS109',
    status: 'Done',
  }
]

const reading = [
  {
    genre: 'Mathematics & probability',
    books: [
      { title: 'Feller, Volume 1', status: 'Done' },
      {
        title: 'A Natural Introduction to Probability Theory — Ronald Meester',
        status: 'In progress',
      },
    ],
  },
  {
    genre: 'Finance',
    books: [{ title: 'Hull Options Pricing', status: 'In progress' }],
  }
]

function StatusBadge({ status }) {
  const statusClass = status === 'Done' ? 'status-done' : 'status-progress'

  return <span className={`learning-status ${statusClass}`}>{status}</span>
}

function EducationSection() {
  return (
    <section className="education-section" id="education">
      <div className="section-wrap">
        <SectionLabel number="05">Education</SectionLabel>
        <div className="education-content">
          <p className="education-degree-label">
            Bachelor of Technology · Computer Science &amp; Engineering
          </p>
          <div className="education-details">
            <div>
              <h2>National Institute of Technology, Allahabad</h2>
              <p>Prayagraj, India</p>
            </div>
            <div className="education-meta">
              <span>Jul 2019 — May 2023</span>
              <span>7.93 / 10 CPI</span>
            </div>
          </div>
        </div>

        <div className="learning-section">
          <div className="learning-heading">
            <p className="learning-kicker">Outside the classroom</p>
            <h2 className="section-heading">Self-directed learning & reading</h2>
            <p className="learning-intro">
              Courses and books I’m working through, across mathematics,
              probability, finance, and fiction.
            </p>
          </div>

          <div className="learning-subsection">
            <h3 className="learning-subheading">Courses &amp; seminars</h3>
            <div className="course-grid">
              {courses.map((course) => (
                <article className="course-card" key={course.title}>
                  <p className="course-subject">{course.subject}</p>
                  <h4>{course.title}</h4>
                  {course.note && <p className="course-note">{course.note}</p>}
                  <StatusBadge status={course.status} />
                </article>
              ))}
            </div>
          </div>

          <div className="learning-subsection reading-subsection">
            <h3 className="learning-subheading">Books by genre</h3>
            <div className="reading-grid">
              {reading.map((group) => (
                <article className="reading-card" key={group.genre}>
                  <h4>{group.genre}</h4>
                  <ul>
                    {group.books.map((book) => (
                      <li key={book.title}>
                        <span className="book-title">{book.title}</span>
                        <StatusBadge status={book.status} />
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EducationSection
