import React from 'react';
import InfoPage from './InfoPage';

const ShippingPolicy = () => {
  return (
    <InfoPage
      title="Shipping Policy"
      intro="This is a demo shipping policy page. Update it with your actual delivery timelines and coverage."
      steps={[
        'Place an order from Cart with complete delivery details.',
        'Check Orders for status and tracking number (if available).',
        'Email support if delivery is delayed.',
      ]}
    />
  );
};

export default ShippingPolicy;
