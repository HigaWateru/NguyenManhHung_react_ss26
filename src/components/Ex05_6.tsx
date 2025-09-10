import React from 'react'
import PrivateRouter from '../pages/PrivateRouter'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import Account from '../pages/Account'

export default function Ex05_6() {
  return (
    <div>
      {/* <PrivateRouter />  bài 5 thì dùng và sửa checkedForm còn bài 6 thì comment lại*/}

      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/account' element={<Account />} />
      </Routes>
    </div>
  )
}
