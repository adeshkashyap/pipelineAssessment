// formatterNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FormatterNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || 'Title Case');

  return (
    <BaseNode
      id={id}
      title="Formatter"
      subtitle="Standardize text output with a common format."
      variant="formatter"
      handles={[
        { id: 'input', type: 'target', position: 'Left', style: { top: '45%' } },
        { id: 'output', type: 'source', position: 'Right', style: { top: '45%' } },
      ]}
    >
      <div className="node-field">
        <span className="node-field__label">Format</span>
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          className="node-field__control"
        >
          <option>Title Case</option>
          <option>Sentence Case</option>
          <option>Lowercase</option>
          <option>Uppercase</option>
        </select>
      </div>
    </BaseNode>
  );
};
