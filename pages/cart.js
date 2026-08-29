import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const items = JSON.parse(savedCart);
      setCartItems(items);
      calculateTotal(items);
    }
  }, []);

  const calculateTotal = (items) => {
    const sum = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  };

  const removeItem = (productId) => {
    const updated = cartItems.filter((item) => item._id !== productId);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    calculateTotal(updated);
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    const updated = cartItems.map((item) =>
      item._id === productId ? { ...item, quantity } : item
    );
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    calculateTotal(updated);
  };

  const handleCheckout = async () => {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      alert('Stripe is not configured. Please add your Stripe keys.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartItems }),
      });
      const data = await res.json();
      if (!data.sessionId) throw new Error('No session ID');
      
      const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
      await stripe.redirectToCheckout({ sessionId: data.sessionId });
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to proceed to checkout. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Shopping Cart - Gymking & Co</title>
      </Head>

      <header style={styles.header}>
        <div style={styles.container}>
          <h1 style={styles.title}>💪 GYMKING & CO</h1>
          <nav style={styles.nav}>
            <Link href="/" style={styles.link}>Home</Link>
            <Link href="/cart" style={styles.link}>Cart ({cartItems.length})</Link>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.container}>
          <h2>Shopping Cart</h2>

          {cartItems.length === 0 ? (
            <div style={styles.emptyCart}>
              <p>Your cart is empty</p>
              <Link href="/" style={styles.button}>Continue Shopping</Link>
            </div>
          ) : (
            <>
              <div style={styles.cartTable}>
                {cartItems.map((item) => (
                  <div key={item._id} style={styles.cartItem}>
                    <div style={styles.itemInfo}>
                      <h3>{item.name}</h3>
                      <p>${item.price}</p>
                    </div>
                    <div style={styles.quantityControl}>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        style={styles.quantityBtn}
                      >
                        -
                      </button>
                      <span style={styles.quantity}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        style={styles.quantityBtn}
                      >
                        +
                      </button>
                    </div>
                    <div style={styles.itemTotal}>
                      <p>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item._id)}
                      style={styles.removeBtn}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div style={styles.summary}>
                <div style={styles.totalRow}>
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div style={styles.totalRow}>
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div style={{ ...styles.totalRow, fontSize: '20px', fontWeight: 'bold', borderTop: '2px solid #eee', paddingTop: '10px' }}>
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  style={{ ...styles.button, marginTop: '20px', width: '100%', opacity: loading ? 0.6 : 1 }}
                >
                  {loading ? 'Processing...' : 'Proceed to Checkout'}
                </button>
              </div>
            </>
          )}
        </div>
      </main>

      <footer style={styles.footerStyle}>
        <p>&copy; 2024 Gymking & Co. All rights reserved.</p>
      </footer>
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
    padding: '40px 20px',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  cartTable: {
    background: '#fff',
    borderRadius: '8px',
    marginBottom: '30px',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    borderBottom: '1px solid #eee',
    gap: '20px',
    flexWrap: 'wrap',
  },
  itemInfo: {
    flex: 1,
    minWidth: '150px',
  },
  quantityControl: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  quantityBtn: {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    background: '#fff',
    cursor: 'pointer',
    borderRadius: '4px',
  },
  quantity: {
    minWidth: '30px',
    textAlign: 'center',
  },
  itemTotal: {
    minWidth: '100px',
    textAlign: 'right',
  },
  removeBtn: {
    background: '#ff4757',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  summary: {
    background: '#f9f9f9',
    padding: '30px',
    borderRadius: '8px',
    maxWidth: '400px',
    marginLeft: 'auto',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },
  button: {
    background: '#667eea',
    color: '#fff',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
  },
  footerStyle: {
    background: '#1a1a1a',
    color: '#fff',
    textAlign: 'center',
    padding: '20px',
    marginTop: '40px',
  },
};
