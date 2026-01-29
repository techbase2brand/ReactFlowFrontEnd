// BaseNode.js
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  label,
  children,
  handles,
  headerColor = "#f9fafb",
  handleColor = "#6b7280",
  textColor = "#111827",
}) => {
  return (
    <div
    
      style={{
        minWidth: 200,
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        fontFamily: "Inter, sans-serif",
        position: "relative",
      }}
    >
      <div
      className='bg-primary'
        style={{
          padding: "6px 10px",
          fontWeight: 600,
          fontSize: 13,
          color: '#fff',
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
        }}
      >
        {label}
      </div>

      <div style={{ padding: 10 }}>{children}</div>

      {handles.map((h, idx) => (
        <Handle
          key={`${id}-${idx}`}
          type={h.type}
          position={h.position}
          id={`${id}-${h.id}`}
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            border: "2px solid white",
            background: handleColor,
            ...h.style,
          }}
        />
      ))}
    </div>
  );
};
