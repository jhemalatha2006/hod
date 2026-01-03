import { useState, useEffect, useRef, useMemo } from 'react'

interface Exam {
  examType: string
  date: string
  courseCode: string
  courseTitle: string
  section: string
  mode: string
  semester: string
  program: string
  degree: string
  session: string
}

export default function ExamSchedule() {
  const [filters, setFilters] = useState({
    examType: '',
    program: '',
    degree: '',
    section: '',
    mode: '',
    semester: ''
  })

  const examData: Exam[] = [
    {
      examType: 'CA-1',
      date: '2024-07-15',
      courseCode: 'CS101',
      courseTitle: 'Introduction to Computer Science',
      section: 'A',
      mode: 'Online',
      semester: '4',
      program: 'B.Tech',
      degree: 'Computer Science',
      session: '2024-25'
    },
    {
      examType: 'CA-2',
      date: '2024-08-20',
      courseCode: 'CS102',
      courseTitle: 'Data Structures',
      section: 'B',
      mode: 'Offline',
      semester: '4',
      program: 'B.Tech',
      degree: 'Computer Science',
      session: '2024-25'
    },
    {
      examType: 'Final',
      date: '2024-09-10',
      courseCode: 'IT201',
      courseTitle: 'Web Development',
      section: 'A',
      mode: 'Online',
      semester: '6',
      program: 'B.Tech',
      degree: 'Information Technology',
      session: '2024-25'
    },
    {
      examType: 'CA-1',
      date: '2025-01-15',
      courseCode: 'CS301',
      courseTitle: 'Algorithms',
      section: 'A',
      mode: 'Offline',
      semester: '6',
      program: 'M.Tech',
      degree: 'Computer Science',
      session: '2025-26'
    }
  ]

  const getUniqueOptions = (key: keyof Exam) => {
    const unique = Array.from(new Set(examData.map(exam => exam[key])))
    return ['All', ...unique]
  }

  const [dropdowns, setDropdowns] = useState({
    examType: false,
    program: false,
    degree: false,
    section: false,
    mode: false,
    semester: false
  })

  const dropdownRefs = {
    examType: useRef<HTMLDivElement>(null),
    program: useRef<HTMLDivElement>(null),
    degree: useRef<HTMLDivElement>(null),
    section: useRef<HTMLDivElement>(null),
    mode: useRef<HTMLDivElement>(null),
    semester: useRef<HTMLDivElement>(null)
  }

  const toggleDropdown = (filter: keyof typeof dropdowns) => {
    setDropdowns(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }))
  }

  const selectOption = (filter: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filter]: value
    }))
    setDropdowns(prev => ({
      ...prev,
      [filter]: false
    }))
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      Object.keys(dropdownRefs).forEach(key => {
        const ref = dropdownRefs[key as keyof typeof dropdownRefs]
        if (ref.current && !ref.current.contains(event.target as Node)) {
          setDropdowns(prev => ({
            ...prev,
            [key]: false
          }))
        }
      })
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const filteredExams = useMemo(() => {
    return examData.filter((exam: Exam) => {
      return (
        (!filters.examType || exam.examType === filters.examType) &&
        (!filters.program || exam.program === filters.program) &&
        (!filters.degree || exam.degree === filters.degree) &&
        (!filters.section || exam.section === filters.section) &&
        (!filters.mode || exam.mode === filters.mode) &&
        (!filters.semester || exam.semester === filters.semester)
      )
    })
  }, [filters, examData])

  const FilterPill = ({ label, filterKey, options }: { label: string, filterKey: keyof typeof filters, options: string[] }) => (
    <div className="relative" ref={dropdownRefs[filterKey]}>
    <div
      onClick={() => toggleDropdown(filterKey)}
      className="px-4 py-2 bg-gray-100 text-gray-900 rounded-full border border-gray-300 text-sm hover:bg-gray-200 transition-colors flex items-center gap-2 cursor-pointer"
    >
      {filters[filterKey] || `Select ${label}`}
      <span className={`transform transition-transform ${dropdowns[filterKey] ? 'rotate-180' : ''}`}>▼</span>
    </div>
      {dropdowns[filterKey] && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 min-w-full">
          {options.map(option => (
            <div
              key={option}
              onClick={() => selectOption(filterKey, option)}
              className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Examination Schedule</h1>
        <p className="page-subtitle">View upcoming examinations</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-wrap gap-4">
          <FilterPill label="Exam Type" filterKey="examType" options={getUniqueOptions('examType')} />
          <FilterPill label="Program" filterKey="program" options={getUniqueOptions('program')} />
          <FilterPill label="Degree" filterKey="degree" options={getUniqueOptions('degree')} />
          <FilterPill label="Section" filterKey="section" options={getUniqueOptions('section')} />
          <FilterPill label="Mode" filterKey="mode" options={getUniqueOptions('mode')} />
          <FilterPill label="Semester" filterKey="semester" options={getUniqueOptions('semester')} />
        </div>
      </div>

      {/* Examination Schedule Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Exam Type</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Course Code</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Course Title</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Section</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Mode</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Semester</th>
              </tr>
            </thead>
            <tbody>
              {filteredExams.map((exam, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-4 px-4">{exam.examType}</td>
                  <td className="py-4 px-4">{exam.date}</td>
                  <td className="py-4 px-4">
                    <a href="#" className="text-blue-600 hover:underline">{exam.courseCode}</a>
                  </td>
                  <td className="py-4 px-4">
                    <a href="#" className="text-blue-600 hover:underline">{exam.courseTitle}</a>
                  </td>
                  <td className="py-4 px-4">{exam.section}</td>
                  <td className="py-4 px-4">{exam.mode}</td>
                  <td className="py-4 px-4">{exam.semester}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
