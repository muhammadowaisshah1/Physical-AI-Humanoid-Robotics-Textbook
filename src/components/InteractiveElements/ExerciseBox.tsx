import React, { useState } from 'react';

interface ExerciseBoxProps {
  title: string;
  children: React.ReactNode;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  hint?: string;
  solution?: string;
}

export default function ExerciseBox({
  title,
  children,
  difficulty = 'intermediate',
  hint,
  solution
}: ExerciseBoxProps): React.ReactElement {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const difficultyColors = {
    beginner: { borderLeft: '5px solid #4caf50' },
    intermediate: { borderLeft: '5px solid #ff9800' },
    advanced: { borderLeft: '5px solid #f44336' }
  };

  return (
    <div className="exercise-box" style={difficultyColors[difficulty]}>
      <div className="d-flex justify-content-between align-items-start">
        <h5>{title}</h5>
        <span className={`badge ${
          difficulty === 'beginner' ? 'badge--success' :
          difficulty === 'intermediate' ? 'badge--warning' : 'badge--danger'
        }`}>
          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
        </span>
      </div>
      
      <div>{children}</div>
      
      {hint && (
        <div className="margin-top--md">
          <button 
            onClick={() => setShowHint(!showHint)}
            className="button button--sm button--outline button--primary"
          >
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          
          {showHint && (
            <div className="alert alert--info margin-top--sm">
              <strong>Hint:</strong> {hint}
            </div>
          )}
        </div>
      )}
      
      {solution && (
        <div className="margin-top--md">
          <button 
            onClick={() => setShowSolution(!showSolution)}
            className="button button--sm button--outline button--primary"
          >
            {showSolution ? 'Hide Solution' : 'Show Solution'}
          </button>
          
          {showSolution && (
            <div className="solution-box margin-top--sm">
              <strong>Solution:</strong>
              <div className="margin-top--sm">{solution}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}