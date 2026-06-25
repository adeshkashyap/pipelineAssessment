import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <div className="app-label">VectorShift</div>
          <h1 className="app-title">Pipeline builder</h1>
          <p className="app-description">
            Drag nodes onto the canvas, connect the flow, and submit for DAG validation.
          </p>
        </div>
      </header>
      <PipelineToolbar />
      <main className="app-content">
        <PipelineUI />
      </main>
      <SubmitButton />
    </div>
  );
}

export default App;
