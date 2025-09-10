import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Student from '../pages/Student'

export default function Ex03() {
  return (
    <div>
      <Routes>
        <Route path='/student' element={<Student/>}/>
      </Routes>
    </div>
  )
}
