import React from 'react';
import InfoPage from './InfoPage';

const ReturnPolicy = () => {
  return (
    <InfoPage
      title="Return Policy"
      intro="This is a demo return policy page. Update it with your real business rules."
      steps={[
        'Open Orders to find your order details.',
        'Keep your order id and product details ready.',
        'Email support to start a return request.',
      ]}
    />
  );
};

export default ReturnPolicy;
