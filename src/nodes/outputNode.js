// outputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <div
      style={{
        width: 220,
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        background: "#ffffff",
        fontSize: 13,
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
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 13,
        }}
      >
        <span>Output</span>
        <span style={{ opacity: 0.9 }}>📤</span>
      </div>

      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
        style={{
          width: 10,
          height: 10,
          background: "#22c55e",
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />

      <div style={{ padding: 10 }}>
        <div style={{ marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: "#6b7280" }}>Name</span>
          <input
            type="text"
            value={currName}
            onChange={handleNameChange}
            placeholder="Output name"
            style={{
              width: "91%",
              padding: "6px 8px",
              border: "1px solid #d1d5db",
              borderRadius: 6,
              marginTop: 4,
              fontSize: 12,
              outline: "none",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, color: "#6b7280" }}>Type</span>
          <select
            value={outputType}
            onChange={handleTypeChange}
            style={{
              border: "1px solid #d1d5db",
              borderRadius: 6,
              padding: "4px 6px",
              fontSize: 12,
              background: "#f9fafb",
              width: "100px",
              cursor: "pointer",
            }}
          >
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </div>
      </div>
    </div>

  );
}
