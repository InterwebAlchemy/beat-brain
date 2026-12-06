'use client'

export default function Chat({ messages }): React.ReactElement {
  return (
    <div>
      {messages.map((m) => (
        <div key={m.id}>
          {m.role}: {m.content}
        </div>
      ))}
    </div>
  )
}
