import React from "react"

function LongText() {
  const lorem = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. `
  return (
    <div className="p-6 space-y-4">
      {Array.from({ length: 100 }).map((_, i) => (
        <p key={i} className="text-justify">
          {i + 1}. {lorem.repeat(10)}
        </p>
      ))}
    </div>
  )
}

export default LongText
