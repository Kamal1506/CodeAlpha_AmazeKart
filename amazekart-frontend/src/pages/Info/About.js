import React from 'react';
import InfoPage from './InfoPage';

const About = () => {
  return (
    <InfoPage
      title="About Us"
      intro="AmazeKart is built to help you discover quality products across fashion, electronics, and home essentials—quickly and at great prices."
      steps={[
        'Browse categories or use search to find products.',
        'Open a product to view details, then add it to cart or wishlist.',
        'Place your order from the Cart page using delivery details.',
        'Track your placed orders from the Orders page.',
      ]}
    />
  );
};

export default About;
