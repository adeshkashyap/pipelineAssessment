// transformNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [expression, setExpression] = useState(data?.expression || 'input.toUpperCase()');

  return (
    <BaseNode
      id={id}
      title="Transform"
      subtitle="Modify text values with a simple expression."
      variant="transform"
      handles={[
        { id: 'input', type: 'target', position: 'Left', style: { top: '35%' } },
        { id: 'output', type: 'source', position: 'Right', style: { top: '50%' } },
      ]}
    >
      <div className="node-field">
        <span className="node-field__label">Expression</span>
        <input
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          className="node-field__control"
        />
      </div>
    </BaseNode>
  );
};
