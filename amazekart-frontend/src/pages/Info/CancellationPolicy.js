import React from 'react';
import InfoPage from './InfoPage';

const CancellationPolicy = () => {
  return (
    <InfoPage
      title="Cancellation Policy"
      intro="This is a demo cancellation policy page. Update it based on your business rules."
      steps={[
        'Go to Orders and note the order id.',
        'Email support with the order id and reason for cancellation.',
        'Wait for confirmation from support.',
      ]}
    />
  );
};

export default CancellationPolicy;
