"use client"

import { useState } from "react"

interface Mentee {
  name: string
  registerNo: string
  yearSection: string
  sessionHistory: string[]
  sessionNotes: string[]
}

interface MentorData {
  facultyName: string
  mentees: Mentee[]
}

interface MentorDetailsProps {
  selectedData: MentorData | null
}

export default function MentorDetails({ selectedData, setActivePage }: MentorDetailsProps) {
  const mentorData = selectedData

  if (!mentorData) {
    return <div>Loading...</div>
  }

  const handleDownload = () => {
    // Placeholder for download functionality
    alert("Download functionality to be implemented")
  }

  const handleBack = () => {
    setActivePage("mentor-mentee")
  }

  return (
    <div className="mentor-details-container">
      {/* Back Button */}
      <div className="back-button-container">
        <button className="back-btn" onClick={handleBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to Mentor-Mentee
        </button>
      </div>

      {/* Page Title */}
      <h1 className="page-title">Mentor Details - {mentorData.facultyName}</h1>

      {/* Download Icon */}
      <div className="utility-actions">
        <button className="download-btn" onClick={handleDownload}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 10V16M12 16L9 13M12 16L15 13M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H14L19 8V19C19 20.1046 18.1046 21 17 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Mentor-Mentee Details Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mentee Name</th>
              <th>Register No</th>
              <th>Year/Section</th>
              <th>Session History</th>
              <th>Session Notes</th>
            </tr>
          </thead>
          <tbody>
            {mentorData.mentees.map((mentee, index) => (
              <tr key={index}>
                <td>{mentee.name}</td>
                <td>{mentee.registerNo}</td>
                <td>{mentee.yearSection}</td>
                <td>
                  {mentee.sessionHistory.map((date, idx) => (
                    <div key={idx}>{date}</div>
                  ))}
                </td>
                <td>
                  {mentee.sessionNotes.map((note, idx) => (
                    <div key={idx}>{note}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
