import React from 'react';
import InfoPage from './InfoPage';

const Terms = () => {
  return (
    <InfoPage
      title="Terms & Conditions"
      intro="These terms describe basic usage of the AmazeKart demo application."
      steps={[
        'Use the site for browsing and placing demo orders.',
        'Do not upload sensitive personal data.',
        'Report issues via email so they can be fixed.',
      ]}
    />
  );
};

export default Terms;
