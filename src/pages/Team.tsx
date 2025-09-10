import React from 'react'
import { useParams } from 'react-router-dom'

export default function Team() {
  const { teamId } = useParams()

  return (
    <div className="p-4 border rounded bg-green-100">
      <h2 className="text-xl font-semibold">Chi tiết Team</h2>
      <p>ID: <span className="font-mono">{teamId}</span></p>
    </div>
  )
}
