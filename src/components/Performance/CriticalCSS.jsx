// components/Performance/CriticalCSS.jsx
import { useEffect } from 'react';

export const CriticalCSS = () => {
  useEffect(() => {
    // Load non-critical CSS after page load
    const loadCSS = (href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.media = 'print';
      link.onload = function() {
        this.media = 'all';
      };
      document.head.appendChild(link);
    };

    // Load non-critical styles
    loadCSS('/css/non-critical.css');
  }, []);

  return (
    <style jsx>{`
      /* Critical CSS - Above the fold styles */
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        line-height: 1.6;
        color: #333;
      }
      
      .hero {
        background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
        color: white;
        padding: 4rem 1rem;
        text-align: center;
        min-height: 60vh;
        display: flex;
        align-items: center;
      }
      
      .hero h1 {
        font-size: 2.5rem;
        font-weight: 700;
        margin-bottom: 1rem;
        line-height: 1.2;
      }
      
      .hero p {
        font-size: 1.125rem;
        margin-bottom: 2rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }
      
      .cta-button {
        display: inline-block;
        padding: 0.75rem 2rem;
        margin: 0.5rem;
        border: none;
        border-radius: 0.5rem;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .cta-button.primary {
        background: #f59e0b;
        color: white;
      }
      
      .cta-button.primary:hover {
        background: #d97706;
        transform: translateY(-1px);
      }
      
      .cta-button.secondary {
        background: transparent;
        color: white;
        border: 2px solid white;
      }
      
      .cta-button.secondary:hover {
        background: white;
        color: #1e40af;
      }
      
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
      }
      
      @media (max-width: 768px) {
        .hero h1 {
          font-size: 2rem;
        }
        
        .hero {
          padding: 2rem 1rem;
        }
        
        .cta-button {
          display: block;
          margin: 0.5rem auto;
          max-width: 200px;
        }
      }
    `}</style>
  );
};