import { Star } from 'lucide-react'
import './StarRating.css'

export default function StarRating({ rating = 0, max = 5 }) {
  return (
    <div className="star-rating" aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'star filled' : 'star'}
          fill={i < rating ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  )
}
