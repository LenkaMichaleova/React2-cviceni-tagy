import React, { useState } from "react"

export function TagCloud () {
  const [tags, setTags] = useState<string[]>([])
  const [temporary, setTemporary] = useState<string>("")
  
  const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTags([...tags, temporary])
    setTemporary("")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTemporary(e.target.value)
  }

  const handleClick = () => {
    setTags([...tags].slice(1))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          <h2> Zadej tag: </h2>
          <input type="text" value={temporary} onChange={handleChange}/>
        </label>
        <button type="submit">Přidat</button>
        <button onClick={handleClick}>Odstranit první tag</button>
      </form>

      {tags.map(tag => <span>{tag}</span>)}
    </>
  )
}
