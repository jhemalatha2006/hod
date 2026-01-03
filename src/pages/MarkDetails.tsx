"use client"

export default function MarkDetails({ selectedData, setActivePage }) {
  const studentMarksData = [
    { uniqueId: 12345, registerNo: "REG2023001", name: "Sophia Clark", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12346, registerNo: "REG2023002", name: "Ethan Bennett", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12347, registerNo: "REG2023003", name: "Olivia Harper", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12348, registerNo: "REG2023004", name: "Liam Foster", department: "Civil Engineering", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12349, registerNo: "REG2023005", name: "Ava Reynolds", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12350, registerNo: "REG2023006", name: "Noah Carter", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12351, registerNo: "REG2023007", name: "Isabella Hayes", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12352, registerNo: "REG2023008", name: "Jackson Murphy", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12353, registerNo: "REG2023009", name: "Mia Collins", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
    { uniqueId: 12354, registerNo: "REG2023010", name: "Aiden Stewart", department: "Computer Science", section: "B", ca1: 78, ca2: 78, moMark: 78 },
  ]

  return (
    <div>
      <div className="page-header">
        <button onClick={() => setActivePage("student-management")} className="back-btn">Back</button>
        <h1 className="page-title">Mark Details</h1>
      </div>

      <div className="filters-section">
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Course</label>
            <select className="filter-select">
              <option>Course</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>Unique ID</th>
                <th>Register No.</th>
                <th>Name</th>
                <th>Department</th>
                <th>Section</th>
                <th>CA-1 Mark Percentage</th>
                <th>CA-2 Mark Percentage</th>
                <th>MoMark Percentage</th>
              </tr>
            </thead>
            <tbody>
              {studentMarksData.map((student, index) => (
                <tr key={index}>
                  <td>{student.uniqueId}</td>
                  <td>{student.registerNo}</td>
                  <td>{student.name}</td>
                  <td className="program-link">{student.department}</td>
                  <td>{student.section}</td>
                  <td><span className="badge badge-theory">{student.ca1}</span></td>
                  <td><span className="badge badge-theory">{student.ca2}</span></td>
                  <td><span className="badge badge-theory">{student.moMark}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
