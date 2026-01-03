"use client"

import { useState, useMemo } from "react"

export default function CourseOffered() {
  const [filters, setFilters] = useState({
    semesterType: "",
    semesterNumber: "",
    program: "",
    section: "",
    courseType: "",
  })

  const courses = [
    {
      program: "Computer Science",
      degree: "B.Tech",
      sem: 3,
      section: "A",
      code: "CS101",
      title: "Introduction to Programming",
      type: "Theory",
      credit: 3,
      faculty: "Dr. Vikram Patel",
    },
    {
      program: "Computer Science",
      degree: "B.Tech",
      sem: 3,
      section: "B",
      code: "CS101",
      title: "Introduction to Programming",
      type: "Practical",
      credit: 3,
      faculty: "Dr. Vikram Patel",
    },
    {
      program: "Electrical Engineering",
      degree: "B.Tech",
      sem: 3,
      section: "A",
      code: "EE201",
      title: "Circuit Analysis",
      type: "Theory",
      credit: 4,
      faculty: "Dr. Priya Verma",
    },
    {
      program: "Mechanical Engineering",
      degree: "B.Tech",
      sem: 3,
      section: "A",
      code: "ME301",
      title: "Thermodynamics",
      type: "Practical",
      credit: 4,
      faculty: "Dr. Rohan Kapoor",
    },
    {
      program: "Civil Engineering",
      degree: "B.Tech",
      sem: 3,
      section: "A",
      code: "CE401",
      title: "Structural Mechanics",
      type: "Theory",
      credit: 4,
      faculty: "Dr. Neha Singh",
    },
    {
      program: "Computer Science",
      degree: "M.Tech",
      sem: 1,
      section: "A",
      code: "CS501",
      title: "Advanced Algorithms",
      type: "Theory",
      credit: 3,
      faculty: "Dr. Vikram Patel",
    },
    {
      program: "Electrical Engineering",
      degree: "M.Tech",
      sem: 1,
      section: "A",
      code: "EE601",
      title: "Power Systems",
      type: "Practical",
      credit: 4,
      faculty: "Dr. Priya Verma",
    },
    {
      program: "Mechanical Engineering",
      degree: "M.Tech",
      sem: 1,
      section: "A",
      code: "ME701",
      title: "Advanced Manufacturing",
      type: "Theory",
      credit: 4,
      faculty: "Dr. Rohan Kapoor",
    },
    {
      program: "Civil Engineering",
      degree: "M.Tech",
      sem: 1,
      section: "A",
      code: "CE801",
      title: "Advanced Structural Analysis",
      type: "Practical",
      credit: 4,
      faculty: "Dr. Neha Singh",
    },
    {
      program: "Computer Science",
      degree: "B.Tech",
      sem: 1,
      section: "C",
      code: "CS101",
      title: "Introduction to Programming",
      type: "Theory",
      credit: 3,
      faculty: "Dr. Vikram Patel",
    },
  ]

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      if (filters.semesterType && filters.semesterType !== (course.sem % 2 === 0 ? "even" : "odd")) return false
      if (filters.semesterNumber && parseInt(filters.semesterNumber) !== course.sem) return false
      if (filters.program && filters.program !== course.program) return false
      if (filters.section && filters.section !== course.section) return false
      if (filters.courseType && filters.courseType !== course.type.toLowerCase()) return false
      return true
    })
  }, [courses, filters])

  const handleResetFilters = () => {
    setFilters({
      semesterType: "",
      semesterNumber: "",
      program: "",
      section: "",
      courseType: "",
    })
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Course – Current Semester</h1>
        <p className="page-subtitle">Manage and view course details for the active semester.</p>
      </div>

      <div className="filters-section">
        <div className="filters-header">
          <span>🔍</span>
          <span>Filters</span>
        </div>
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Semester Type</label>
            <select
              className="filter-select"
              value={filters.semesterType}
              onChange={(e) => setFilters({ ...filters, semesterType: e.target.value })}
            >
              <option value="">Select Semester Type</option>
              <option value="odd">Odd</option>
              <option value="even">Even</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Semester Number</label>
            <select
              className="filter-select"
              value={filters.semesterNumber}
              onChange={(e) => setFilters({ ...filters, semesterNumber: e.target.value })}
            >
              <option value="">Select Semester Number</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Program</label>
            <select
              className="filter-select"
              value={filters.program}
              onChange={(e) => setFilters({ ...filters, program: e.target.value })}
            >
              <option value="">Select Program</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Section</label>
            <select
              className="filter-select"
              value={filters.section}
              onChange={(e) => setFilters({ ...filters, section: e.target.value })}
            >
              <option value="">Select Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Course Type</label>
            <select
              className="filter-select"
              value={filters.courseType}
              onChange={(e) => setFilters({ ...filters, courseType: e.target.value })}
            >
              <option value="">Select Course Type</option>
              <option value="theory">Theory</option>
              <option value="practical">Practical</option>
            </select>
          </div>
        </div>
        <button className="reset-filters-btn" onClick={handleResetFilters}>
          <span>↻</span>
          <span>Reset Filters</span>
        </button>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">Course List</h2>
          <div className="table-search">
            <input type="text" placeholder="Search courses..." className="table-search-input" />
          </div>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>PROGRAM</th>
                <th>DEGREE</th>
                <th>SEMESTER</th>
                <th>SECTION</th>
                <th>CODE</th>
                <th>COURSE TITLE</th>
                <th>TYPE</th>
                <th>CREDIT</th>
                <th>ASSIGNED FACULTY</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course, index) => (
                <tr key={index}>
                  <td className="text-blue-600 cursor-pointer">{course.program}</td>
                  <td className="text-blue-600 cursor-pointer">{course.degree}</td>
                  <td>{course.sem}</td>
                  <td>{course.section}</td>
                  <td className="text-blue-600 cursor-pointer">{course.code}</td>
                  <td>{course.title}</td>
                  <td>
                    <span className={`badge ${course.type === "Theory" ? "badge-theory" : "badge-practical"}`}>
                      {course.type}
                    </span>
                  </td>
                  <td>{course.credit}</td>
                  <td>{course.faculty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
