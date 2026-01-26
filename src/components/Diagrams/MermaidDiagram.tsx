import React, { useEffect, useRef } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

interface MermaidDiagramProps {
  chart: string;
  alt?: string;
  className?: string;
}

function MermaidContent({ chart, alt = "Mermaid diagram", className = "" }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function renderMermaid() {
      if (typeof window !== 'undefined' && containerRef.current) {
        // Dynamically import mermaid
        const mermaid = (await import('mermaid')).default;
        
        // Clear previous content
        containerRef.current.innerHTML = '';
        
        // Set up mermaid configuration
        mermaid.initialize({
          startOnLoad: false,
          theme: 'default',
          securityLevel: 'loose',
          fontFamily: 'var(--ifm-font-family-base)',
        });

        try {
          // Render the diagram
          const { svg, bindFunctions } = await mermaid.render(
            'mermaid-diagram-' + Math.random().toString(36).substr(2, 9),
            chart
          );
          
          // Insert the SVG into the container
          containerRef.current.innerHTML = svg;
          
          // Bind any event handlers
          if (bindFunctions) {
            bindFunctions(containerRef.current);
          }
        } catch (error) {
          console.error('Error rendering Mermaid diagram:', error);
          containerRef.current.innerHTML = `<div class="alert alert--danger">Error rendering diagram: ${error instanceof Error ? error.message : 'Unknown error'}</div>`;
        }
      }
    }

    renderMermaid();
  }, [chart]);

  return (
    <div 
      ref={containerRef} 
      className={`mermaid-diagram ${className}`}
      aria-label={alt}
      style={{ textAlign: 'center', margin: '1rem 0' }}
    />
  );
}

export default function MermaidDiagram(props: MermaidDiagramProps): React.ReactElement {
  return (
    <BrowserOnly fallback={<div>Loading diagram...</div>}>
      {() => <MermaidContent {...props} />}
    </BrowserOnly>
  );
}