import React from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

// export default function Student() {
//     const {name} = useParams()
//     return (
//         <div>
//             <p>name = {name}</p>
//         </div>
//     )
// }

export default function Student() {
    const [inputVal, setInputVal] = React.useState<string>('')
    const navigate = useNavigate()

    const location = useLocation()
    const params = new URLSearchParams(location.search)
    const studentName = params.get('studentName')
    return (
        <div>
            <div className='m-3 flex gap-3'>
                <input onChange={event => setInputVal(event.target.value)} className='border border-gray-500 rounded p-1 outline-none' type="text" placeholder='Nhập từ khoá tìm kiếm'/>
                <button onClick={() => navigate(`/student?studentName=${inputVal}`)} className='bg-[#2563eb] px-2 text-white rounded cursor-pointer'>Tìm kiếm</button>
            </div>
            {studentName && <p>{studentName}</p>}
        </div>
    )
}
