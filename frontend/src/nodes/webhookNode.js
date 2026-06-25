// webhookNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const WebhookNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://example.com/webhook');

  return (
    <BaseNode
      id={id}
      title="Webhook"
      subtitle="Send payloads to an external endpoint."
      variant="webhook"
      handles={[
        { id: 'input', type: 'target', position: 'Left', style: { top: '50%' } },
        { id: 'sent', type: 'source', position: 'Right', style: { top: '35%' } },
        { id: 'error', type: 'source', position: 'Right', style: { top: '65%' } },
      ]}
    >
      <div className="node-field">
        <span className="node-field__label">Endpoint URL</span>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="node-field__control"
        />
      </div>
    </BaseNode>
  );
};
