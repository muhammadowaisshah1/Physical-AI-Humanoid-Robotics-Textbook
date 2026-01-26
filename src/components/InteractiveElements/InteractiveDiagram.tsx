import React, { useState } from 'react';

interface InteractiveDiagramProps {
  children: React.ReactNode;
  title?: string;
  caption?: string;
  initialSize?: 'small' | 'medium' | 'large';
}

export default function InteractiveDiagram({
  children,
  title = "Interactive Diagram",
  caption = "",
  initialSize = 'medium'
}: InteractiveDiagramProps): React.ReactElement {
  const [size, setSize] = useState<'small' | 'medium' | 'large'>(initialSize);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const sizeClasses = {
    small: 'scale-75',
    medium: 'scale-100',
    large: 'scale-125'
  };

  const sizeButtons = ['small', 'medium', 'large'].map((sizeOption) => (
    <button
      key={sizeOption}
      onClick={() => setSize(sizeOption as 'small' | 'medium' | 'large')}
      className={`btn btn--sm mx-1 ${
        size === sizeOption ? 'btn--primary' : 'btn--outline'
      }`}
      aria-label={`Set diagram size to ${sizeOption}`}
    >
      {sizeOption.charAt(0).toUpperCase()}
    </button>
  ));

  return (
    <div className="diagram-container">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5>{title}</h5>
        <div className="diagram-controls">
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="btn btn--sm btn--outline mx-1"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
          {sizeButtons}
        </div>
      </div>
      
      <div 
        className={`diagram-content ${sizeClasses[size]} ${isFullscreen ? 'fullscreen' : ''}`}
        style={{
          transformOrigin: 'top left',
          transition: 'transform 0.3s ease',
          maxWidth: isFullscreen ? '100vw' : '100%',
          maxHeight: isFullscreen ? '100vh' : 'none',
        }}
      >
        {children}
      </div>
      
      {caption && <p className="text--center mt-2"><em>{caption}</em></p>}
    </div>
  );
}