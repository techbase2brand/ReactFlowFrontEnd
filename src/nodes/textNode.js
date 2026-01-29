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
    <div
      style={{
        minWidth: 220,
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        background: "#ffffff",
        padding: 0,
        position: "relative",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
      className='bg-primary'
        style={{
          padding: "6px 10px",
          color: "#fff",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          fontWeight: 600,
          fontSize: 13,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span>Text</span>
        <span style={{ opacity: 0.9 }}>📝</span>
      </div>

      {variables.map((varName, index) => (
        <Handle
          key={`${id}-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${(index + 1) * (100 / (variables.length + 1))}%`,
            background: "#7c3aed",
            width: 10,
            height: 10,
            borderRadius: "50%",
            border: "2px solid white",
          }}
        />
      ))}

      <div style={{ padding: 10 }}>
        <textarea
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text..."
          style={{
            width: "91%",
            minHeight: 60,
            padding: "8px",
            resize: "none",
            fontSize: 12,
            borderRadius: 6,
            border: "1px solid #d1d5db",
            outline: "none",
            background: "#f9fafb",
          }}
        />
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: "#7c3aed",
          width: 10,
          height: 10,
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />
    </div>

  );
};