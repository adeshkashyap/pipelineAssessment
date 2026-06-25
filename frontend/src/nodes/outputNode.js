// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      subtitle="Capture result data from the pipeline."
      variant="output"
      handles={[{ id: 'value', type: 'target', position: 'Left', style: { top: '50%' } }]}
    >
      <div className="node-field">
        <span className="node-field__label">Name</span>
        <input
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          className="node-field__control"
        />
      </div>
      <div className="node-field">
        <span className="node-field__label">Type</span>
        <select
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
          className="node-field__control"
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </BaseNode>
  );
}
