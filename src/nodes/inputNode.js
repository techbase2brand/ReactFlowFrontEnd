// inputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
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
        <span>Input</span>
        <span style={{ cursor: "pointer", opacity: 0.9 }}>⚙</span>
      </div>

      <div style={{ padding: 10 }}>
        <input
          type="text"
          value={currName}
          onChange={handleNameChange}
          placeholder="Input name"
          style={{
            width: "91%",
            padding: "6px 8px",
            border: "1px solid #d1d5db",
            borderRadius: 6,
            marginBottom: 10,
            outline: "none",
            fontSize: 12,
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ color: "#6b7280", fontSize: 12 }}>Type</span>
          <select
            value={inputType}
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
            <option value="File">File</option>
          </select>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-value`}
        style={{
          width: 10,
          height: 10,
          background: "#2563eb",
          borderRadius: "50%",
          border: "2px solid white",
        }}
      />
    </div>

  );
}
