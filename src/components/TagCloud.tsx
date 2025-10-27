import React, { useState } from "react"
import { Tag, type tagsProps } from "./Tag"

export function TagCloud () {
  const [tags, setTags] = useState<tagsProps[]>([])
  const [temporary, setTemporary] = useState<tagsProps>({
    name: '',
    color: 'grey'
  })
  
  const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTags([...tags, temporary])
    setTemporary({
      name: '',
      color: 'grey' 
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {    setTemporary({...temporary, [e.target.name]: e.target.value})
  }

  const handleClick = () => {
    setTags([...tags].slice(1))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          <h2> Zadej tag: </h2>
          <input type="text" name="name" value={temporary.name} onChange={handleChange}/>
        </label>
        <label>
          <h2> Vyber barvu: </h2>
          <select name="color" value={temporary.color} onChange={handleChange}>
            <option value="orange">Oranžová</option>
            <option value="blue">Modrá</option>
            <option value="grey">Šedá</option>
          </select>
        </label>
        <button type="submit">Přidat</button>
        <button onClick={handleClick}>Odstranit první tag</button>
      </form>

      {tags.map(tag => <Tag key={tag.name} name={tag.name} color={tag.color}/>)}
    </>
  )
}
