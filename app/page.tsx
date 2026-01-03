import { useState } from "react"
import Header from "@/Header"
import Sidebar from "@/Sidebar"
import Dashboard from "@/pages/Dashboard"
import Overview from "@/pages/Overview"
import CourseOffered from "@/pages/CourseOffered"
import Workload from "@/pages/Workload"
import ClassSchedule from "@/pages/ClassSchedule"
import SyllabusCoverage from "@/pages/SyllabusCoverage"
import StudentManagement from "@/pages/StudentManagement"
import StudentList from "@/pages/StudentList"
import MarkDetails from "@/pages/MarkDetails"
import ExamSchedule from "@/pages/ExamSchedule"
import TimeTable from "@/pages/TimeTable"
import CreateTimeTable from "@/pages/CreateTimeTable"
import MentorMentee from "@/pages/MentorMentee"
import MentorDetails from "@/pages/MentorDetails"
import ResultAnalysis from "@/pages/ResultAnalysis"
import InternalMarksReport from "@/pages/InternalMarksReport"
import FacultyAttendance from "@/pages/FacultyAttendance"
import LeaveRecord from "@/pages/LeaveRecord"
import NotificationApproval from "@/pages/NotificationApproval"

export default function Home() {
  const [activePage, setActivePage] = useState("dashboard")
  const [selectedData, setSelectedData] = useState(null)

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />
      case "overview":
        return <Overview />
      case "course-offered":
        return <CourseOffered />
      case "workload":
        return <Workload />
      case "class-schedule":
        return <ClassSchedule />
      case "syllabus-coverage-tracking":
        return <SyllabusCoverage />
      case "student-management":
        return <StudentManagement setActivePage={setActivePage} setSelectedData={setSelectedData} />
      case "student-list":
        return <StudentList selectedData={selectedData} setActivePage={setActivePage} />
      case "mark-details":
        return <MarkDetails selectedData={selectedData} setActivePage={setActivePage} />
      case "exam-schedule":
        return <ExamSchedule />
      case "time-table":
        return <TimeTable setActivePage={setActivePage} />
      case "create-time-table":
        return <CreateTimeTable setActivePage={setActivePage} />
      case "mentor-mentee":
        return <MentorMentee setActivePage={setActivePage} setSelectedData={setSelectedData} />
      case "mentor-details":
        return <MentorDetails selectedData={selectedData} setActivePage={setActivePage} />
      case "result-analysis":
        return <ResultAnalysis setActivePage={setActivePage} setSelectedData={setSelectedData} />
      case "internal-marks-report":
        return <InternalMarksReport selectedData={selectedData} setActivePage={setActivePage} />
      case "faculty-attendance":
        return <FacultyAttendance />
      case "leave-record":
        return <LeaveRecord />
      case "notification-approval":
        return <NotificationApproval />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="app-container">
      <Header />
      <div className="content-wrapper">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="main-content">{renderPage()}</main>
      </div>
    </div>
  )
}
