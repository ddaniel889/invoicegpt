import { useTranslation } from 'react-i18next'
import React, { useRef, useEffect, useState } from 'react'
import styles from '../CreateParameterPopup.module.css'
import BasicAdvancedSelector from '../components/BasicAdvancedSelector'
import Button from '../../Button/Button'
import EditableField from '../components/EditableField'

const DigitalSignature = ({ parameterData, handleChange }) => {
  const { t } = useTranslation("Contacts");
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatureData, setSignatureData] = useState('');

  const handleModeChange = (mode) => {
    handleChange({ target: { name: 'mode', value: mode } });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const signatureImage = canvas.toDataURL('image/png');
    setSignatureData(signatureImage);

    handleChange({
      target: {
        name: 'signatureData',
        value: signatureImage
      }
    });
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSignatureData('');

    handleChange({
      target: {
        name: 'signatureData',
        value: ''
      }
    });
  };

  const saveSignature = () => {
    if (signatureData) {
      console.log('Firma guardada:', signatureData);
    }
  };

  return (
    <div>
      <div>
        <div className={styles.signatureName}>
          <img
            src={signatureData}
            alt="Firma digital"
            style={{
              maxWidth: '30px',
              height: '30px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <p>{t('name')}</p>
        </div>
        <Button headerStyle={{ borderRadius: '999px', margin: "10px 0" }} type="white">{t('addYourSignature')}</Button>
        <div className={styles.signatureContainer}>

          <div className={styles.canvasWrapper}>
            <canvas
              ref={canvasRef}
              width={400}
              height={200}
              style={{
                border: '2px solid #ccc',
                borderRadius: '8px',
                cursor: 'crosshair',
                backgroundColor: '#ffffff'
              }}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={(e) => {
                e.preventDefault();
                const touch = e.touches[0];
                const mouseEvent = new MouseEvent('mousedown', {
                  clientX: touch.clientX,
                  clientY: touch.clientY
                });
                startDrawing(mouseEvent);
              }}
              onTouchMove={(e) => {
                e.preventDefault();
                const touch = e.touches[0];
                const mouseEvent = new MouseEvent('mousemove', {
                  clientX: touch.clientX,
                  clientY: touch.clientY
                });
                draw(mouseEvent);
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                stopDrawing();
              }}
            />
          </div>


        </div>
      </div>

    </div>
  )
}

export default DigitalSignature