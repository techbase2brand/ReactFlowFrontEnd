// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode  type='note' label='notes'/>
                <DraggableNode  type='timer' label='timer'/>
                <DraggableNode  type='database' label='database'/>
                <DraggableNode  type='api' label='api'/>
                <DraggableNode  type='email' label='email'/>
               
                
            </div>
        </div>
    );
};
