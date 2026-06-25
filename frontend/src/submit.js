// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    (state) => ({ nodes: state.nodes, edges: state.edges }),
    shallow
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const submitPipeline = async () => {
    setLoading(true);
    setError('');

    try {
      console.debug('Submitting pipeline payload', { nodes, edges });
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || 'Server returned an unexpected response.');
      }

      const payload = await response.json();
      setResult(payload);
    } catch (err) {
      setError('Failed to submit pipeline. Please check the backend and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-section">
        <button type="button" onClick={submitPipeline} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit pipeline'}
        </button>
      </div>

      {error ? <div className="submit-error">{error}</div> : null}

      {result ? (
        <div className="alert-backdrop" onClick={() => setResult(null)}>
          <div className="alert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="alert-modal__header">
              <h2>Pipeline Summary</h2>
              <button className="alert-close" onClick={() => setResult(null)}>
                ×
              </button>
            </div>
            <div className="alert-modal__body">
              <div className="alert-row">
                <span>Nodes</span>
                <strong>{result.num_nodes}</strong>
              </div>
              <div className="alert-row">
                <span>Edges</span>
                <strong>{result.num_edges}</strong>
              </div>
              <div className="alert-row">
                <span>Is DAG?</span>
                <strong>{result.is_dag ? 'Yes ✅' : 'No ❌'}</strong>
              </div>
            </div>
            <div className="alert-modal__footer">
              <button className="alert-action" onClick={() => setResult(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
