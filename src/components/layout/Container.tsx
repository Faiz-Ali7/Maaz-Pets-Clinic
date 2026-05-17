import { type ReactNode } from 'react';

const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`max-w-7xl mx-auto px-8 md:px-12 ${className}`}>
    {children}
  </div>
);

export default Container;
