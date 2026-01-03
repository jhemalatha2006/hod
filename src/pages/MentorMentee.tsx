"use client"

import { useState } from "react"

interface MentorMenteeProps {
  setActivePage: (page: string) => void
  setSelectedData: (data: any) => void
}

export default function MentorMentee({ setActivePage, setSelectedData }: MentorMenteeProps) {
  const [selectedFaculty, setSelectedFaculty] = useState("")
  const [selectedSemester, setSelectedSemester] = useState("")

  const mentorMenteeData = [
    {
      facultyName: "Dr. Eleanor Bennett",
      mentees: 15,
      lastSessionDate: "2024-07-20",
      sessionsHeld: 12,
      averageFrequency: "Weekly",
      status: "Active"
    },
    {
      facultyName: "Dr. Samuel Carter",
      mentees: 12,
      lastSessionDate: "2024-07-15",
      sessionsHeld: 10,
      averageFrequency: "Bi-weekly",
      status: "Active"
    },
    {
      facultyName: "Dr. Olivia Davis",
      mentees: 18,
      lastSessionDate: "2024-07-22",
      sessionsHeld: 15,
      averageFrequency: "Weekly",
      status: "Active"
    },
    {
      facultyName: "Dr. Ethan Foster",
      mentees: 10,
      lastSessionDate: "2024-07-18",
      sessionsHeld: 8,
      averageFrequency: "Monthly",
      status: "Inactive"
    },
    {
      facultyName: "Dr. Sophia Green",
      mentees: 14,
      lastSessionDate: "2024-07-25",
      sessionsHeld: 11,
      averageFrequency: "Weekly",
      status: "Active"
    }
  ]

  const [filteredData, setFilteredData] = useState(mentorMenteeData)

  const handleApplyFilters = () => {
    if (selectedFaculty) {
      const filtered = mentorMenteeData.filter(item =>
        item.facultyName.toLowerCase().includes(selectedFaculty.toLowerCase())
      )
      setFilteredData(filtered)
    } else {
      setFilteredData(mentorMenteeData)
    }
  }

  const handleRowClick = (item: any) => {
    // Mock data for mentor details
    const mentorDetails = {
      facultyName: item.facultyName,
      mentees: [
        {
          name: "Liam Harper",
          registerNo: "2021A1001",
          yearSection: "3rd Year / A",
          sessionHistory: ["2024-03-15", "2024-04-25", "2024-04-30"],
          sessionNotes: ["Discussed career goals", "Addressing resources", "Career opportunities"]
        },
        {
          name: "Sophia Hayes",
          registerNo: "2021B2002",
          yearSection: "2nd Year / B",
          sessionHistory: ["2024-03-20", "2024-04-10"],
          sessionNotes: ["Academic performance review", "Study techniques"]
        },
        {
          name: "Noah Carter",
          registerNo: "2022A1003",
          yearSection: "1st Year / A",
          sessionHistory: ["2024-03-25", "2024-04-15", "2024-05-01"],
          sessionNotes: ["Orientation session", "Time management", "Peer interaction"]
        },
        {
          name: "Ava Morgan",
          registerNo: "2022B1004",
          yearSection: "1st Year / B",
          sessionHistory: ["2024-03-30", "2024-04-20"],
          sessionNotes: ["Personal development", "Goal setting"]
        },
        {
          name: "Ethan Clark",
          registerNo: "2023A1005",
          yearSection: "1st Year / A",
          sessionHistory: ["2024-04-05", "2024-04-25"],
          sessionNotes: ["Academic challenges", "Support resources"]
        }
      ]
    }
    setSelectedData(mentorDetails)
    setActivePage("mentor-details")
  }

  const facultyOptions = [
    "Dr. Eleanor Bennett",
    "Dr. Samuel Carter",
    "Dr. Olivia Davis",
    "Dr. Ethan Foster",
    "Dr. Sophia Green"
  ]

  const semesterOptions = [
    "1st Semester",
    "2nd Semester",
    "3rd Semester",
    "4th Semester",
    "5th Semester",
    "6th Semester",
    "7th Semester",
    "8th Semester"
  ]

  return (
    <div className="mentor-mentee-container">
      {/* Page Title */}
      <h1 className="page-title">Mentor-Mentee Record.</h1>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Select Faculty</label>
            <select
              className="filter-select"
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
            >
              <option value="">All Faculty</option>
              {facultyOptions.map((faculty, index) => (
                <option key={index} value={faculty}>{faculty}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Select Semester</label>
            <select
              className="filter-select"
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
            >
              <option value="">All Semesters</option>
              {semesterOptions.map((semester, index) => (
                <option key={index} value={semester}>{semester}</option>
              ))}
            </select>
          </div>
        </div>
        <button className="generate-btn" onClick={handleApplyFilters}>
          Apply
        </button>
      </div>

      {/* Mentor-Mentee Summary Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Faculty Name</th>
              <th>No. of Mentees</th>
              <th>Last Session Date</th>
              <th>No. of Sessions Held</th>
              <th>Average Frequency</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <tr key={index} onClick={() => handleRowClick(item)} style={{ cursor: 'pointer' }}>
                <td>{item.facultyName}</td>
                <td>{item.mentees}</td>
                <td>{item.lastSessionDate}</td>
                <td>{item.sessionsHeld}</td>
                <td>{item.averageFrequency}</td>
                <td>
                  <span className={`badge ${item.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
