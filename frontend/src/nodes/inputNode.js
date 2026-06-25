// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      subtitle="Source data for the pipeline."
      variant="input"
      handles={[{ id: 'value', type: 'source', position: 'Right', style: { top: '50%' } }]}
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
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
          className="node-field__control"
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
}
