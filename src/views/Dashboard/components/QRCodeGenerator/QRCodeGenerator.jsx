import React from "react";
import ReactQRCode from "react-qr-code";
const QRCodeGenerator = ({ url }) => {
  return (
    <div>
      <ReactQRCode
        value={url} // El valor que quieres codificar en el QR
        size={128} // Tamaño del QR
      />
    </div>
  );
};

export default QRCodeGenerator;
