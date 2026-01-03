import React, { useState } from 'react';

export default function CreateTimeTable({ setActivePage }) {
  const [program, setProgram] = useState('');
  const [degree, setDegree] = useState('');
  const [semester, setSemester] = useState('');
  const [section, setSection] = useState('');

  const timetableData = [
    { day: 'Monday', periods: ['Subject A\nProf. Smith\nRoom 101\nTheory', 'Subject B\nDr. Jones\nRoom 102\nLab', 'Subject C\nProf. Brown\nRoom 103\nTutorial', 'Lunch Break', 'Subject D\nDr. White\nRoom 104\nTheory', 'Subject E\nProf. Green\nRoom 105\nLab', 'Subject F\nDr. Black\nRoom 106\nTutorial', 'Subject G\nProf. Blue\nRoom 107\nTheory'] },
    { day: 'Tuesday', periods: ['Subject H\nProf. Smith\nRoom 101\nTheory', 'Subject I\nDr. Jones\nRoom 102\nLab', 'Subject J\nProf. Brown\nRoom 103\nTutorial', 'Lunch Break', 'Subject K\nDr. White\nRoom 104\nTheory', 'Subject L\nProf. Green\nRoom 105\nLab', 'Subject M\nDr. Black\nRoom 106\nTutorial', 'Subject N\nProf. Blue\nRoom 107\nTheory'] },
    { day: 'Wednesday', periods: ['Subject O\nProf. Smith\nRoom 101\nTheory', 'Subject P\nDr. Jones\nRoom 102\nLab', 'Subject Q\nProf. Brown\nRoom 103\nTutorial', 'Lunch Break', 'Subject R\nDr. White\nRoom 104\nTheory', 'Subject S\nProf. Green\nRoom 105\nLab', 'Subject T\nDr. Black\nRoom 106\nTutorial', 'Subject U\nProf. Blue\nRoom 107\nTheory'] },
    { day: 'Thursday', periods: ['Subject V\nProf. Smith\nRoom 101\nTheory', 'Subject W\nDr. Jones\nRoom 102\nLab', 'Subject X\nProf. Brown\nRoom 103\nTutorial', 'Lunch Break', 'Subject Y\nDr. White\nRoom 104\nTheory', 'Subject Z\nProf. Green\nRoom 105\nLab', 'Subject AA\nDr. Black\nRoom 106\nTutorial', 'Subject BB\nProf. Blue\nRoom 107\nTheory'] },
    { day: 'Friday', periods: ['Subject CC\nProf. Smith\nRoom 101\nTheory', 'Subject DD\nDr. Jones\nRoom 102\nLab', 'Subject EE\nProf. Brown\nRoom 103\nTutorial', 'Lunch Break', 'Subject FF\nDr. White\nRoom 104\nTheory', 'Subject GG\nProf. Green\nRoom 105\nLab', 'Subject HH\nDr. Black\nRoom 106\nTutorial', 'Subject II\nProf. Blue\nRoom 107\nTheory'] },
  ];

  const facultyData = [
    { name: 'Prof. Smith', subjects: 'Subject A, Subject H, Subject O, Subject V, Subject CC', hours: 20, status: 'Balanced' },
    { name: 'Dr. Jones', subjects: 'Subject B, Subject I, Subject P, Subject W, Subject DD', hours: 25, status: 'Overloaded' },
    { name: 'Prof. Brown', subjects: 'Subject C, Subject J, Subject Q, Subject X, Subject EE', hours: 15, status: 'Underloaded' },
    { name: 'Dr. White', subjects: 'Subject D, Subject K, Subject R, Subject Y, Subject FF', hours: 22, status: 'Balanced' },
    { name: 'Prof. Green', subjects: 'Subject E, Subject L, Subject S, Subject Z, Subject GG', hours: 18, status: 'Balanced' },
  ];

  const handleGenerateGrid = () => {
    // Logic to generate grid based on filters
    console.log('Generating grid for:', { program, degree, semester, section });
  };

  const handleSaveTimetable = () => {
    // Logic to save timetable
    console.log('Saving timetable');
  };

  const handleExportTimetable = () => {
    // Logic to export timetable
    console.log('Exporting timetable');
  };

  return (
    <div className="create-timetable-container">
      <div className="page-header">
        <button className="back-btn" onClick={() => setActivePage('time-table')}>← Back</button>
        <h1 className="page-title">Timetable & Class Allocation</h1>
      </div>

      {/* Class Filters Section */}
      <div className="filters-section">
        <h2 className="filters-header">Class Filters</h2>
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Select Program</label>
            <select className="filter-select" value={program} onChange={(e) => setProgram(e.target.value)}>
              <option value="">Select Program</option>
              <option value="B.Tech">B.Tech</option>
              <option value="M.Tech">M.Tech</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Select Degree</label>
            <select className="filter-select" value={degree} onChange={(e) => setDegree(e.target.value)}>
              <option value="">Select Degree</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Select Semester</label>
            <select className="filter-select" value={semester} onChange={(e) => setSemester(e.target.value)}>
              <option value="">Select Semester</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Select Section</label>
            <select className="filter-select" value={section} onChange={(e) => setSection(e.target.value)}>
              <option value="">Select Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
          </div>
        </div>
        <button className="generate-btn" onClick={handleGenerateGrid}>Generate Grid</button>
      </div>

      {/* Timetable Grid View Section */}
      <div className="timetable-grid-section">
        <h2 className="section-title">Timetable Grid View</h2>
        <div className="table-container">
          <table className="timetable-grid-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Period 1<br/>9:00 AM–10:00 AM</th>
                <th>Period 2<br/>10:00 AM–11:00 AM</th>
                <th>Period 3<br/>11:00 AM–12:00 PM</th>
                <th>Period 4<br/>12:00 PM–1:00 PM</th>
                <th>Period 5<br/>1:00 PM–2:00 PM</th>
                <th>Period 6<br/>2:00 PM–3:00 PM</th>
                <th>Period 7<br/>3:00 PM–4:00 PM</th>
                <th>Period 8<br/>4:00 PM–5:00 PM</th>
              </tr>
            </thead>
            <tbody>
              {timetableData.map((row, index) => (
                <tr key={index}>
                  <td>{row.day}</td>
                  {row.periods.map((period, pIndex) => (
                    <td key={pIndex} className={period === 'Lunch Break' ? 'lunch-break' : ''}>
                      {period === 'Lunch Break' ? period : period.split('\n').map((line, lIndex) => (
                        <div key={lIndex}>{line}</div>
                      ))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Faculty Allocation Summary Section */}
      <div className="faculty-summary-section">
        <h2 className="section-title">Faculty Allocation Summary</h2>
        <div className="table-container">
          <table className="faculty-summary-table">
            <thead>
              <tr>
                <th>Faculty Name</th>
                <th>Assigned Subjects</th>
                <th>Total Weekly Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {facultyData.map((faculty, index) => (
                <tr key={index}>
                  <td>{faculty.name}</td>
                  <td>{faculty.subjects}</td>
                  <td>{faculty.hours}</td>
                  <td>
                    <span className={`status-badge ${faculty.status.toLowerCase()}`}>
                      {faculty.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bottom-actions">
        <button className="save-btn" onClick={handleSaveTimetable}>Save Timetable</button>
        <button className="export-btn" onClick={handleExportTimetable}>Export Timetable</button>
      </div>
    </div>
  );
}
