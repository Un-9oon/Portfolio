import React from 'react';

interface SceneTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  children,
  className = '',
}) => {
  return <div className={className}>{children}</div>;
};
