import React from 'react';

const StudentCard = ({ name, age, course, isGraduated, skills, image }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-80">
      <img
        src={image}
        alt={`${name}'s photo`}
        className="w-24 h-24 rounded-full mx-auto"
      />
      <h2 className="text-xl font-semibold text-center mt-4">{name}</h2>
      <p className="text-center text-gray-600">Age: {age}</p>
      <p className="text-center text-gray-600">Course: {course}</p>

      <p className={`text-center mt-2 font-medium ${isGraduated ? "text-green-600" : "text-red-500"}`}>
        {isGraduated ? "🎓 Graduated" : "❌ Still Studying"}
      </p>

      <div className="mt-4">
        <h3 className="font-semibold">Skills:</h3>
        <ul className="list-disc list-inside">
          {skills.map((skill, index) => (
            <li key={index} className="text-gray-700">{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StudentCard;
