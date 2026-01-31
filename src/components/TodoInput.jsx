import React, { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')
  const submit = (e) => {
    e.preventDefault()
    onAdd(value)
    setValue('')
  }
  return (
    <form onSubmit={submit} className="todo-input">
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Add todo..." />
      <button type="submit">Add</button>
    </form>
  )
}
