
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';


export const nodeRegistry = {
  note: (props) => (
    <BaseNode {...props} label="Note" handles={[{ type: 'target', position: Position.Left, id: 'in' }]}>
      <textarea style={{width : '90%'}} placeholder="Write here..." />
    </BaseNode>
  ),
  timer: (props) => (
    <BaseNode {...props} label="Timer" handles={[{ type: 'source', position: Position.Right, id: 'out' }]}>
      <input style={{minHeight: 'unset'}} type="number" placeholder="Seconds" />
    </BaseNode>
  ),
  database: (props) => (
    <BaseNode {...props} label="Database" handles={[{ type: 'target', position: Position.Top, id: 'in' }, { type: 'source', position: Position.Bottom, id: 'out' }]}>
      <select><option>SQL</option><option>NoSQL</option></select>
    </BaseNode>
  ),
  email: (props) => (
    <BaseNode {...props} label="Email Notification" handles={[{ type: 'target', position: Position.Left, id: 'email-in' },{ type: 'source', position: Position.Right, id: 'email-out' }]}>
      <input type="email" placeholder="recipient@example.com" style={{ width: '90%' }} />
    </BaseNode>
  ),

 


  
  api: (props) => (
    <BaseNode {...props} label="API Endpoint" handles={[
      { type: 'target', position: Position.Left, id: 'api-req' },
      { type: 'source', position: Position.Right, id: 'api-res' }
    ]}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <select style={{ fontSize: '10px' }}><option>GET</option><option>POST</option></select>
        <input style={{ fontSize: '10px' }} placeholder="https://api.v1/..." />
      </div>
    </BaseNode>
  ),
  
  
};