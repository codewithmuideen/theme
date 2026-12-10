import React from 'react'
import './studentprofile.css'
export default function StudentProfile({name, course, level, email, isActive}) {
  return (
    <div className="student-card">
        <div className="student-avatar">{name.charAt(0).toUpperCase()}</div>
        <div className="student-details">
            <h3>{name}</h3>
            <p><strong>Course:</strong> {course}</p>
            <p><strong>Level:</strong> {level}</p>
            <p><strong>Email:</strong> {email}</p>
            <span className={isActive ? "student-status active" : "student-status inactive"}>
             {isActive ? "Active Student" : "Inactive Student"}
            </span>
        </div>
    </div>
  )
}
