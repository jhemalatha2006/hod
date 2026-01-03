export default function TimeTable({ setActivePage }) {
  const timetableData = [
    { time: "9:00 AM–10:00 AM", monday: "Data Structures", tuesday: "Algorithms", wednesday: "Operating Systems", thursday: "Computer Networks", friday: "Software Engineering" },
    { time: "10:00 AM–11:00 AM", monday: "Algorithms", tuesday: "Operating Systems", wednesday: "Computer Networks", thursday: "Software Engineering", friday: "Data Structures" },
    { time: "11:00 AM–12:00 PM", monday: "Operating Systems", tuesday: "Computer Networks", wednesday: "Software Engineering", thursday: "Data Structures", friday: "Algorithms" },
    { time: "12:00 PM–1:00 PM", monday: "Computer Networks", tuesday: "Software Engineering", wednesday: "Data Structures", thursday: "Algorithms", friday: "Operating Systems" },
    { time: "1:00 PM–2:00 PM", monday: "Lunch Break", tuesday: "Lunch Break", wednesday: "Lunch Break", thursday: "Lunch Break", friday: "Lunch Break" },
    { time: "2:00 PM–3:00 PM", monday: "Software Engineering", tuesday: "Data Structures", wednesday: "Algorithms", thursday: "Operating Systems", friday: "Computer Networks" },
  ]

  const subjectsData = [
    { sno: 1, code: "CS101", name: "Introduction to Programming", hours: 3 },
    { sno: 2, code: "CS201", name: "Data Structures", hours: 4 },
    { sno: 3, code: "CS301", name: "Algorithms", hours: 4 },
    { sno: 4, code: "CS401", name: "Operating Systems", hours: 3 },
  ]

  return (
    <div className="timetable-container">
      {/* Timetable Section */}
      <div className="timetable-section">
        <div className="card">
          <div className="card-header">
            <div className="table-header">
              <h2 className="section-title">Timetable</h2>
              <button className="add-btn" onClick={() => setActivePage('create-time-table')}>ADD</button>
            </div>
          </div>
          <div className="card-body">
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
                    <td>
                      {row.monday === "Lunch Break" ? (
                        <span className="lunch-break">{row.monday}</span>
                      ) : (
                        <a href="#" className="subject-link">{row.monday}</a>
                      )}
                    </td>
                    <td>
                      {row.tuesday === "Lunch Break" ? (
                        <span className="lunch-break">{row.tuesday}</span>
                      ) : (
                        <a href="#" className="subject-link">{row.tuesday}</a>
                      )}
                    </td>
                    <td>
                      {row.wednesday === "Lunch Break" ? (
                        <span className="lunch-break">{row.wednesday}</span>
                      ) : (
                        <a href="#" className="subject-link">{row.wednesday}</a>
                      )}
                    </td>
                    <td>
                      {row.thursday === "Lunch Break" ? (
                        <span className="lunch-break">{row.thursday}</span>
                      ) : (
                        <a href="#" className="subject-link">{row.thursday}</a>
                      )}
                    </td>
                    <td>
                      {row.friday === "Lunch Break" ? (
                        <span className="lunch-break">{row.friday}</span>
                      ) : (
                        <a href="#" className="subject-link">{row.friday}</a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Subjects Section */}
      <div className="subjects-section">
        <div className="card">
          <div className="card-header">
            <h2 className="section-title">Subjects</h2>
          </div>
          <div className="card-body">
            <table className="subjects-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Subject Code</th>
                  <th>Name</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {subjectsData.map((subject) => (
                  <tr key={subject.sno}>
                    <td>{subject.sno}</td>
                    <td>{subject.code}</td>
                    <td>{subject.name}</td>
                    <td>{subject.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
