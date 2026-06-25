// conditionNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'input.length > 10');

  return (
    <BaseNode
      id={id}
      title="Condition"
      subtitle="Route the flow based on a true/false expression."
      variant="condition"
      handles={[
        { id: 'input', type: 'target', position: 'Left', style: { top: '40%' } },
        { id: 'true', type: 'source', position: 'Right', style: { top: '30%' } },
        { id: 'false', type: 'source', position: 'Right', style: { top: '70%' } },
      ]}
    >
      <div className="node-field">
        <span className="node-field__label">Condition</span>
        <input
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="node-field__control"
        />
      </div>
    </BaseNode>
  );
};
