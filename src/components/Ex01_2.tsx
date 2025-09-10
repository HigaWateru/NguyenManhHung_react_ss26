import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ProductDetail from '../pages/ProductDetail'
import Student from '../pages/Student'

export default function Ex01() {
  return (
    <div>
      <Routes>
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/student/:name' element={<Student/>}/>
      </Routes>
    </div>
  )
}
