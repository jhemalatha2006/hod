export default function Dashboard() {
  const summaryCards = [
    { title: "Courses Handling", value: 3 },
    { title: "Today's Classes", value: 2 },
    { title: "Pending Attendance", value: 1 },
    { title: "Pending Internal Marks", value: 2 },
  ]

  const timetableData = [
    { time: "9:00 AM – 10:00 AM", monday: "Data Structures", tuesday: "Algorithms", wednesday: "Data Structures", thursday: "Algorithms", friday: "Data Structures" },
    { time: "10:00 AM – 11:00 AM", monday: "Algorithms", tuesday: "Data Structures", wednesday: "Algorithms", thursday: "Data Structures", friday: "Algorithms" },
    { time: "11:00 AM – 12:00 PM", monday: "Operating Systems", tuesday: "Computer Networks", wednesday: "Operating Systems", thursday: "Computer Networks", friday: "Operating Systems" },
    { time: "12:00 PM – 1:00 PM", monday: "Computer Networks", tuesday: "Operating Systems", wednesday: "Computer Networks", thursday: "Operating Systems", friday: "Computer Networks" },
    { time: "1:00 PM – 2:00 PM", monday: "Lunch Break", tuesday: "Lunch Break", wednesday: "Lunch Break", thursday: "Lunch Break", friday: "Lunch Break" },
    { time: "2:00 PM – 3:00 PM", monday: "Database Systems", tuesday: "Software Engineering", wednesday: "Database Systems", thursday: "Software Engineering", friday: "Database Systems" },
  ]

  const subjectsData = [
    { sno: 1, code: "CS101", name: "Introduction to Programming", semBranchSec: "1st / CSE / A", hours: 3 },
    { sno: 2, code: "CS201", name: "Data Structures", semBranchSec: "2nd / CSE / B", hours: 4 },
    { sno: 3, code: "CS301", name: "Algorithms", semBranchSec: "3rd / CSE / C", hours: 4 },
    { sno: 4, code: "CS401", name: "Operating Systems", semBranchSec: "4th / CSE / D", hours: 3 },
  ]

  return (
    <div className="dashboard-container">
      {/* Page Heading */}
      <h1 className="dashboard-title">HOD Dashboard</h1>

      {/* Academic Summary Section */}
      <div className="academic-summary">
        <h2 className="academic-subtitle">Academic</h2>
        <div className="summary-cards">
          {summaryCards.map((card, index) => (
            <div key={index} className="summary-card">
              <div className="card-title">{card.title}</div>
              <div className="card-value">{card.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Timetable Section */}
      <div className="timetable-section">
        <h2 className="section-title">Timetable</h2>
        <div className="table-wrapper">
          <table className="timetable-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Monday</th>
                <th>Tuesday</th>
                <th>Wednesday</th>
                <th>Thursday</th>
                <th>Friday</th>
              </tr>
            </thead>
            <tbody>
              {timetableData.map((row, index) => (
                <tr key={index}>
                  <td>{row.time}</td>
                  <td className={row.monday === "Lunch Break" ? "lunch-break" : "subject-link"}>{row.monday}</td>
                  <td className={row.tuesday === "Lunch Break" ? "lunch-break" : "subject-link"}>{row.tuesday}</td>
                  <td className={row.wednesday === "Lunch Break" ? "lunch-break" : "subject-link"}>{row.wednesday}</td>
                  <td className={row.thursday === "Lunch Break" ? "lunch-break" : "subject-link"}>{row.thursday}</td>
                  <td className={row.friday === "Lunch Break" ? "lunch-break" : "subject-link"}>{row.friday}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Subjects Section */}
      <div className="subjects-section">
        <h2 className="section-title">Subjects</h2>
        <div className="table-wrapper">
          <table className="subjects-table">
            <thead>
              <tr>
                <th>S. No</th>
                <th>Subject Code</th>
                <th>Name</th>
                <th>Sem/Branch/Sec</th>
                <th>Hours</th>
              </tr>
            </thead>
            <tbody>
              {subjectsData.map((subject, index) => (
                <tr key={index}>
                  <td>{subject.sno}</td>
                  <td className="subject-link">{subject.code}</td>
                  <td className="subject-link">{subject.name}</td>
                  <td>{subject.semBranchSec}</td>
                  <td>{subject.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
