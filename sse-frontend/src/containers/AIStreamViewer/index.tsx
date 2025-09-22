import { StatusIndicator } from '../../components/StatusIndicator';
import { StreamControls } from '../../components/StreamControls';
import { AIResponseDisplay } from '../../components/AIResponseDisplay';
import { useSSEStream } from '../../hooks/useSSEStreams';

export const AIStreamViewer = () => {
  const { displayedText, streamingState, startStreaming, stopStreaming } = useSSEStream();

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold text-center bg-red-500 mb-2">SSE AI Stream Emulator</h1>
      <p className="text-center text-gray-600 mb-8">
        A React frontend demonstrating a real-time Server-Sent Events stream.
      </p>

      {/* The status indicator */}
      <StatusIndicator state={streamingState} />

      {/* The response display box */}
      <AIResponseDisplay text={displayedText} state={streamingState} />

      {/* The control buttons */}
      <StreamControls
        state={streamingState}
        start={startStreaming}
        stop={stopStreaming}
      />
    </div>
  );
};
