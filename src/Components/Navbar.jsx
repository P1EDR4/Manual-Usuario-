import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h1>Guía Interactiva</h1>
      <ul>
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Guía</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>
    </motion.nav>
  );
};

export default Navbar;
