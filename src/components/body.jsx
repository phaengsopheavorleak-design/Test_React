import { useState } from 'react'

const Body = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      padding: '2rem',
    }}>
      
    </div>
  )
}

export { Body }