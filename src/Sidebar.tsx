"use client"

interface SidebarProps {
  activePage: string
  setActivePage: (page: string) => void
}

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "overview", label: "Overview", icon: "👁️" },
    { id: "course-offered", label: "Course offered", icon: "📚" },
    { id: "workload", label: "Workload", icon: "⚖️" },
    { id: "class-schedule", label: "Class schedule", icon: "📅" },
    { id: "syllabus-coverage-tracking", label: "Syllabus Coverage tracking", icon: "📈" },
    { id: "student-management", label: "Student Management", icon: "👥" },
    { id: "exam-schedule", label: "Exam Schedule", icon: "📝" },
    { id: "time-table", label: "Time Table", icon: "🕒" },
    { id: "mentor-mentee", label: "Mentor Mentee", icon: "👨‍🏫" },
    { id: "result-analysis", label: "Result Analysis", icon: "📊" },
    { id: "faculty-attendance", label: "Faculty Attendance", icon: "📋" },
    { id: "leave-record", label: "Leave Record", icon: "📄" },
    { id: "notification-approval", label: "Notification / Approval", icon: "🔔" },
  ]

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`sidebar-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-signout">
        <button className="sidebar-signout-btn">
          <span>↩</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
