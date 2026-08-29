import Head from 'next/head';
import Link from 'next/link';
import { useEffect } from 'react';

export default function Success() {
  useEffect(() => {
    localStorage.removeItem('cart');
  }, []);

  return (
    <>
      <Head>
        <title>Order Successful - Gymking & Co</title>
      </Head>

      <header style={styles.header}>
        <div style={styles.container}>
          <h1 style={styles.title}>💪 GYMKING & CO</h1>
          <nav style={styles.nav}>
            <Link href="/" style={styles.link}>Home</Link>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.successContainer}>
          <div style={styles.checkmark}>✓</div>
          <h2>Order Successful!</h2>
          <p>Thank you for your purchase. Your order has been confirmed.</p>
          <p>Check your email for order details and shipping information.</p>
          <Link href="/" style={styles.button}>Continue Shopping</Link>
        </div>
      </main>

      <footer style={styles.footer}>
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  successContainer: {
    textAlign: 'center',
    background: '#fff',
    padding: '60px 40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    maxWidth: '500px',
  },
  checkmark: {
    fontSize: '80px',
    color: '#28a745',
    marginBottom: '20px',
  },
  button: {
    display: 'inline-block',
    background: '#667eea',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '16px',
    marginTop: '20px',
  },
  footer: {
    background: '#1a1a1a',
    color: '#fff',
    textAlign: 'center',
    padding: '20px',
  },
};
