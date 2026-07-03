import { motion, type HTMLMotionProps } from 'framer-motion';

interface ContactButtonProps extends HTMLMotionProps<"button"> {
  children?: React.ReactNode;
  href?: string;
}

export default function ContactButton({ children = "Contact Me", className = "", href, onClick, ...props }: ContactButtonProps) {
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (href && href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      whileHover={{ 
        scale: 1.05,
        boxShadow: '0px 0px 20px rgba(187, 204, 215, 0.8), 2px 2px 8px rgba(255, 255, 255, 0.8) inset'
      }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`rounded-full font-bold uppercase tracking-widest text-[#0C0C0C] relative overflow-hidden
        px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4
        text-xs sm:text-sm md:text-base
        transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: 'linear-gradient(123deg, #646973 0%, #BBCCD7 30%, #FFFFFF 70%, #BBCCD7 100%)',
        backgroundSize: '200% 200%',
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3), 2px 2px 8px rgba(255, 255, 255, 0.6) inset',
        outline: '2px solid rgba(187, 204, 215, 0.5)',
        outlineOffset: '-3px',
      }}
      initial={{ backgroundPosition: '0% 50%' }}
      animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
      transition={{ 
        backgroundPosition: { duration: 4, ease: "linear", repeat: Infinity }
      }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
