import React from 'react'


export default function Hero({ video, image, title = '', subtitle = '' }){
// Defensive checks
const hasVideo = typeof video === 'string' && video.trim() !== ''
const hasImage = !hasVideo && typeof image === 'string' && image.trim() !== ''


return (
<section className="hero" aria-label="Hero section">
{hasVideo ? (
<video className="hero-media" autoPlay loop muted playsInline src={video} />
) : hasImage ? (
<img className="hero-media" src={image} alt={title || 'hero image'} />
) : (
<div className="hero-fallback" />
)}


<div className="hero-content container">
<h2>{String(title)}</h2>
<p>{String(subtitle)}</p>
</div>
</section>
)
}