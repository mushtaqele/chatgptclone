
import React from 'react';

const GeminiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    {...props}
    className={`bg-[#9B3BFF] text-white rounded-sm p-1 ${props.className || ''}`}
  >
    <path d="M12,2.5c-5.25,0-9.5,4.25-9.5,9.5s4.25,9.5,9.5,9.5s9.5-4.25,9.5-9.5S17.25,2.5,12,2.5z M12,20.5 c-4.69,0-8.5-3.81-8.5-8.5S7.31,3.5,12,3.5s8.5,3.81,8.5,8.5S16.69,20.5,12,20.5z" />
    <path d="M12,6.5c-3.03,0-5.5,2.47-5.5,5.5s2.47,5.5,5.5,5.5s5.5-2.47,5.5-5.5S15.03,6.5,12,6.5z M12,16.5 c-2.48,0-4.5-2.02-4.5-4.5s2.02-4.5,4.5-4.5s4.5,2.02,4.5,4.5S14.48,16.5,12,16.5z" />
  </svg>
);

export default GeminiIcon;
