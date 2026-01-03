import React from 'react'

interface InternalMarksReportProps {
  selectedData: any
  setActivePage: (page: string) => void
}

export default function InternalMarksReport({ selectedData, setActivePage }: InternalMarksReportProps) {
  // Sample data - in real app this would come from API based on selectedData
  const courseDetails = {
    courseName: 'Introduction to Programming',
    courseCode: 'CS101',
    branch: 'Computer Science',
    semester: '4'
  }

  const studentMarks = [
    { regno: '2021001', name: 'A. Priya', ca1: 85, ca2: 78, modal: 82 },
    { regno: '2021002', name: 'B. Rohan', ca1: 92, ca2: 88, modal: 90 },
    { regno: '2021003', name: 'C. Sneha', ca1: 76, ca2: 82, modal: 79 },
    { regno: '2021004', name: 'D. Arjun', ca1: 88, ca2: 85, modal: 87 },
    { regno: '2021005', name: 'E. Kavya', ca1: 91, ca2: 89, modal: 90 }
  ]

  const examStatistics = [
    { exam: 'CA 1', students: 50, appeared: 48, max: 95, min: 45, avg: 78.5, stdDev: 12.3, passPercent: 92 },
    { exam: 'CA 2', students: 50, appeared: 49, max: 98, min: 42, avg: 81.2, stdDev: 11.8, passPercent: 94 },
    { exam: 'Modal', students: 50, appeared: 50, max: 96, min: 48, avg: 79.8, stdDev: 10.5, passPercent: 96 }
  ]

  const scoreDistribution = [
    { exam: 'CA 1', less40: '2 (4%)', eq40: '1 (2%)', '40-60': '8 (17%)', '60-80': '22 (46%)', '80-100': '15 (31%)' },
    { exam: 'CA 2', less40: '1 (2%)', eq40: '0 (0%)', '40-60': '6 (12%)', '60-80': '25 (51%)', '80-100': '17 (35%)' },
    { exam: 'Modal', less40: '0 (0%)', eq40: '1 (2%)', '40-60': '5 (10%)', '60-80': '28 (56%)', '80-100': '16 (32%)' }
  ]

  const signatures = [
    { exam: 'CA 1' },
    { exam: 'CA 2' },
    { exam: 'Modal' }
  ]

  return (
    <div className="internal-marks-report p-6 max-w-6xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => setActivePage('result-analysis')}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Result Analysis
        </button>
      </div>

      {/* Page Title */}
      <div className="page-header mb-8">
        <h1 className="page-title text-3xl font-bold text-gray-800 mb-2">Internal Marks Report</h1>
        <div className="w-16 h-1 bg-blue-600 rounded"></div>
      </div>

      {/* Course Details */}
      <div className="report-section bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="section-title text-xl font-semibold text-gray-700 mb-4">Course Details</h2>
        <div className="course-details grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="detail-item flex">
            <span className="detail-label font-medium text-gray-600 w-32">Course Name:</span>
            <span className="detail-value text-gray-800">{courseDetails.courseName}</span>
          </div>
          <div className="detail-item flex">
            <span className="detail-label font-medium text-gray-600 w-32">Course Code:</span>
            <span className="detail-value text-gray-800">{courseDetails.courseCode}</span>
          </div>
          <div className="detail-item flex">
            <span className="detail-label font-medium text-gray-600 w-32">Branch:</span>
            <span className="detail-value text-gray-800">{courseDetails.branch}</span>
          </div>
          <div className="detail-item flex">
            <span className="detail-label font-medium text-gray-600 w-32">Semester:</span>
            <span className="detail-value text-gray-800">{courseDetails.semester}</span>
          </div>
        </div>
      </div>

      {/* Student Marks Table */}
      <div className="report-section bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="section-title text-xl font-semibold text-gray-700 mb-4">Student Marks</h2>
        <div className="table-container overflow-x-auto">
          <table className="marks-table w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">Regno</th>
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">Name</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">CA-1</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">CA-2</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Modal</th>
              </tr>
            </thead>
            <tbody>
              {studentMarks.map((student, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 text-gray-800">{student.regno}</td>
                  <td className="border border-gray-300 px-4 py-3 text-gray-800">{student.name}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{student.ca1}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{student.ca2}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{student.modal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exam Statistics Table */}
      <div className="report-section bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="section-title text-xl font-semibold text-gray-700 mb-4">Exam Statistics</h2>
        <div className="table-container overflow-x-auto">
          <table className="stats-table w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">Exam</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">No. of Students</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Appeared</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Max</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Min</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Average</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Standard Deviation</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Pass %</th>
              </tr>
            </thead>
            <tbody>
              {examStatistics.map((stat, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 text-gray-800">{stat.exam}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.students}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.appeared}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.max}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.min}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.avg}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.stdDev}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{stat.passPercent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Score Distribution Table */}
      <div className="report-section bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="section-title text-xl font-semibold text-gray-700 mb-4">Score Distribution</h2>
        <div className="table-container overflow-x-auto">
          <table className="distribution-table w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">Exam</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">{`<40`}</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">=40</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">40–60</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">60–80</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">80–100</th>
              </tr>
            </thead>
            <tbody>
              {scoreDistribution.map((dist, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 text-gray-800">{dist.exam}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{dist.less40}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{dist.eq40}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{dist['40-60']}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{dist['60-80']}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center text-gray-800">{dist['80-100']}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Signatures Table */}
      <div className="report-section bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="section-title text-xl font-semibold text-gray-700 mb-4">Signatures</h2>
        <div className="table-container overflow-x-auto">
          <table className="signatures-table w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">Examination</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Staff-in-charge</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">Course Co-ordinator</th>
                <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700">H.O.D.</th>
              </tr>
            </thead>
            <tbody>
              {signatures.map((sig, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 text-gray-800">{sig.exam}</td>
                  <td className="border border-gray-300 px-4 py-3 text-center min-h-[60px]"></td>
                  <td className="border border-gray-300 px-4 py-3 text-center min-h-[60px]"></td>
                  <td className="border border-gray-300 px-4 py-3 text-center min-h-[60px]"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
