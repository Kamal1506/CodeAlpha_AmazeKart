import React from 'react';
import InfoPage from './InfoPage';

const FAQ = () => {
  return (
    <InfoPage
      title="FAQ"
      intro="Common questions about browsing products, cart, wishlist, and orders."
      steps={[
        'Login to enable wishlist, cart, and orders.',
        'Add items to your cart from a product card or product page.',
        'Place an order from Cart using delivery details.',
        'View orders any time under Profile → Orders.',
      ]}
    />
  );
};

export default FAQ;
