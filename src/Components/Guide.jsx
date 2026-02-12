import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Guide.css';
import wifiImage from './imagenes/wifi.jpg';
import bluetoothImage from './imagenes/bluetooth.jpg';
import zigbeeImage from './imagenes/zigbee.jpg';

const Guide = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const sections = [
    { id: 'wifi', title: 'Luces WiFi', image: wifiImage, info: 'Las luces WiFi permiten el control remoto desde cualquier lugar a través de una conexión a internet.' },
    { id: 'bluetooth', title: 'Luces Bluetooth', image: bluetoothImage, info: 'Las luces Bluetooth se conectan directamente con tu dispositivo sin necesidad de una red WiFi.' },
    { id: 'zigbee', title: 'Luces Zigbee', image: zigbeeImage, info: 'Las luces Zigbee requieren un hub central pero ofrecen una conexión más estable y eficiente.' }
  ];

  return (
    <div className="guide-container">
      <motion.h1
        className="guide-title"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Selecciona un Tipo de Luz Inteligente
      </motion.h1>

      <div className="guide-options">
        {sections.map((section) => (
          <motion.div
            key={section.id}
            className="guide-option"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected(section)}
          >
            <img src={section.image} alt={section.title} className="guide-image" />
            <h2>{section.title}</h2>
          </motion.div>
        ))}
      </div>

      {selected && (
        <motion.div 
          className="guide-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2>{selected.title}</h2>
          <p>{selected.info}</p>
          <button className="back-button" onClick={() => setSelected(null)}>Volver</button>
        </motion.div>
      )}

      <button className="back-home" onClick={() => navigate('/')}>Volver a Inicio</button>
    </div>
  );
};

export default Guide;
