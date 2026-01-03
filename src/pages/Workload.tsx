export default function Workload() {
  const facultyData = [
    {
      name: "Dr. Maya Patel",
      subjects: "Data Structures, Algorithms",
      hours: 12,
      role: "Lecturer",
      bankStatus: "Submitted",
      paperStatus: "Pending"
    },
    {
      name: "Dr. Rohan Verma",
      subjects: "Database Systems, Operating Systems",
      hours: 14,
      role: "Lecturer",
      bankStatus: "Submitted",
      paperStatus: "Submitted"
    },
    {
      name: "Dr. Priya Kapoor",
      subjects: "Software Engineering, Project Management",
      hours: 10,
      role: "Lecturer",
      bankStatus: "Pending",
      paperStatus: "Submitted"
    },
    {
      name: "Dr. Arjun Singh",
      subjects: "Computer Networks, Cybersecurity",
      hours: 13,
      role: "Lecturer",
      bankStatus: "Submitted",
      paperStatus: "Pending"
    },
    {
      name: "Dr. Neha Sharma",
      subjects: "Artificial Intelligence, Machine Learning",
      hours: 15,
      role: "Lecturer",
      bankStatus: "Submitted",
      paperStatus: "Submitted"
    }
  ]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Faculty Workload</h1>
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Faculty Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Subject(s) Handled</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Total Weekly Hours</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Role(s)</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Question Bank Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Question Paper Status</th>
            </tr>
          </thead>
          <tbody>
            {facultyData.map((faculty, index) => (
              <tr key={index} className="border-t border-gray-200">
                <td className="px-4 py-3 text-sm text-gray-900">{faculty.name}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{faculty.subjects}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{faculty.hours}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{faculty.role}</td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {faculty.bankStatus}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {faculty.paperStatus}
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
