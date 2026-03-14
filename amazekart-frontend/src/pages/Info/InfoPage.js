import React from 'react';
import { Link } from 'react-router-dom';

const InfoPage = ({ title, intro, steps }) => {
  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="section-title mb-0">{title}</h1>
        <Link to="/" className="btn-outline text-sm">
          Back to Home
        </Link>
      </div>

      <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        {intro && <p className="text-gray-700 dark:text-gray-300">{intro}</p>}

        {Array.isArray(steps) && steps.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Common steps</h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-700 dark:text-gray-300">
              {steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-8 rounded-md bg-gray-50 dark:bg-gray-800 p-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Need help? Email us at{' '}
            <a className="text-primary font-medium" href="mailto:AmazeKart@gmail.com">
              AmazeKart@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoPage;
