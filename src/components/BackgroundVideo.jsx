import React from 'react'

export default function BackgroundVideo({ src, overlayColor }) {
  // overlayColor is CSS color for gentle gradient overlay to tint the video
  return (
    <div className="bg-video-wrap">
      <video className="bg-video" autoPlay loop muted playsInline src={src} />
      <div
        className="bg-overlay"
        style={{ background: `linear-gradient(180deg, rgba(0,0,0,0.25), ${overlayColor}40)` }}
      />
    </div>
  )
}