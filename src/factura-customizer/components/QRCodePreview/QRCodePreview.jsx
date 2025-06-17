import React, { useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import QRCodeStyling from 'qr-code-styling';
import styles from './QRCodePreview.module.css';
import companyLogo from '../../assets/factura-gpt-log.png';

const QRCodePreview = ({ config, qrCodeRef }) => {
  const qrContainerRef = useRef(null);
  const qrCodeObj = useRef(null);

  const {
    value,
    size = 256,
    bgColor = '#ffffff',
    fgColor = '#000000',
    ecLevel = 'M',
    logoImage,
    logoWidth = 60,
    logoHeight = 60,
    logoOpacity = 1,
    removeQrCodeBehindLogo = true,
    logoPadding = 0,
    qrStyle = 'squares',
    eyeRadius,
    eyeColor,
    dotShape = 'square',
    cornerShape = 'square',
  } = config;

  const displayValue =
    value && value.trim() !== '' ? value : 'https://example.com';

  useEffect(() => {
    if (!qrContainerRef.current) return;

    if (!qrCodeObj.current) {
      qrCodeObj.current = new QRCodeStyling({
        width: size,
        height: size,
        type: 'svg',
        data: displayValue,
        dotsOptions: {
          color: fgColor,
          type: dotShape || (qrStyle === 'dots' ? 'dots' : 'square'),
        },
        backgroundOptions: {
          color: bgColor,
        },
        cornersSquareOptions: {
          color: eyeColor || fgColor,
          type: cornerShape || (eyeRadius ? 'extra-rounded' : 'square'),
        },
        cornersDotOptions: {
          color: eyeColor || fgColor,
          type: cornerShape === 'dot' ? 'dot' : (eyeRadius ? 'dot' : 'square'),
        },
        qrOptions: {
          errorCorrectionLevel: ecLevel,
        },
        ...(logoImage && logoImage.trim() !== '' ? {
          image: logoImage,
          imageOptions: {
            crossOrigin: 'anonymous',
            margin: logoPadding,
            imageSize: Math.max(0.1, Math.min(logoWidth / size, 0.4)),
            hideBackgroundDots: removeQrCodeBehindLogo,
            opacity: logoOpacity,
            position: 'center',
          },
        } : {}),
      });

      while (qrContainerRef.current.firstChild) {
        qrContainerRef.current.removeChild(qrContainerRef.current.firstChild);
      }

      qrCodeObj.current.append(qrContainerRef.current);
    } else {
      // Force a complete re-creation when logo is removed to ensure proper cleanup
      const hasLogo = logoImage && logoImage.trim() !== '';
      
      if (!hasLogo && qrCodeObj.current._options && qrCodeObj.current._options.image) {
        // If we had a logo before but now we don't, recreate the QR code
        while (qrContainerRef.current.firstChild) {
          qrContainerRef.current.removeChild(qrContainerRef.current.firstChild);
        }
        
        qrCodeObj.current = new QRCodeStyling({
          width: size,
          height: size,
          type: 'svg',
          data: displayValue,
          dotsOptions: {
            color: fgColor,
            type: dotShape || (qrStyle === 'dots' ? 'dots' : 'square'),
          },
          backgroundOptions: {
            color: bgColor,
          },
          cornersSquareOptions: {
            color: eyeColor || fgColor,
            type: cornerShape || (eyeRadius ? 'extra-rounded' : 'square'),
          },
          cornersDotOptions: {
            color: eyeColor || fgColor,
            type: cornerShape === 'dot' ? 'dot' : (eyeRadius ? 'dot' : 'square'),
          },
          qrOptions: {
            errorCorrectionLevel: ecLevel,
          },
        });
        
        qrCodeObj.current.append(qrContainerRef.current);
      } else {
        // Normal update
        qrCodeObj.current.update({
          data: displayValue,
          width: size,
          height: size,
          dotsOptions: {
            color: fgColor,
            type: dotShape || (qrStyle === 'dots' ? 'dots' : 'square'),
          },
          backgroundOptions: {
            color: bgColor,
          },
          cornersSquareOptions: {
            color: eyeColor || fgColor,
            type: cornerShape || (eyeRadius ? 'extra-rounded' : 'square'),
          },
          cornersDotOptions: {
            color: eyeColor || fgColor,
            type: cornerShape === 'dot' ? 'dot' : (eyeRadius ? 'dot' : 'square'),
          },
          qrOptions: {
            errorCorrectionLevel: ecLevel,
          },
          ...(hasLogo ? {
            image: logoImage,
            imageOptions: {
              crossOrigin: 'anonymous',
              margin: logoPadding,
              imageSize: Math.max(0.1, Math.min(logoWidth / size, 0.4)),
              hideBackgroundDots: removeQrCodeBehindLogo,
              opacity: logoOpacity,
              position: 'center',
            },
          } : {}),
        });
      }
    }
  }, [
    displayValue,
    size,
    bgColor,
    fgColor,
    ecLevel,
    logoImage,
    logoWidth,
    logoHeight,
    logoOpacity,
    removeQrCodeBehindLogo,
    logoPadding,
    qrStyle,
    eyeRadius,
    eyeColor,
    dotShape,
    cornerShape,
  ]);

  return (
    <div className={styles.qrCodePreviewContainer} ref={qrCodeRef}>
      <div className={styles.qrCodeWrapper} ref={qrContainerRef}></div>
    </div>
  );
};

export default QRCodePreview;
