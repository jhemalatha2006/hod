"use client"

import { useState, useMemo } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@radix-ui/react-select'
import { DayPicker, DateRange } from 'react-day-picker'
import 'react-day-picker/dist/style.css'

export default function LeaveRecord() {
  const [program, setProgram] = useState('')
  const [degree, setDegree] = useState('')
  const [year, setYear] = useState('')
  const [section, setSection] = useState('')
  const [leaveType, setLeaveType] = useState('')
  const [search, setSearch] = useState('')
  const [selectedDates, setSelectedDates] = useState<DateRange | undefined>()

  const leaveRecords = [
    {
      studentName: 'Liam Harper',
      registerNumber: 'AU2021001',
      program: 'Computer Science',
      degree: 'B.Tech',
      yearSection: '3rd/A',
      leaveType: 'Medical',
      startDate: '2024-08-01',
      endDate: '2024-08-05',
      duration: '5 days',
      status: 'Approved'
    },
    {
      studentName: 'Olivia Bennett',
      registerNumber: 'AU2021002',
      program: 'Electrical Engineering',
      degree: 'B.Tech',
      yearSection: '2nd/B',
      leaveType: 'Personal',
      startDate: '2024-08-02',
      endDate: '2024-08-03',
      duration: '2 days',
      status: 'Pending'
    },
    {
      studentName: 'Noah Carter',
      registerNumber: 'AU2021003',
      program: 'Mechanical Engineering',
      degree: 'B.Tech',
      yearSection: '1st/C',
      leaveType: 'Vacation',
      startDate: '2024-08-05',
      endDate: '2024-08-10',
      duration: '6 days',
      status: 'Rejected'
    },
    {
      studentName: 'Emma Davis',
      registerNumber: 'AU2021004',
      program: 'Civil Engineering',
      degree: 'B.Tech',
      yearSection: '4th/A',
      leaveType: 'Medical',
      startDate: '2024-08-07',
      endDate: '2024-08-09',
      duration: '3 days',
      status: 'Approved'
    },
    {
      studentName: 'Ethan Foster',
      registerNumber: 'AU2021005',
      program: 'Computer Science',
      degree: 'B.Tech',
      yearSection: '3rd/B',
      leaveType: 'Personal',
      startDate: '2024-08-10',
      endDate: '2024-08-12',
      duration: '3 days',
      status: 'Pending'
    },
    {
      studentName: 'Ava Green',
      registerNumber: 'AU2021006',
      program: 'Electrical Engineering',
      degree: 'B.Tech',
      yearSection: '2nd/C',
      leaveType: 'Vacation',
      startDate: '2024-08-12',
      endDate: '2024-08-15',
      duration: '4 days',
      status: 'Approved'
    },
    {
      studentName: 'Lucas Hayes',
      registerNumber: 'AU2021007',
      program: 'Mechanical Engineering',
      degree: 'B.Tech',
      yearSection: '1st/A',
      leaveType: 'Medical',
      startDate: '2024-08-15',
      endDate: '2024-08-18',
      duration: '4 days',
      status: 'pending'
    },
    {
      studentName: 'Sophia Ingram',
      registerNumber: 'AU2021008',
      program: 'Civil Engineering',
      degree: 'B.Tech',
      yearSection: '4th/B',
      leaveType: 'Personal',
      startDate: '2024-08-17',
      endDate: '2024-08-20',
      duration: '4 days',
      status: 'Pending'
    },
    {
      studentName: 'Jackson Lewis',
      registerNumber: 'AU2021009',
      program: 'Computer Science',
      degree: 'B.Tech',
      yearSection: '3rd/C',
      leaveType: 'Vacation',
      startDate: '2024-08-20',
      endDate: '2024-08-25',
      duration: '6 days',
      status: 'Approved'
    },
    {
      studentName: 'Mia Morgan',
      registerNumber: 'AU2021010',
      program: 'Electrical Engineering',
      degree: 'B.Tech',
      yearSection: '2nd/A',
      leaveType: 'Medical',
      startDate: '2024-08-22',
      endDate: '2024-08-24',
      duration: '3 days',
      status: 'Rejected'
    }
  ]

  const getLeaveTypeBadgeClass = (type: string) => {
    switch (type) {
      case 'Medical': return 'bg-blue-100 text-blue-800'
      case 'Personal': return 'bg-green-100 text-green-800'
      case 'Vacation': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-100 text-green-800'
      case 'Pending': return 'bg-gray-100 text-gray-800'
      case 'Rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredRecords = useMemo(() => {
    return leaveRecords.filter(record => {
      const matchesProgram = program === '' || program === 'all' || record.program.toLowerCase().replace(/\s+/g, '-') === program
      const matchesDegree = degree === '' || degree === 'all' || record.degree.toLowerCase().replace('.', '') === degree
      const recordYear = record.yearSection.split('/')[0]
      const recordSection = record.yearSection.split('/')[1]
      const matchesYear = year === '' || year === 'all' || recordYear === year
      const matchesSection = section === '' || section === 'all' || recordSection.toLowerCase() === section
      const matchesLeaveType = leaveType === '' || leaveType === 'all' || record.leaveType.toLowerCase() === leaveType
      const matchesSearch = search === '' || record.studentName.toLowerCase().includes(search.toLowerCase())

      let matchesDate = true
      if (selectedDates && selectedDates.from && selectedDates.to) {
        const startDate = new Date(record.startDate)
        const endDate = new Date(record.endDate)
        const fromDate = selectedDates.from
        const toDate = selectedDates.to
        matchesDate = (startDate <= toDate && endDate >= fromDate)
      }

      return matchesProgram && matchesDegree && matchesYear && matchesSection && matchesLeaveType && matchesSearch && matchesDate
    })
  }, [leaveRecords, program, degree, year, section, leaveType, search, selectedDates])

  return (
    <div className="p-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold mb-4">📋 Student Leave Records</h1>
      <p className="text-gray-600 mb-8">Track and monitor all student leave requests by course, section, and leave type.</p>

      {/* Filter & Search Section */}
      <div className="mb-6">
        {/* Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4 mx-auto place-items-center">
          <Select value={program} onValueChange={setProgram}>
            <SelectTrigger className="w-48 min-h-10 px-3 py-2 border rounded-full bg-white">
              <SelectValue placeholder="Program" />
            </SelectTrigger>
            <SelectContent className="w-48 absolute z-50 bg-white border border-gray-300 rounded-md shadow-lg">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="computer-science">Computer Science</SelectItem>
              <SelectItem value="electrical-engineering">Electrical Engineering</SelectItem>
              <SelectItem value="mechanical-engineering">Mechanical Engineering</SelectItem>
              <SelectItem value="civil-engineering">Civil Engineering</SelectItem>
            </SelectContent>
          </Select>

          <Select value={degree} onValueChange={setDegree}>
            <SelectTrigger className="w-48 min-h-10 px-3 py-2 border rounded-full bg-white">
              <SelectValue placeholder="Degree" />
            </SelectTrigger>
            <SelectContent className="w-48 absolute z-50 bg-white border border-gray-300 rounded-md shadow-lg">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="btech">B.Tech</SelectItem>
              <SelectItem value="mtech">M.Tech</SelectItem>
            </SelectContent>
          </Select>

          <Select value={year} onValueChange={setYear}>
            <SelectTrigger className="w-48 min-h-10 px-3 py-2 border rounded-full bg-white">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent className="w-48 absolute z-50 bg-white border border-gray-300 rounded-md shadow-lg">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="1st">1st</SelectItem>
              <SelectItem value="2nd">2nd</SelectItem>
              <SelectItem value="3rd">3rd</SelectItem>
              <SelectItem value="4th">4th</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative">
            <Select value={section} onValueChange={setSection}>
              <SelectTrigger className="w-48 min-h-10 px-3 py-2 border rounded-full bg-white">
                <SelectValue placeholder="Section" />
              </SelectTrigger>
              <SelectContent className="w-48 absolute z-50 bg-white">
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="a">A</SelectItem>
                <SelectItem value="b">B</SelectItem>
                <SelectItem value="c">C</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Select value={leaveType} onValueChange={setLeaveType}>
            <SelectTrigger className="w-48 min-h-10 px-3 py-2 border rounded-full bg-white">
              <SelectValue placeholder="Leave Type" />
            </SelectTrigger>
            <SelectContent className="w-48 absolute z-50 bg-white border border-gray-300 rounded-md shadow-lg">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="medical">Medical</SelectItem>
              <SelectItem value="personal">Personal</SelectItem>
              <SelectItem value="vacation">Vacation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Search Input and Date Picker */}
        <div className="flex gap-4 mb-4 items-start">
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-48 h-10 px-3 py-2 border rounded-md"
          />
          <div className="w-96 h-80 border rounded-md p-2 overflow-hidden">
            <DayPicker
              mode="range"
              selected={selectedDates}
              onSelect={setSelectedDates}
              showOutsideDays={true}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Apply Filters</button>
          <button
            className="px-4 py-2 border border-gray-300 rounded"
            onClick={() => {
              setProgram('')
              setDegree('')
              setYear('')
              setSection('')
              setLeaveType('')
              setSearch('')
              setSelectedDates(undefined)
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Student Leave Records Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2 text-left">Student Name</th>
              <th className="border border-gray-300 p-2 text-left">Register Number</th>
              <th className="border border-gray-300 p-2 text-left">Program</th>
              <th className="border border-gray-300 p-2 text-left">Year/Section</th>
              <th className="border border-gray-300 p-2 text-left">Leave Type</th>
              <th className="border border-gray-300 p-2 text-left">Start Date</th>
              <th className="border border-gray-300 p-2 text-left">End Date</th>
              <th className="border border-gray-300 p-2 text-left">Duration</th>
              <th className="border border-gray-300 p-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2">{record.studentName}</td>
                <td className="border border-gray-300 p-2">{record.registerNumber}</td>
                <td className="border border-gray-300 p-2">{record.program}</td>
                <td className="border border-gray-300 p-2">{record.yearSection}</td>
                <td className="border border-gray-300 p-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${getLeaveTypeBadgeClass(record.leaveType)}`}>
                    {record.leaveType}
                  </span>
                </td>
                <td className="border border-gray-300 p-2">{record.startDate}</td>
                <td className="border border-gray-300 p-2">{record.endDate}</td>
                <td className="border border-gray-300 p-2">{record.duration}</td>
                <td className="border border-gray-300 p-2">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusBadgeClass(record.status)}`}>
                    {record.status}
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
