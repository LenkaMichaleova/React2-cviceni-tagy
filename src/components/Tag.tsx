import './Tag.css'

export type colors = 'orange' | 'blue' | 'grey'

export interface tagsProps {
  name: string,
  color: colors
}

export function Tag ({name, color}: tagsProps) {
  return (
      <span className={`tag tag--${color}`}>
        {name}
      </span>
  )
}
