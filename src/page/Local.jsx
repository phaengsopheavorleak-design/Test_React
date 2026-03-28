const Local = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 2rem',
      textAlign: 'center',
    }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍 Local Food Page</h2>
      <p style={{ color: '#555', maxWidth: '500px' }}>
        This is the local food page. Add your local listings here.
      </p>
    </div>
  )
}

export { Local }