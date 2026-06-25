// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      subtitle="Generate responses from a language model."
      handles={[
        { id: 'system', type: 'target', position: 'Left', style: { top: '35%' } },
        { id: 'prompt', type: 'target', position: 'Left', style: { top: '65%' } },
        { id: 'response', type: 'source', position: 'Right', style: { top: '50%' } },
      ]}
    >
      <div style={{ color: '#cbd5e1', lineHeight: 1.5 }}>
        Use this node to feed prompt text and system instructions into a language model.
      </div>
    </BaseNode>
  );
}
