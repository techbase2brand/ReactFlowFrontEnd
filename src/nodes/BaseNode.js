// BaseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, children, handles }) => {
  return (
    <div style={{ padding: '10px', border: '1px solid #777', borderRadius: '5px', background: '#fff', minWidth: '150px' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '5px', borderBottom: '1px solid #eee' }}>{label}</div>
      <div>{children}</div>
      {handles.map((h, idx) => (
        <Handle
          key={`${id}-${idx}`}
          type={h.type} 
          position={h.position}
          id={`${id}-${h.id}`}
          style={h.style}
        />
      ))}
    </div>
  );
};