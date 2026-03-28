const Footer = () => {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '1.5rem',
      backgroundColor: '#1a1a2e',
      color: '#aaa',
      marginTop: 'auto',
    }}>
      <p>© {new Date().getFullYear()} My Website. All rights reserved.</p>
    </footer>
  )
}

export { Footer }