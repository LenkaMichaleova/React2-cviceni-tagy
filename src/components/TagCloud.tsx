import React, { useState } from "react"
import { Tag, type tagsProps } from "./Tag"
import './TagCloud.css'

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTemporary({...temporary, [e.target.name]: e.target.value})
  }

  const handleClick = () => {
    setTags([...tags].slice(1))
  }

  return (
    <div className="tagcloud-card">
      <header className="tagcloud-header">
        <div className="tagcloud-icon">☁️</div>
        <h2 className="tagcloud-title">tag cloud</h2>
      </header>

      <form className="tagcloud-form" onSubmit={handleSubmit}>
        <label className="form-group">
          <span className="form-label">Zadej tag</span>
          <input 
            className="form-input" 
            type="text" 
            name="name" 
            value={temporary.name} 
            onChange={handleChange}
          />
        </label>

        <label className="form-group">
          <span className="form-label">Vyber barvu</span>
          <select 
            className="form-input" 
            name="color" 
            value={temporary.color} 
            onChange={handleChange}
          >
            <option value="orange">Oranžová</option>
            <option value="blue">Modrá</option>
            <option value="grey">Šedá</option>
          </select>
        </label>

        <div className="form-actions">
          <button 
            className="btn btn-primary" 
            type="submit"
          >
            Přidat
          </button>
          <button 
            className="btn btn-secondary" 
            type="button" 
            onClick={handleClick}
          >
            Odstranit první tag
          </button>
        </div>
      </form>

      <div className="tagcloud-list">
        {tags.map(tag => 
          <Tag 
            key={tag.name + tag.color + Math.random()} 
            name={tag.name} 
            color={tag.color}
          />
        )}
      </div>
    </div>
  )
}
