import React from 'react'

const ProgressBar = ({ progress }) => {
  return (
    <div style={{ width: '100%', backgroundColor: '#e0e0df', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
      <div style={{
        width: `${progress}%`,
        height: '24px',
        backgroundColor: '#084277',
        transition: 'width 0.5s ease-in-out',
        position: 'relative'
      }}>
        <span style={{
          position: 'absolute',
          right: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'white',
          fontWeight: 'bold'
        }}>
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  )
}

export default ProgressBar


