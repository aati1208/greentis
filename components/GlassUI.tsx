
import React, { ButtonHTMLAttributes } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, HTMLMotionProps } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 1. Base Card (Liquid Glass)
// Explicitly adding className to interface to fix recognition issues in consumers
interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variant?: 'default' | 'modal' | 'dark';
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, variant = 'default', ...props }) => {
  const variants = {
    default: "bg-white/40 backdrop-blur-xl border border-white/40 shadow-xl rounded-3xl",
    modal: "bg-white/80 backdrop-blur-2xl border border-white/50 shadow-2xl rounded-3xl",
    dark: "bg-black/40 backdrop-blur-xl border border-white/10 shadow-xl rounded-3xl text-white",
  };

  return (
    <motion.div 
      className={cn(variants[variant], className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// 2. Primary Button
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', ...props }) => {
  const baseStyles = "relative overflow-hidden rounded-xl px-6 py-3 font-semibold transition-all active:scale-95 duration-200 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-brand-accent text-white shadow-lg shadow-brand-accent/30 hover:shadow-brand-accent/50",
    secondary: "bg-white/50 backdrop-blur-md text-gray-800 border border-white/60 hover:bg-white/70",
    ghost: "text-gray-600 hover:bg-gray-100/50",
  };

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};

// 3. Input Field
export const GlassInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input 
    className={cn(
      "w-full bg-white/50 backdrop-blur-md border border-white/40 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all",
      className
    )} 
    {...props} 
  />
);

// 4. Text Area
export const GlassTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => (
  <textarea 
    className={cn(
      "w-full bg-white/50 backdrop-blur-md border border-white/40 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition-all",
      className
    )} 
    {...props} 
  />
);
