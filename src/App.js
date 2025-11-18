import React, { useEffect, useState } from 'react';

function App() {
  const [authStatus, setAuthStatus] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check authentication on app load
    fetch('http://localhost:3000/authenticate', {
      method: 'GET',
      credentials: 'include', // Include cookies if needed
    })
      .then(response => {
        if (response.status === 200) {
          setAuthStatus('authenticated');
        } else if (response.status === 401) {
          // Get current domain/URL
          const currentUrl = window.location.origin;
          // Redirect to localhost:4001 with redirection-url parameter
          window.location.href = `http://localhost:4001?redirection-url=${encodeURIComponent(currentUrl)}`;
        } else {
          setAuthStatus('error');
          setError(`Unexpected status: ${response.status}`);
        }
      })
      .catch(err => {
        setAuthStatus('error');
        setError(`Failed to authenticate: ${err.message}`);
      });
  }, []);

  if (authStatus === 'loading') {
    return (
      <div style={styles.container}>
        <div style={styles.loader}>Checking authentication...</div>
      </div>
    );
  }

  if (authStatus === 'authenticated') {
    return (
      <div style={styles.container}>
        <div style={styles.successMessage}>
          <h1>✓ MF1 loaded successfully</h1>
        </div>
      </div>
    );
  }

  if (authStatus === 'error') {
    return (
      <div style={styles.container}>
        <div style={styles.errorMessage}>
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return null;
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  loader: {
    fontSize: '20px',
    color: '#666',
  },
  successMessage: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    color: '#4caf50',
  },
  errorMessage: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    color: '#f44336',
  },
};

export default App;
