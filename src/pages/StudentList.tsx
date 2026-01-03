"use client"

import { useState } from "react"

export default function StudentList({ selectedData, setActivePage }) {
  const [selectedCourse, setSelectedCourse] = useState("all")

  // Mock student data based on selectedData
  const generateStudents = (data) => {
    const students = []
    for (let i = 1; i <= 15; i++) {
      students.push({
        uniqueId: `STU${String(i).padStart(3, '0')}`,
        registerNo: `REG${String(i).padStart(3, '0')}`,
        name: `Student ${i}`,
        department: data.program,
        section: data.section,
        attendancePercentage: Math.floor(Math.random() * 40) + 60, // 60-99%
        course: ["CS101", "CS102", "CS103"][Math.floor(Math.random() * 3)]
      })
    }
    return students
  }

  const students = selectedData ? generateStudents(selectedData) : []

  const filteredStudents = selectedCourse === "all" ? students : students.filter(s => s.course === selectedCourse)

  const getBadgeClass = (percentage) => {
    if (percentage >= 90) return "badge-success"
    if (percentage >= 75) return "badge-warning"
    return "badge-danger"
  }

  return (
    <div>
      <div className="page-header">
        <button onClick={() => setActivePage("student-management")} className="back-btn">Back</button>
        <h1 className="page-title">Students in {selectedData ? `${selectedData.program} ${selectedData.year} ${selectedData.section}` : "Selected Group"}</h1>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="filter-section">
            <label htmlFor="course-filter">Filter by Course:</label>
            <select id="course-filter" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
              <option value="all">All Courses</option>
              <option value="CS101">CS101</option>
              <option value="CS102">CS102</option>
              <option value="CS103">CS103</option>
            </select>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Unique ID</th>
                <th>Register No.</th>
                <th>Name</th>
                <th>Department</th>
                <th>Section</th>
                <th>Attendance Percentage</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={index}>
                  <td>{student.uniqueId}</td>
                  <td>{student.registerNo}</td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.section}</td>
                  <td>
                    <span className={`badge ${getBadgeClass(student.attendancePercentage)}`}>
                      {student.attendancePercentage}%
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-primary">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
