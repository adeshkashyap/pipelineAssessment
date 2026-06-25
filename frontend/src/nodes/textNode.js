// textNode.js

import { useState, useRef, useLayoutEffect } from 'react';
import { BaseNode } from './BaseNode';

const VARIABLE_PATTERN = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

const extractVariables = (value) => {
  const matches = new Set();
  let match;

  while ((match = VARIABLE_PATTERN.exec(value)) !== null) {
    matches.add(match[1]);
  }

  return Array.from(matches);
};

export const TextNode = ({ id, data }) => {
  const initialText = data?.text || '{{input}}';
  const [currText, setCurrText] = useState(initialText);
  const [variables, setVariables] = useState(extractVariables(initialText));
  const [dimensions, setDimensions] = useState({ width: 300, height: 150 });
  const textareaRef = useRef(null);

  useLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = 'auto';
    const computedHeight = Math.max(el.scrollHeight, 90);
    const computedWidth = Math.min(Math.max(el.scrollWidth + 44, 260), 420);

    setDimensions({ width: computedWidth, height: computedHeight + 82 });
  }, [currText]);

  const handleTextChange = (event) => {
    const nextText = event.target.value;
    setCurrText(nextText);
    setVariables(extractVariables(nextText));
  };

  const variableHandles = variables.map((variable, index) => ({
    id: variable,
    type: 'target',
    position: 'Left',
    label: variable,
    labelStyle: {
      left: -118,
      transform: 'translateY(-50%)',
      top: `${32 + index * 18}%`,
    },
    style: { top: `${32 + index * 18}%` },
    color: '#38bdf8',
  }));

  return (
    <BaseNode
      id={id}
      title="Text"
      subtitle="Compose or transform text content."
      variant="text"
      style={{ width: dimensions.width, minHeight: dimensions.height, maxWidth: 450 }}
      handles={[
        ...variableHandles,
        { id: 'output', type: 'source', position: 'Right', style: { top: '50%' }, color: '#f472b6' },
      ]}
    >
      <div className="node-field">
        <span className="node-field__label">Text</span>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="node-field__textarea"
          rows={1}
        />
      </div>
    </BaseNode>
  );
}
