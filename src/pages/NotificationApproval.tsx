import React, { useState } from 'react'

interface PendingApproval {
  subject: string
  submissionDate: string
}

interface ApprovedItem {
  subject: string
  submissionDate: string
  status: string
}

interface RejectedItem {
  subject: string
  submissionDate: string
  remarks: string
  status: string
}

export default function NotificationApproval() {
  const [approvedFilters, setApprovedFilters] = useState({
    year: '',
    month: '',
    subject: ''
  })

  const [rejectedFilters, setRejectedFilters] = useState({
    year: '',
    month: '',
    subject: ''
  })

  const pendingApprovals: PendingApproval[] = [
    { subject: 'Leave Request – Prof. Eleanor Harper', submissionDate: '2024-07-20' },
    { subject: 'Research Proposal – Dr. Charles Bennett', submissionDate: '2024-07-18' },
    { subject: 'Course Material Approval – Dr. Olivia Carter', submissionDate: '2024-07-15' },
    { subject: 'Exam Schedule – Prof. Samuel Hayes', submissionDate: '2024-07-12' },
    { subject: 'Department Budget – Dr. Sophia Turner', submissionDate: '2024-07-10' }
  ]

  const approvedList: ApprovedItem[] = [
    { subject: 'Leave Request – Prof. Eleanor Harper', submissionDate: '2024-07-05', status: 'Approved' },
    { subject: 'Course Material Approval – Dr. Olivia Carter', submissionDate: '2024-06-15', status: 'Approved' },
    { subject: 'Exam Schedule – Prof. Samuel Hayes', submissionDate: '2024-05-22', status: 'Approved' }
  ]

  const rejectedList: RejectedItem[] = [
    { subject: 'Research Proposal – Dr. Charles Bennett', submissionDate: '2024-06-28', remarks: 'Not considered', status: 'Rejected' },
    { subject: 'Department Budget – Dr. Sophia Turner', submissionDate: '2024-05-10', remarks: 'Incomplete information provided', status: 'Rejected' }
  ]

  const handleApprove = (subject: string) => {
    // Handle approve action
    console.log('Approved:', subject)
  }

  const handleReject = (subject: string) => {
    // Handle reject action
    console.log('Rejected:', subject)
  }

  const handleViewLetter = (subject: string) => {
    // Handle view letter action
    console.log('View letter:', subject)
  }

  const handleViewEnclosure = (subject: string) => {
    // Handle view enclosure action
    console.log('View enclosure:', subject)
  }

  return (
    <div className="notification-approval-container">
      <div className="page-header">
        <h1 className="page-title">Notifications and Approvals</h1>
      </div>

      {/* Pending Approvals Section */}
      <div className="card mb-6">
        <div className="card-header">
          <h2 className="card-title">Pending Approvals (5)</h2>
        </div>
        <div className="card-body">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Submission Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingApprovals.map((item, index) => (
                  <tr key={index}>
                    <td>{item.subject}</td>
                    <td>{item.submissionDate}</td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewLetter(item.subject)}
                          className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                        >
                          View Letter
                        </button>
                        <button
                          onClick={() => handleViewEnclosure(item.subject)}
                          className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                        >
                          Enclosure
                        </button>
                        <button
                          onClick={() => handleApprove(item.subject)}
                          className="px-2 py-1 text-green-600 hover:bg-green-50 rounded"
                          title="Approve"
                        >
                          ✅
                        </button>
                        <button
                          onClick={() => handleReject(item.subject)}
                          className="px-2 py-1 text-red-600 hover:bg-red-50 rounded"
                          title="Reject"
                        >
                          ❌
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Approved List Section */}
      <div className="card mb-6">
        <div className="card-header">
          <h2 className="card-title">Approved List</h2>
        </div>
        <div className="card-body">
          {/* Filters */}
          <div className="filters-section mb-4">
            <div className="flex gap-2 mb-4">
              <select
                value={approvedFilters.year}
                onChange={(e) => setApprovedFilters({...approvedFilters, year: e.target.value})}
                className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-white"
              >
                <option value="">Year</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
              <select
                value={approvedFilters.month}
                onChange={(e) => setApprovedFilters({...approvedFilters, month: e.target.value})}
                className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-white"
              >
                <option value="">Month</option>
                <option value="01">January</option>
                <option value="02">February</option>
                <option value="03">March</option>
                <option value="04">April</option>
                <option value="05">May</option>
                <option value="06">June</option>
                <option value="07">July</option>
                <option value="08">August</option>
                <option value="09">September</option>
                <option value="10">October</option>
                <option value="11">November</option>
                <option value="12">December</option>
              </select>
              <select
                value={approvedFilters.subject}
                onChange={(e) => setApprovedFilters({...approvedFilters, subject: e.target.value})}
                className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-white"
              >
                <option value="">Subject</option>
                <option value="leave">Leave Request</option>
                <option value="course">Course Material</option>
                <option value="exam">Exam Schedule</option>
              </select>
            </div>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Submission Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {approvedList.map((item, index) => (
                  <tr key={index}>
                    <td>{item.subject}</td>
                    <td>{item.submissionDate}</td>
                    <td>
                      <span className="badge badge-active">{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              See All
            </button>
          </div>
        </div>
      </div>

      {/* Rejected List Section */}
      <div className="card mb-6">
        <div className="card-header">
          <h2 className="card-title">Rejected List</h2>
        </div>
        <div className="card-body">
          {/* Filters */}
          <div className="filters-section mb-4">
            <div className="flex gap-2 mb-4">
              <select
                value={rejectedFilters.year}
                onChange={(e) => setRejectedFilters({...rejectedFilters, year: e.target.value})}
                className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-white"
              >
                <option value="">Year</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
              <select
                value={rejectedFilters.month}
                onChange={(e) => setRejectedFilters({...rejectedFilters, month: e.target.value})}
                className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-white"
              >
                <option value="">Month</option>
                <option value="01">January</option>
                <option value="02">February</option>
                <option value="03">March</option>
                <option value="04">April</option>
                <option value="05">May</option>
                <option value="06">June</option>
                <option value="07">July</option>
                <option value="08">August</option>
                <option value="09">September</option>
                <option value="10">October</option>
                <option value="11">November</option>
                <option value="12">December</option>
              </select>
              <select
                value={rejectedFilters.subject}
                onChange={(e) => setRejectedFilters({...rejectedFilters, subject: e.target.value})}
                className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-white"
              >
                <option value="">Subject</option>
                <option value="research">Research Proposal</option>
                <option value="budget">Department Budget</option>
              </select>
            </div>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Submission Date</th>
                  <th>Remarks</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rejectedList.map((item, index) => (
                  <tr key={index}>
                    <td>{item.subject}</td>
                    <td>{item.submissionDate}</td>
                    <td>{item.remarks}</td>
                    <td>
                      <span className="badge badge-inactive">{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              See All
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
