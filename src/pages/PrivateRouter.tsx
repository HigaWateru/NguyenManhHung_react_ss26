import React from 'react'
import { Navigate } from 'react-router-dom'
export default function PrivateRouter() {
    const checkedForm = false
    return checkedForm  ? <Navigate to='/account'/> : <Navigate to='/login'/>
}
