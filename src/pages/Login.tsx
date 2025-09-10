import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
interface User {
  email: string,
  password: string,
  role: 'admin' | 'user' | 'none'
}
const users: User[] = [
  { email: 'nva@gmail.com', password: '12345', role: 'admin' },
  { email: 'nvb@gmail.com', password: '23456', role: 'user' },
  { email: 'nvc@gmail.com', password: '34567', role: 'user' }
]

export default function Login() {
  const [formData, setFormData] = React.useState<User>({ email: '', password: '', role: 'none' })
  const navigate = useNavigate()
  const handleSubmit = (event) => {
    console.log(formData);

    event.preventDefault()
    if (users.find(user => user.email === formData.email && user.password === formData.password && user.role === formData.role)) navigate('/account')
    else alert('Tài khoản không tồn tại')
  }
  return (
    <div className='w-screen h-screen flex justify-center items-center'>
      <form action="" onSubmit={() => handleSubmit(event)} className='flex flex-col rounded border border-gray-300 p-2 gap-3'>
        <h2 className='w-[100%] text-center font-medium text-2xl mb-4'>Đăng nhập</h2>
        <input onChange={event => setFormData({ ...formData, email: event.target.value })} className='border border-gray-400 px-2 rounded py-1 outline-none' type="text" placeholder='Nhập email' />
        <input onChange={event => setFormData({ ...formData, password: event.target.value })} className='border border-gray-400 px-2 rounded py-1 outline-none' type="password" placeholder='Nhập mật khẩu' />
        <select className='border border-gray-400 px-2 rounded py-1 outline-none' name="role" id="role" value={formData.role} onChange={event => setFormData({ ...formData, role: event.target.value as User['role'] })}>
          <option value="none">-- Chọn quyền --</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <button type='submit' className='my-2 bg-[#1677ff] text-white p-1 rounded cursor-pointer' >Đăng nhập</button>
      </form>
    </div>
  )
}
