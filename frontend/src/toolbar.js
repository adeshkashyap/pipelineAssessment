// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar-panel">
      <div className="toolbar-grid">
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='transform' label='Transform' />
        <DraggableNode type='condition' label='Condition' />
        <DraggableNode type='logger' label='Logger' />
        <DraggableNode type='webhook' label='Webhook' />
        <DraggableNode type='formatter' label='Formatter' />
      </div>
    </div>
  );
};
