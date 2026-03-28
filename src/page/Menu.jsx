const Menu = () => {
  const menuItems = [
    { id: 1, name: 'Burger', price: '$8.99', emoji: '🍔' },
    { id: 2, name: 'Pizza', price: '$12.99', emoji: '🍕' },
    { id: 3, name: 'Pasta', price: '$10.99', emoji: '🍝' },
    { id: 4, name: 'Salad', price: '$7.99', emoji: '🥗' },
    { id: 5, name: 'Sushi', price: '$14.99', emoji: '🍣' },
    { id: 6, name: 'Tacos', price: '$9.99', emoji: '🌮' },
  ]
  return (
    <div style={{
      padding: '3rem 2rem',
      maxWidth: '800px',
      margin: '0 auto',
    }}>
      <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
        📋 Our Menu
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
      }}>
        {menuItems.map(item => (
          <div key={item.id} style={{
            border: '1px solid #ddd',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            <div style={{ fontSize: '3rem' }}>{item.emoji}</div>
            <h3 style={{ margin: '0.5rem 0' }}>{item.name}</h3>
            <p style={{ color: '#888' }}>{item.price}</p>
            <button style={{
              marginTop: '0.5rem',
              padding: '0.4rem 1rem',
              backgroundColor: '#1a1a2e',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
            }}>
              Order
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export { Menu }