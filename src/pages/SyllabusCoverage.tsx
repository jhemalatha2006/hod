"use client"

import { useState } from "react"

export default function SyllabusCoverage() {
  const [selectedRow, setSelectedRow] = useState(0)

  const programOverview = [
    {
      program_level: "UG",
      program_name: "B.Tech CSE",
      year_of_study: "1st Year",
      section: "A",
    },
    {
      program_level: "UG",
      program_name: "B.Tech CSE",
      year_of_study: "2nd Year",
      section: "A",
    },
    {
      program_level: "UG",
      program_name: "B.Tech CSE",
      year_of_study: "3rd Year",
      section: "A",
    },
    {
      program_level: "UG",
      program_name: "B.Tech CSE",
      year_of_study: "4th Year",
      section: "A",
    },
    {
      program_level: "PG",
      program_name: "M.Tech Cyber Security",
      year_of_study: "1st Year",
      section: "A",
    },
    {
      program_level: "PG",
      program_name: "M.Tech Cyber Security",
      year_of_study: "2nd Year",
      section: "A",
    },
  ]

  const courseData = [
    {
      course_code: "CS101",
      course_name: "Introduction to Programming",
      topics: [
        { date: "2024-07-15", topic: "Introduction to Python" },
        { date: "2024-07-16", topic: "Data Types and Variables" },
        { date: "2024-07-17", topic: "Control Structures" },
      ],
    },
    {
      course_code: "MA101",
      course_name: "Calculus I",
      topics: [
        { date: "2024-07-15", topic: "Limits and Continuity" },
        { date: "2024-07-16", topic: "Derivatives" },
      ],
    },
    {
      course_code: "PH101",
      course_name: "Physics I",
      topics: [
        { date: "2024-07-15", topic: "Mechanics" },
        { date: "2024-07-16", topic: "Thermodynamics" },
      ],
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Syllabus Coverage Tracking
        </h1>
      </div>

      {/* Program Overview Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Program Overview</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Program Level</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Program Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Year of Study</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Section</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {programOverview.map((program, index) => (
                <tr
                  key={index}
                  className={`${
                    selectedRow === index ? "bg-blue-50" : "hover:bg-gray-50"
                  } cursor-pointer transition-colors`}
                  onClick={() => setSelectedRow(index)}
                >
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{program.program_level}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{program.program_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{program.year_of_study}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{program.section}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Course Sections */}
      {courseData.map((course, index) => (
        <div key={course.course_code} className={`${index > 0 ? "mt-8" : ""}`}>
          <div className="mb-6">
            <h3 className="text-lg md:text-xl font-bold text-gray-900">
              Course: {course.course_code} – {course.course_name}
            </h3>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h4 className="text-base font-semibold text-gray-900">Date / Topic Covered</h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 w-48">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Topic Covered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {course.topics.map((item, topicIndex) => (
                    <tr key={topicIndex} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{item.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{item.topic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
