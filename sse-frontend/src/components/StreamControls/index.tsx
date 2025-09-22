import type { StreamingState } from "../../hooks/useSSEStreams";

interface StreamControlsProps {
  state: StreamingState;
  start: () => void;
  stop: () => void;
}

export const StreamControls = ({ state, start, stop }: StreamControlsProps) => {
  const isStreaming = state === 'connecting' || state === 'streaming';

  // Base classes for all buttons
  const baseButtonClasses = "px-6 py-2 font-semibold rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors";

  // Specific classes for each button state
  const startButtonClasses = isStreaming
    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
    : "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500";

  const stopButtonClasses = isStreaming
    ? "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
    : "bg-gray-300 text-gray-500 cursor-not-allowed";

  return (
    <div className="flex justify-center space-x-4 my-6">
      <button
        onClick={start}
        disabled={isStreaming}
        className={`${baseButtonClasses} ${startButtonClasses}`}
      >
        Start Streaming
      </button>
      <button
        onClick={stop}
        disabled={!isStreaming}
        className={`${baseButtonClasses} ${stopButtonClasses}`}
      >
        Stop Streaming
      </button>
    </div>
  );
};
