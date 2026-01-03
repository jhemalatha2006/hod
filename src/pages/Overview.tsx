export default function Overview() {
  const programs = [
    {
      level: "Undergraduate",
      name: "Bachelor of Science in Computer Science",
      code: "UGCS101",
      duration: "4 years",
      intake: 60,
      year: 2020,
    },
    {
      level: "Postgraduate",
      name: "Master of Science in Computer Science",
      code: "PGCS201",
      duration: "2 years",
      intake: 30,
      year: 2021,
    },
    {
      level: "Doctorate",
      name: "PhD in Computer Science",
      code: "PHDCS301",
      duration: "5 years",
      intake: 10,
      year: 2018,
    },
  ]

  const facultyStrength = [
    { title: "Professor", count: 3, icon: "👤" },
    { title: "Associate Professor", count: 5, icon: "👤" },
    { title: "Assistant Professor", count: 14, icon: "👤" },
    { title: "Assistants", count: 2, icon: "👤" },
  ]

  const qualifications = [
    { title: "PhD-Qualified Faculty", count: 18 },
    { title: "PhD-On Going", count: 18 },
  ]

  const studentStrength = [
    { level: "UG", program: "B.Tech CSE", year: "1st Year", students: 120 },
    { level: "UG", program: "B.Tech CSE", year: "2nd Year", students: 115 },
    { level: "UG", program: "B.Tech CSE", year: "3rd Year", students: 110 },
    { level: "UG", program: "B.Tech CSE", year: "4th Year", students: 105 },
    { level: "PG", program: "M.Tech Cyber Security", year: "1st Year", students: 30 },
    { level: "PG", program: "M.Tech Cyber Security", year: "2nd Year", students: 28 },
  ]

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Department Overview</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Programs</div>
          <div className="stat-value">3</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Faculty</div>
          <div className="stat-value">15</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">500</div>
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">
          <h3 className="card-title">Academic Programs</h3>
        </div>
        <div className="card-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>Program Level</th>
                <th>Program Name</th>
                <th>Program Code</th>
                <th>Duration</th>
                <th>Annual Intake Capacity</th>
                <th>Year Introduced</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((program, index) => (
                <tr key={index}>
                  <td>
                    <a href="#" className="text-blue-600 hover:underline">
                      {program.level}
                    </a>
                  </td>
                  <td>{program.name}</td>
                  <td>{program.code}</td>
                  <td>{program.duration}</td>
                  <td>{program.intake}</td>
                  <td>{program.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">
          <h3 className="card-title">Active Faculty Strength</h3>
        </div>
        <div className="card-body">
          <div className="stats-grid">
            {facultyStrength.map((faculty, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{faculty.icon}</div>
                <div className="stat-label">{faculty.title}</div>
                <div className="stat-value">{faculty.count}</div>
              </div>
            ))}
          </div>
          <div className="stat-card mt-3 bg-gray-100">
            <div className="stat-label">Total Active Faculty</div>
            <div className="stat-value">15</div>
          </div>
          <div className="qualifications-grid mt-3">
            {qualifications.map((qual, index) => (
              <div key={index} className="stat-card">
                <div className="stat-label">{qual.title}</div>
                <div className="stat-value">{qual.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-3">
        <div className="card-header">
          <h3 className="card-title">Total Student Strength (Year-wise)</h3>
        </div>
        <div className="card-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>Program Level</th>
                <th>Program Name</th>
                <th>Year of Study</th>
                <th>No. of Students</th>
              </tr>
            </thead>
            <tbody>
              {studentStrength.map((student, index) => (
                <tr key={index}>
                  <td>{student.level}</td>
                  <td>{student.program}</td>
                  <td>{student.year}</td>
                  <td>{student.students}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
