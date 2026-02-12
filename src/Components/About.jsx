import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="container mx-auto px-6 py-12 text-white">
      <motion.h2 
        className="text-4xl font-extrabold text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Acerca de la Guía Interactiva
      </motion.h2>

      <motion.p 
        className="text-lg text-gray-400 mb-6 leading-relaxed text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Esta guía interactiva tiene como objetivo proporcionar un tutorial paso a paso sobre cómo instalar y configurar luces inteligentes en tu hogar. Nuestro enfoque es simple, práctico y accesible, diseñado para usuarios de todos los niveles.
      </motion.p>

      <motion.p 
        className="text-lg text-gray-400 leading-relaxed text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        Nuestra misión es hacer que la instalación de dispositivos inteligentes sea fácil y sin estrés, guiándote en cada paso del proceso.
      </motion.p>

    </div>
  );
};

export default About;
