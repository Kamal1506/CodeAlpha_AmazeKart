import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              <Link to="/about" className="hover:text-primary">
                About AmazeKart
              </Link>
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              AmazeKart is your one-stop destination for fashion, electronics, and home essentials at affordable prices.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Policies</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/return" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/cancellation" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary">
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Connect With Us</h3>
            <div className="flex items-center space-x-3">
              <a
                href="mailto:AmazeKart@gmail.com"
                className="text-gray-600 dark:text-gray-400 hover:text-primary"
                aria-label="Email AmazeKart"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
              <a
                href="mailto:AmazeKart@gmail.com"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary"
              >
                AmazeKart@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t dark:border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">© 2026 AmazeKart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
