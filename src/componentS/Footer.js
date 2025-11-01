// src/components/Footer.js

import React from 'react';
// import './Footer.css'; // optional, if you want separate styling

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p>© {currentYear} Your Company Name. All rights reserved.</p>
        <div style={styles.links}>
          <a href="/about" style={styles.link}>About</a>
          <a href="/contact" style={styles.link}>Contact</a>
          <a href="/privacy" style={styles.link}>Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

// Inline styles (optional, you can use CSS instead)
const styles = {
  footer: {
    backgroundColor: '#282c34',
    color: '#ffffff',
    padding: '20px 0',
    textAlign: 'center',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  links: {
    marginTop: '10px',
  },
  link: {
    color: '#61dafb',
    margin: '0 10px',
    textDecoration: 'none',
  },
};

export default Footer;
