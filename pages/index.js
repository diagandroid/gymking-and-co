import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item._id === product._id);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  return (
    <>
      <Head>
        <title>Gymking & Co - Premium Fitness Store</title>
        <meta name="description" content="High-quality gym equipment and supplements" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header style={styles.header}>
        <div style={styles.container}>
          <h1 style={styles.title}>💪 GYMKING & CO</h1>
          <nav style={styles.nav}>
            <Link href="/" style={styles.link}>Home</Link>
            <Link href="/cart" style={styles.link}>Cart</Link>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.hero}>
          <h2>Premium Gym Equipment & Supplements</h2>
          <p>Build Your Strength. Achieve Your Goals.</p>
        </div>

        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          
          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p>No products available yet. Check back soon!</p>
          ) : (
            <div style={styles.grid}>
              {products.map((product) => (
                <div key={product._id} style={styles.card}>
                  <div style={styles.imageContainer}>
                    {product.image ? (
                      <img src={product.image} alt={product.name} style={styles.image} />
                    ) : (
                      <div style={styles.placeholder}>No Image</div>
                    )}
                  </div>
                  <h3 style={styles.productName}>{product.name}</h3>
                  <p style={styles.description}>{product.description}</p>
                  <div style={styles.footer}>
                    <span style={styles.price}>${product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      style={styles.button}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer style={styles.footer}>
        <p>&copy; 2024 Gymking & Co. All rights reserved.</p>
      </footer>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: #f5f5f5;
        }
      `}</style>
    </>
  );
}

const styles = {
  header: {
    background: '#1a1a1a',
    color: '#fff',
    padding: '20px 0',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  title: {
    fontSize: '28px',
    marginBottom: '15px',
    fontWeight: 'bold',
  },
  nav: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '16px',
    cursor: 'pointer',
  },
  main: {
    minHeight: '80vh',
  },
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    padding: '60px 20px',
    textAlign: 'center',
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '28px',
    marginBottom: '30px',
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  card: {
    background: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, boxShadow 0.2s',
  },
  imageContainer: {
    width: '100%',
    height: '200px',
    background: '#f0f0f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholder: {
    color: '#999',
    fontSize: '14px',
  },
  productName: {
    padding: '15px 15px 5px',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  description: {
    padding: '0 15px 10px',
    fontSize: '14px',
    color: '#666',
  },
  footer: {
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid #eee',
    gap: '10px',
  },
  price: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#667eea',
  },
  button: {
    background: '#667eea',
    color: '#fff',
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    fontSize: '14px',
    cursor: 'pointer',
  },
};
