// llmNode.js

import { Handle, Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {

  return (
    <div
  style={{
    width: 220,
    borderRadius: 8,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    fontFamily: "Inter, sans-serif",
  }}
>
  <div
    style={{
      background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      color: "white",
      padding: "6px 10px",
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      fontSize: 13,
      fontWeight: 600,
    }}
  >
    🤖 LLM
  </div>

  <Handle
    type="target"
    position={Position.Left}
    id={`${id}-system`}
    style={{
      top: "35%",
      background: "#6366f1",
      width: 10,
      height: 10,
    }}
  />

  <Handle
    type="target"
    position={Position.Left}
    id={`${id}-prompt`}
    style={{
      top: "65%",
      background: "#8b5cf6",
      width: 10,
      height: 10,
    }}
  />

  <div style={{ padding: "10px" }}>
    <div
      style={{
        fontSize: 12,
        color: "#374151",
        marginBottom: 6,
      }}
    >
      Large Language Model
    </div>

    <div
      style={{
        fontSize: 11,
        color: "#6b7280",
        background: "#f9fafb",
        padding: "6px 8px",
        borderRadius: 4,
        border: "1px dashed #d1d5db",
      }}
    >
      Processes system + prompt inputs
    </div>
  </div>

  <Handle
    type="source"
    position={Position.Right}
    id={`${id}-response`}
    style={{
      background: "#22c55e",
      width: 10,
      height: 10,
    }}
  />
</div>

  );
}
