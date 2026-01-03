"use client"

import { useState } from "react"

export default function StudentManagement({ setActivePage, setSelectedData }) {
  const [activeTab, setActiveTab] = useState("attendance")

  const attendanceData = [
    { level: "UG", program: "B.Tech CSE", year: "1st Year", section: "A", attendance_percentage: 87 },
    { level: "UG", program: "B.Tech CSE", year: "2nd Year", section: "A", attendance_percentage: 98 },
    { level: "UG", program: "B.Tech CSE", year: "3rd Year", section: "A", attendance_percentage: 67 },
    { level: "UG", program: "B.Tech CSE", year: "4th Year", section: "A", attendance_percentage: 87 },
    { level: "PG", program: "M.Tech Cyber Security", year: "1st Year", section: "A", attendance_percentage: 89 },
    { level: "PG", program: "M.Tech Cyber Security", year: "2nd Year", section: "A", attendance_percentage: 67 },
  ]

  const marksData = [
    { level: "UG", program: "B.Tech CSE", year: "1st Year", section: "A", ca1_pass: 87, ca2_pass: 87, modal_pass: 87 },
    { level: "UG", program: "B.Tech CSE", year: "2nd Year", section: "A", ca1_pass: 98, ca2_pass: 98, modal_pass: 98 },
    { level: "UG", program: "B.Tech CSE", year: "3rd Year", section: "A", ca1_pass: 67, ca2_pass: 67, modal_pass: 67 },
    { level: "UG", program: "B.Tech CSE", year: "4th Year", section: "A", ca1_pass: 87, ca2_pass: 87, modal_pass: 87 },
    { level: "PG", program: "M.Tech Cyber Security", year: "1st Year", section: "A", ca1_pass: 89, ca2_pass: 89, modal_pass: 89 },
    { level: "PG", program: "M.Tech Cyber Security", year: "2nd Year", section: "A", ca1_pass: 67, ca2_pass: 67, modal_pass: 67 },
  ]



  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Student Management</h1>
      </div>



      <div className="tabs">
        <div className={`tab ${activeTab === "attendance" ? "active" : ""}`} onClick={() => setActiveTab("attendance")}>
          Attendance Details
        </div>
        <div className={`tab ${activeTab === "marks" ? "active" : ""}`} onClick={() => setActiveTab("marks")}>
          Mark Details
        </div>
      </div>

      {activeTab === "attendance" && (
        <div className="card">
          <div className="card-body">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Program Level</th>
                  <th>Program Name</th>
                  <th>Year of Study</th>
                  <th>Section</th>
                  <th>Attendance Percentage</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((item, index) => (
                  <tr key={index} onClick={() => { setActivePage("student-list"); setSelectedData(item); }} style={{ cursor: "pointer" }}>
                    <td>{item.level}</td>
                    <td>{item.program}</td>
                    <td>{item.year}</td>
                    <td>{item.section}</td>
                    <td>{item.attendance_percentage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "marks" && (
        <div className="card">
          <div className="card-body">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Program Level</th>
                  <th>Program Name</th>
                  <th>Year of Study</th>
                  <th>Section</th>
                  <th>CA-1 Pass Percentage</th>
                  <th>CA-2 Pass Percentage</th>
                  <th>Modal Pass Percentage</th>
                </tr>
              </thead>
              <tbody>
                {marksData.map((item, index) => (
                  <tr key={index} onClick={() => { setActivePage("mark-details"); setSelectedData(item); }} style={{ cursor: "pointer" }}>
                    <td>{item.level}</td>
                    <td className="program-link">{item.program}</td>
                    <td>{item.year}</td>
                    <td>{item.section}</td>
                    <td>{item.ca1_pass}</td>
                    <td>{item.ca2_pass}</td>
                    <td>{item.modal_pass}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}


    </div>
  )
}
