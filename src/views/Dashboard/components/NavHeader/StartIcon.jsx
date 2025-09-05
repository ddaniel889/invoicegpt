// StartIcon.jsx
import React from 'react';

const StartIcon = ({ primaryColor = '#4DA387', width = 69, height = 69}) => {
  // Aumentamos un poco el espacio para la sombra
  const filterOffset = 4;
  const filterX = -filterOffset;
  const filterY = -filterOffset;
  const filterWidth = 69 + filterOffset * 2;
  const filterHeight = 69 + filterOffset * 2;

  return (
 <svg width="69" height="69" viewBox="0 0 69 69" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g filter="url(#filter0_d_6009_3192)">
    <circle cx="34.5" cy="32.5" r="27.5" fill="white"/>
    <circle cx="34.5" cy="32.5" r="27" stroke="color" stroke-opacity="0.12"/>
    </g>
    <path d="M34.8552 17.7695L37.1022 26.2152C37.3764 27.2459 37.5136 27.7612 37.7841 28.1824C38.0236 28.5552 38.3376 28.873 38.7061 29.1154C39.1223 29.3892 39.6315 29.528 40.6499 29.8054L48.9955 32.0794L40.6499 34.3534C39.6315 34.6309 39.1223 34.7697 38.7061 35.0435C38.3376 35.2858 38.0236 35.6036 37.7841 35.9765C37.5136 36.3977 37.3764 36.913 37.1022 37.9436L34.8552 46.3893L32.6081 37.9436C32.334 36.913 32.1968 36.3977 31.9263 35.9765C31.6867 35.6036 31.3727 35.2858 31.0044 35.0435C30.5881 34.7697 30.0789 34.6309 29.0605 34.3534L20.7148 32.0794L29.0605 29.8054C30.0789 29.528 30.5881 29.3892 31.0044 29.1154C31.3727 28.873 31.6867 28.5552 31.9263 28.1824C32.1968 27.7612 32.334 27.2459 32.6081 26.2152L34.8552 17.7695Z" fill={primaryColor} stroke="color" stroke-linecap="round" stroke-linejoin="round"/>
    <defs>
        <filter id="filter0_d_6009_3192" x="0" y="0" width="69" height="69" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
            <feOffset dy="2"/>
            <feGaussianBlur stdDeviation="3.5"/>
            <feComposite in2="hardAlpha" operator="out"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0.0896531 0 0 0 0 0.0821254 0 0 0 0 0.458511 0 0 0 0.09 0"/>
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_6009_3192"/>
            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_6009_3192" result="shape"/>
        </filter>
    </defs>
 </svg>

  );
};

export default StartIcon;