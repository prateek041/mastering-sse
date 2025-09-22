import type { StreamingState } from "../../hooks/useSSEStreams";

interface AIResponseDisplayProps {
  text: string;
  state: StreamingState;
}

export const AIResponseDisplay = ({ text, state }: AIResponseDisplayProps) => {
  // This is a simple but effective way to ensure the container has a minimum height
  // even when empty, preventing the layout from jumping around.
  const isEmpty = text.length === 0;

  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-50 border border-gray-200 rounded-lg p-6 min-h-[200px] text-gray-800 font-mono whitespace-pre-wrap">
      {isEmpty && <span className="text-gray-400">Waiting for stream to start...</span>}

      {text}

      {/* The "typing" cursor. It only renders while streaming. */}
      {state === 'streaming' && (
        <span className="inline-block w-3 h-5 bg-blue-600 ml-1 animate-pulse" aria-hidden="true" />
      )}
    </div>
  );
};
