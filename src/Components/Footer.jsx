import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer 
      className="bg-gray-800 p-4 text-center text-gray-400 mt-8 shadow-inner"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <p>&copy; 2025 Guía Interactiva. Todos los derechos reservados.</p>
    </motion.footer>
  );
};

export default Footer;