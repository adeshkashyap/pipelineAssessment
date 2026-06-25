// loggerNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const LoggerNode = ({ id, data }) => {
  const [message, setMessage] = useState(data?.message || 'Log input payload');

  return (
    <BaseNode
      id={id}
      title="Logger"
      subtitle="Capture runtime data for debugging or analytics."
      variant="logger"
      handles={[
        { id: 'input', type: 'target', position: 'Left', style: { top: '50%' } },
        { id: 'output', type: 'source', position: 'Right', style: { top: '50%' } },
      ]}
    >
      <div className="node-field">
        <span className="node-field__label">Message</span>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="node-field__control"
        />
      </div>
    </BaseNode>
  );
};
