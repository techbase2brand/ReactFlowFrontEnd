
import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';


export const nodeRegistry = {
  note: (props) => (
    <BaseNode {...props} label="Note" handles={[{ type: 'target', position: Position.Left, id: 'in' }]}>
      <textarea placeholder="Write here..." />
    </BaseNode>
  ),
  timer: (props) => (
    <BaseNode {...props} label="Timer" handles={[{ type: 'source', position: Position.Right, id: 'out' }]}>
      <input type="number" placeholder="Seconds" />
    </BaseNode>
  ),
  database: (props) => (
    <BaseNode {...props} label="Database" handles={[{ type: 'target', position: Position.Top, id: 'in' }, { type: 'source', position: Position.Bottom, id: 'out' }]}>
      <select><option>SQL</option><option>NoSQL</option></select>
    </BaseNode>
  ),
  
};