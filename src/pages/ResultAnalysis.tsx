import { useState } from 'react'

interface ResultAnalysisProps {
  setActivePage: (page: string) => void
  setSelectedData: (data: any) => void
}

export default function ResultAnalysis({ setActivePage, setSelectedData }: ResultAnalysisProps) {
  const [filters, setFilters] = useState({
    program: '',
    degree: '',
    semester: '',
    section: '',
    examType: ''
  })

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  // Sample data - in real app this would come from API
  const resultData = [
    {
      program: 'UG-Computer Science',
      semester: '3',
      section: 'A',
      courseCode: 'CS101',
      passPercentage: '92%',
      averageMarks: '78',
      topperMarks: '95',
      failCount: '3'
    },
    {
      program: 'UG-Computer Science',
      semester: '3',
      section: 'A',
      courseCode: 'CS102',
      passPercentage: '92%',
      averageMarks: '78',
      topperMarks: '95',
      failCount: '3'
    },
    {
      program: 'UG-Computer Science',
      semester: '3',
      section: 'A',
      courseCode: 'CS103',
      passPercentage: '92%',
      averageMarks: '78',
      topperMarks: '95',
      failCount: '3'
    },
    {
      program: 'UG-Computer Science',
      semester: '3',
      section: 'A',
      courseCode: 'CS104',
      passPercentage: '92%',
      averageMarks: '78',
      topperMarks: '95',
      failCount: '3'
    },
    {
      program: 'UG-Computer Science',
      semester: '3',
      section: 'A',
      courseCode: 'CS105',
      passPercentage: '92%',
      averageMarks: '78',
      topperMarks: '95',
      failCount: '3'
    }
  ]

  return (
    <div className="result-analysis-container">
      {/* Page Title */}
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2">
          <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Result Analysis
        </h1>
        <p className="page-subtitle">
          Track and analyze exam performance across different programs and semesters.
        </p>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filters-row flex gap-4 flex-wrap">
          <div className="filter-pill">
            <select
              value={filters.program}
              onChange={(e) => handleFilterChange('program', e.target.value)}
              className="filter-select"
            >
              <option value="">Program</option>
              <option value="ug-cs">UG-Computer Science</option>
              <option value="pg-cs">PG-Computer Science</option>
            </select>
          </div>
          <div className="filter-pill">
            <select
              value={filters.degree}
              onChange={(e) => handleFilterChange('degree', e.target.value)}
              className="filter-select"
            >
              <option value="">Degree</option>
              <option value="btech">B.Tech</option>
              <option value="mtech">M.Tech</option>
            </select>
          </div>
          <div className="filter-pill">
            <select
              value={filters.semester}
              onChange={(e) => handleFilterChange('semester', e.target.value)}
              className="filter-select"
            >
              <option value="">Semester</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
          <div className="filter-pill">
            <select
              value={filters.section}
              onChange={(e) => handleFilterChange('section', e.target.value)}
              className="filter-select"
            >
              <option value="">Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>
          <div className="filter-pill">
            <select
              value={filters.examType}
              onChange={(e) => handleFilterChange('examType', e.target.value)}
              className="filter-select"
            >
              <option value="">Exam Type</option>
              <option value="ca1">CA-1</option>
              <option value="ca2">CA-2</option>
              <option value="final">Final</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="table-container">
        <div className="table-header">
          <h2 className="table-title">CA-1</h2>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Program</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Course Code</th>
                <th>Pass %</th>
                <th>Average Marks</th>
                <th>Topper Marks</th>
                <th>Fail Count</th>
              </tr>
            </thead>
            <tbody>
              {resultData.map((row, index) => (
                <tr
                  key={index}
                  onClick={() => {
                    setSelectedData(row);
                    setActivePage('internal-marks-report');
                  }}
                  className="cursor-pointer hover:bg-gray-50"
                >
                  <td>{row.program}</td>
                  <td>{row.semester}</td>
                  <td>{row.section}</td>
                  <td>{row.courseCode}</td>
                  <td>{row.passPercentage}</td>
                  <td>{row.averageMarks}</td>
                  <td>{row.topperMarks}</td>
                  <td>{row.failCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
