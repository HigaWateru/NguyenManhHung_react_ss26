import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Teams from '../pages/Teams'
import TeamsIndex from '../pages/TeamIndex'
import Team from '../pages/Team'

export default function Ex07() {
    return (
        <div className="p-4">
            <nav className="mb-4">
                <Link to="/" className="underline mr-4">Home</Link>
                <Link to="/teams" className="underline">Teams</Link>
            </nav>
            <Routes>
                <Route path="/" element={<h1 className="text-2xl">Trang chủ</h1>} />
                <Route path="/teams" element={<Teams />}>
                    <Route index element={<TeamsIndex />} />
                    <Route path=":teamId" element={<Team />} />
                </Route>
            </Routes>
        </div>
    )
}
