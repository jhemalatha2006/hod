"use client"

import { useState } from "react"

export default function ClassSchedule() {
  const [programLevel, setProgramLevel] = useState("")
  const [degree, setDegree] = useState("")
  const [section, setSection] = useState("")

  const scheduleData = [
    {
      day: "Monday",
      periods: ["CS101 (Dr. A)", "MA102 (Prof. B)", "Free Hour", "PH103 (Dr. C)", "CS105 (Prof. D)", "Free Hour"]
    },
    {
      day: "Tuesday",
      periods: ["CS101 (Dr. A)", "MA102 (Prof. B)", "Free Hour", "PH103 (Dr. C)", "CS105 (Prof. D)", "Free Hour"]
    },
    {
      day: "Wednesday",
      periods: ["CS101 (Dr. A)", "MA102 (Prof. B)", "Free Hour", "PH103 (Dr. C)", "CS105 (Prof. D)", "Free Hour"]
    },
    {
      day: "Thursday",
      periods: ["CS101 (Dr. A)", "MA102 (Prof. B)", "Free Hour", "PH103 (Dr. C)", "CS105 (Prof. D)", "Free Hour"]
    },
    {
      day: "Friday",
      periods: ["CS101 (Dr. A)", "MA102 (Prof. B)", "Free Hour", "PH103 (Dr. C)", "CS105 (Prof. D)", "Free Hour"]
    },
    {
      day: "Saturday",
      periods: ["CS101 (Dr. A)", "MA102 (Prof. B)", "Free Hour", "PH103 (Dr. C)", "CS105 (Prof. D)", "Free Hour"]
    }
  ]

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Class Schedule</h1>
      </div>

      <div className="filters-section">
        <div className="filters-header">
          <span>🔽</span>
          <span>Filter Section</span>
        </div>
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Program Level</label>
            <select
              className="filter-select"
              value={programLevel}
              onChange={(e) => setProgramLevel(e.target.value)}
            >
              <option value="">Select Program Level</option>
              <option value="undergraduate">Undergraduate</option>
              <option value="postgraduate">Postgraduate</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Degree</label>
            <select
              className="filter-select"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
            >
              <option value="">Select Degree</option>
              <option value="btech">B.Tech</option>
              <option value="mtech">M.Tech</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Section</label>
            <select
              className="filter-select"
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="">Select Section</option>
              <option value="a">A</option>
              <option value="b">B</option>
              <option value="c">C</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">Class Schedule Table</h2>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Period 1</th>
                <th>Period 2</th>
                <th>Period 3</th>
                <th>Period 4</th>
                <th>Period 5</th>
                <th>Period 6</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((row, index) => (
                <tr key={index}>
                  <td>{row.day}</td>
                  {row.periods.map((period, periodIndex) => (
                    <td key={periodIndex}>{period}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
