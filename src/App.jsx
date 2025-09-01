import React from 'react';
import StudentList from './components/StudentList';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center py-8">🎓 Student Dashboard</h1>
      <StudentList />
    </div>
  );
}

export default App;
