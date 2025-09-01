import React, { useState } from 'react';
import StudentCard from './StudentCard';

const students = [
  {
    name: 'Alice Johnson',
    age: 22,
    course: 'Computer Science',
    isGraduated: true,
    skills: ['React', 'Node.js', 'MongoDB'],
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    name: 'Bob Smith',
    age: 20,
    course: 'Mathematics',
    isGraduated: false,
    skills: ['Python', 'Data Analysis'],
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
  {
    name: 'Charlie Brown',
    age: 23,
    course: 'Physics',
    isGraduated: true,
    skills: ['C++', 'Machine Learning'],
    image: 'https://randomuser.me/api/portraits/men/85.jpg',
  },
];

const StudentList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredStudents = students.filter(student => {
    const matchesName = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === 'All' ||
      (filterStatus === 'Graduated' && student.isGraduated) ||
      (filterStatus === 'Studying' && !student.isGraduated);
    return matchesName && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full sm:w-1/3 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
        <div className="flex space-x-2">
          {['All', 'Graduated', 'Studying'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`
                px-4 py-2 rounded-lg border 
                ${filterStatus === status 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-blue-500 hover:bg-blue-100'}
                transition
              `}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {filteredStudents.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
        {filteredStudents.length === 0 && (
          <p className="text-gray-500">No students found.</p>
        )}
      </div>
    </div>
  );
};

export default StudentList;