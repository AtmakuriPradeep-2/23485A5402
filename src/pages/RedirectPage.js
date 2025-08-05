import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';

function RedirectPage() {
  const { shortcode } = useParams();

  useEffect(() => {
    // In future: call the redirect API using the shortcode
    console.log(`Trying to redirect for shortcode: ${shortcode}`);
  }, [shortcode]);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Redirecting...</h2>
      <p>If you are not redirected, check the shortcode: <strong>{shortcode}</strong></p>
    </div>
  );
}

export default RedirectPage;
