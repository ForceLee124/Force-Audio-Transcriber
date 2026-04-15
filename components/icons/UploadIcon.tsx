
import React from 'react';

export const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 16.5V9.75m0 0l-3.75 3.75M12 9.75l3.75 3.75M17.25 12c0 2.88-2.37 5.25-5.25 5.25S6.75 14.88 6.75 12 9.12 6.75 12 6.75s5.25 2.37 5.25 5.25z"
    />
     <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5v-6.75m0 0L8.25 13.5m3.75-3.75L15.75 13.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />

  </svg>
);
