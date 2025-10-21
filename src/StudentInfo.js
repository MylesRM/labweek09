import React from 'react';

function StudentInfo(props) {
  return (
    <>
      <h1>Welcome to Fullstack Development - I</h1>
      <h2>React JS Programming Week09 Lab exercise</h2>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{props.studentId}</p>
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{props.name}</p>
      <p style={{ fontSize: '1rem', fontWeight: 'bold' }}>{props.college}</p>
    </>
  );
}

export default StudentInfo;
