import { useState, useEffect, useMemo } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';

export const TextNode = ({ id, data }) => {
  // State for text input
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  
  // React Flow hook to refresh handles on the fly
  const updateNodeInternals = useUpdateNodeInternals();

  // 1. Variable Detection
  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = Array.from(currText.matchAll(regex));
    // find Unique variable  
    return [...new Set(matches.map(match => match[1]))];
  }, [currText]);

  // 2. Sync handles when variables change
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables, updateNodeInternals]);

  // 3. Text change handle + Auto-resize logic
  const handleTextChange = (e) => {
    setCurrText(e.target.value);
    
    // Height update 
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  return (
    <div style={{ 
      minWidth: 200, border: '1px solid #7c3aed', borderRadius: '8px', 
      padding: '12px', background: 'white', position: 'relative' 
    }}>
      
      {/*  Dynamic Left Handles for Variables --- */}
      {variables.map((varName, index) => (
        <Handle
          key={`${id}-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`} // unique ID
          style={{ 
            top: `${(index + 1) * (100 / (variables.length + 1))}%`,
            background: '#7c3aed'
          }}
        />
      ))}

      <div style={{ marginBottom: '8px' }}>
        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Text Node</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <textarea 
          value={currText} 
          onChange={handleTextChange} 
          style={{ width: '100%', padding: '8px', resize: 'none', overflow: 'hidden' }}
        />
      </div>

      {/* Default Output Handle on Right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ background: '#7c3aed' }}
      />
    </div>
  );
};