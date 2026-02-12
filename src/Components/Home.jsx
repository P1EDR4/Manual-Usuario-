import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import img1 from './imagenes/imagen1.jpg';
import img2 from './imagenes/imagen2.jpg';
import img3 from './imagenes/imagen3.jpg';

const Home = () => {
  const navigate = useNavigate();
  const images = [img1, img2, img3];

  return (
    <div className="home-container">
      <motion.h1
        className="home-title"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Guía Interactiva: Instalación de Luces Inteligentes
      </motion.h1>

      <motion.p
        className="home-description"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Aprende a instalar y configurar luces inteligentes fácilmente y mejora la eficiencia de tu hogar.
      </motion.p>

      {/* Contenedor de imágenes con animación */}
      <div className="image-gallery">
        {images.map((img, index) => (
          <motion.div
            key={index}
            className="image-container"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.3 }}
          >
            <img src={img} alt={`Imagen ${index + 1}`} className="gallery-image" />
          </motion.div>
        ))}
      </div>

      <motion.button
        className="home-button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate('/guia')}
      >
        Comenzar
      </motion.button>
    </div>
  );
};

export default Home;
