import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: 'brown',
      color: 'white',
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        My Website
      </div>
      <ul style={{
        display: 'flex',
        gap: '2rem',
        listStyle: 'none',
        margin: 0,
        padding: 0,
      }}>
        <li><Link to="/" style={linkStyle}>Home</Link></li>
        <li><Link to="/menu" style={linkStyle}>Menu</Link></li>
        <li><Link to="/local" style={linkStyle}>Local</Link></li>
      </ul>
    </nav>
  )
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1rem',
  transition: 'color 0.2s',
}

export default Navbar
