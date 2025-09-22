import type { StreamingState } from "../../hooks/useSSEStreams";

interface StatusIndicatorProps {
  state: StreamingState;
}

// A mapping from the state to the UI text and Tailwind CSS classes
const statusMap: Record<StreamingState, { text: string; className: string }> = {
  idle: { text: 'Ready to stream', className: 'text-gray-500' },
  connecting: { text: 'Connecting to server...', className: 'text-blue-500 animate-pulse' },
  streaming: { text: 'Streaming in progress...', className: 'text-green-600' },
  completed: { text: 'Stream completed successfully', className: 'text-gray-500' },
  error: { text: 'Connection error', className: 'text-red-500 font-bold' },
};

export const StatusIndicator = ({ state }: StatusIndicatorProps) => {
  const { text, className } = statusMap[state];

  return (
    <div className="flex items-center justify-center space-x-2 my-4">
      <span className={`text-sm font-medium ${className}`}>{text}</span>
    </div>
  );
};
