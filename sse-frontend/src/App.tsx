import './App.css'
import { AIStreamViewer } from './containers/AIStreamViewer';

function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">

      {/* The container for our streaming feature */}
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 sm:p-8">
        <AIStreamViewer />
      </div>
    </main>
  );
}

export default App
