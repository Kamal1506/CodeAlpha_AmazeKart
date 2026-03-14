import React from 'react';
import InfoPage from './InfoPage';

const Privacy = () => {
  return (
    <InfoPage
      title="Privacy Policy"
      intro="We use your login information only to enable features like cart, wishlist, and orders inside this demo app."
      steps={[
        'Login stores a token in your browser (localStorage).',
        'Cart/wishlist/orders are tied to your account on the backend.',
        'Logout clears stored login info from your browser.',
      ]}
    />
  );
};

export default Privacy;
