import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Teams() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Teams Page</h1>

      <ul className="list-disc pl-6 mb-4">
        <li>
          <Link to="team-a" className="underline">
            Team A
          </Link>
        </li>
        <li>
          <Link to="team-b" className="underline">
            Team B
          </Link>
        </li>
        <li>
          <Link to="team-c" className="underline">
            Team C
          </Link>
        </li>
      </ul>

      {/* Outlet sẽ render <TeamsIndex /> hoặc <Team /> tuỳ route */}
      <Outlet />
    </div>
  )
}
