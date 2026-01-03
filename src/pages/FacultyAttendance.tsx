"use client"

import { useState } from "react"
import "../styles/faculty-attendance.css"

export default function FacultyAttendance() {
  const [activeTab, setActiveTab] = useState("daily")
  const [selectedDepartment, setSelectedDepartment] = useState("CSE")
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 6, 1)) // July 2025
  const [selectedDate, setSelectedDate] = useState(5)
  const [searchQuery, setSearchQuery] = useState("")

  // Sample daily attendance data
  const attendanceData = [
    {
      sno: 1,
      date: "01 Jul 2025",
      facultyName: "Dr. Priya Sharma",
      department: "CSE",
      status: "Present",
      inTime: "09:01 AM",
      outTime: "05:00 PM",
      remarks: "On time"
    },
    {
      sno: 2,
      date: "01 Jul 2025",
      facultyName: "Dr. Sharma",
      department: "CSE",
      status: "Present",
      inTime: "09:01 AM",
      outTime: "05:00 PM",
      remarks: "On time"
    },
    {
      sno: 3,
      date: "01 Jul 2025",
      facultyName: "Dr. Ramesh",
      department: "CSE",
      status: "Absent",
      inTime: "–",
      outTime: "–",
      remarks: "Sick Leave"
    },
    {
      sno: 4,
      date: "01 Jul 2025",
      facultyName: "Dr. Ganesh",
      department: "CSE",
      status: "Present",
      inTime: "09:15 AM",
      outTime: "05:00 PM",
      remarks: "Slightly Late"
    }
  ]

  // Sample monthly attendance data
  const monthlyAttendanceData = [
    {
      facultyName: "Dr. Eleanor Bennett",
      totalWorkingDays: 20,
      presentDays: 18,
      absentDays: 2,
      onDuty: 0,
      leavesDates: "1,6",
      attendancePercentage: 90
    },
    {
      facultyName: "Prof. Samuel Carter",
      totalWorkingDays: 20,
      presentDays: 19,
      absentDays: 1,
      onDuty: 0,
      leavesDates: "6",
      attendancePercentage: 95
    },
    {
      facultyName: "Dr. Olivia Davis",
      totalWorkingDays: 20,
      presentDays: 17,
      absentDays: 3,
      onDuty: 0,
      leavesDates: "5,7,9",
      attendancePercentage: 85
    },
    {
      facultyName: "Prof. Ethan Foster",
      totalWorkingDays: 20,
      presentDays: 20,
      absentDays: 0,
      onDuty: 0,
      leavesDates: "0",
      attendancePercentage: 100
    },
    {
      facultyName: "Dr. Grace Harper",
      totalWorkingDays: 20,
      presentDays: 16,
      absentDays: 4,
      onDuty: 0,
      leavesDates: "3,4,6",
      attendancePercentage: 80
    },
    {
      facultyName: "Prof. Isaac Ingram",
      totalWorkingDays: 20,
      presentDays: 19,
      absentDays: 1,
      onDuty: 0,
      leavesDates: "4",
      attendancePercentage: 95
    },
    {
      facultyName: "Dr. Sophia Jenkins",
      totalWorkingDays: 20,
      presentDays: 18,
      absentDays: 2,
      onDuty: 0,
      leavesDates: "3,8",
      attendancePercentage: 90
    },
    {
      facultyName: "Prof. Caleb King",
      totalWorkingDays: 20,
      presentDays: 17,
      absentDays: 3,
      onDuty: 0,
      leavesDates: "7,8,9",
      attendancePercentage: 85
    },
    {
      facultyName: "Dr. Lily Lewis",
      totalWorkingDays: 20,
      presentDays: 20,
      absentDays: 0,
      onDuty: 0,
      leavesDates: "0",
      attendancePercentage: 100
    },
    {
      facultyName: "Prof. Noah Morgan",
      totalWorkingDays: 20,
      presentDays: 16,
      absentDays: 4,
      onDuty: 0,
      leavesDates: "4,6,7,9",
      attendancePercentage: 80
    }
  ]

  const filteredData = attendanceData.filter(item =>
    item.facultyName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const changeMonth = (direction: number) => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(newMonth.getMonth() + direction)
    setCurrentMonth(newMonth)
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    return days
  }

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  return (
    <div className="faculty-attendance-container">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Faculty Attendance Report</h1>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "daily" ? "active" : ""}`}
            onClick={() => setActiveTab("daily")}
          >
            Daily Attendance
          </button>
          <button
            className={`tab ${activeTab === "monthly" ? "active" : ""}`}
            onClick={() => setActiveTab("monthly")}
          >
            Monthly Summary
          </button>
        </div>
      </div>

      {/* Filter Controls */}
      {activeTab === "daily" ? (
        <div className="filters-section">
          <div className="department-filter">
            <label className="filter-label">Department</label>
            <select
              className="department-select"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
            </select>
          </div>

          {/* Calendar */}
          <div className="calendar-section">
            <div className="calendar-header">
              <button className="month-nav" onClick={() => changeMonth(-1)}>
                ‹
              </button>
              <span className="month-year">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </span>
              <button className="month-nav" onClick={() => changeMonth(1)}>
                ›
              </button>
            </div>

            <div className="calendar-grid">
              <div className="day-headers">
                <div>S</div>
                <div>M</div>
                <div>T</div>
                <div>W</div>
                <div>T</div>
                <div>F</div>
                <div>S</div>
              </div>
              <div className="days-grid">
                {getDaysInMonth(currentMonth).map((day, index) => (
                  <div
                    key={index}
                    className={`day ${day === selectedDate ? "selected" : ""} ${day ? "active" : ""}`}
                    onClick={() => day && setSelectedDate(day)}
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button className="apply-filter-btn">
            Apply Filter
          </button>
        </div>
      ) : (
        <div className="filters-section">
          <div className="department-filter">
            <label className="filter-label">Department</label>
            <select
              className="department-select"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
            </select>
          </div>

          <div className="month-year-filter">
            <label className="filter-label">Month & Year</label>
            <select
              className="department-select"
              value={`${currentMonth.getMonth()}-${currentMonth.getFullYear()}`}
              onChange={(e) => {
                const [month, year] = e.target.value.split('-').map(Number)
                setCurrentMonth(new Date(year, month, 1))
              }}
            >
              <option value="6-2025">July 2025</option>
              <option value="7-2025">August 2025</option>
              <option value="8-2025">September 2025</option>
              <option value="9-2025">October 2025</option>
            </select>
          </div>

          <button className="apply-filter-btn">
            Apply Filter
          </button>
        </div>
      )}

      {/* Search - Only for Daily */}
      {activeTab === "daily" && (
        <div className="search-section">
          <div className="search-input-container">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 21L16.5 16.5M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search by Faculty Name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Attendance Table */}
      <div className="attendance-table-container">
        <div className="table-card">
          {activeTab === "daily" ? (
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Date</th>
                  <th>Faculty Name</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>In-Time</th>
                  <th>Out-Time</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((record) => (
                  <tr key={record.sno}>
                    <td>{record.sno}</td>
                    <td>{record.date}</td>
                    <td>{record.facultyName}</td>
                    <td>{record.department}</td>
                    <td>
                      <span className={`status-badge ${record.status.toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="time-cell">{record.inTime}</td>
                    <td className="time-cell">{record.outTime}</td>
                    <td>{record.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Faculty Name</th>
                  <th>Total Working Days</th>
                  <th>Present Days</th>
                  <th>Absent Days</th>
                  <th>On Duty</th>
                  <th>Leaves Dates</th>
                  <th>Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {monthlyAttendanceData.map((record, index) => (
                  <tr key={index}>
                    <td>{record.facultyName}</td>
                    <td>{record.totalWorkingDays}</td>
                    <td>{record.presentDays}</td>
                    <td>{record.absentDays}</td>
                    <td>{record.onDuty}</td>
                    <td>{record.leavesDates}</td>
                    <td>
                      <div className="attendance-percentage">
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${record.attendancePercentage}%` }}
                          ></div>
                        </div>
                        <span className="percentage-text">{record.attendancePercentage}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
