
import React from 'react';
import { ArrowRightIcon } from './Icons';

interface AnimatedButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({ children, className, onClick }) => {
  return (
    <button type="button" className={`button ${className || ''}`} onClick={onClick}>
      <div className="points_wrapper">
        {Array.from({ length: 10 }).map((_, i) => <i key={i} className="point"></i>)}
      </div>
      <span className="inner">
        {children}
        <ArrowRightIcon className="icon" />
      </span>
    </button>
  );
};

export default AnimatedButton;
