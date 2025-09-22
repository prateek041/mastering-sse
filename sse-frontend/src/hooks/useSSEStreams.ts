import { useCallback, useRef, useState } from "react";
import { SSE_STREAM_URL } from "../constants/api";

export type StreamingState = 'idle' | 'connecting' | 'streaming' | 'completed' | 'error';

// Shpate of the data and functions that our hook will provide
// to components.
export interface SSEStreamState {
  displayedText: string;
  streamingState: StreamingState;
  startStreaming: () => void;
  stopStreaming: () => void;
}

export const useSSEStream = (): SSEStreamState => {
  const [displayedText, setDisplayedText] = useState<string>('');
  const [streamingState, setStreamingState] = useState<StreamingState>('idle');

  const eventSourceRef = useRef<EventSource | null>(null);

  const stopStreaming = useCallback(() => {
    if (eventSourceRef.current) {
      console.log('Closing EventSource connection.');
      eventSourceRef.current.close();
      eventSourceRef.current = null;
      // Only mark as 'completed' if we were actively streaming. Otherwise, back to 'idle'.
      setStreamingState(prevState => (prevState === 'streaming' ? 'completed' : 'idle'));
    }
  }, []);

  const startStreaming = useCallback(() => {
    // Prevent creating multiple connections
    if (eventSourceRef.current) return;

    console.log('Initializing EventSource...');
    setDisplayedText('');
    setStreamingState('connecting');

    const eventSource = new EventSource(SSE_STREAM_URL);
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      console.log('SSE connection opened.');
      setStreamingState('streaming');
    };

    eventSource.onmessage = (event) => {
      const parsedData = JSON.parse(event.data);
      const textChunk = parsedData.text || '';

      // Append new text chunks to the existing state
      setDisplayedText(prevText => prevText + textChunk);
    };

    eventSource.onerror = () => {
      console.error('EventSource error.');
      // The 'onerror' event also fires when the server closes the connection.
      // We can check the readyState to differentiate.
      if (eventSource.readyState === EventSource.CLOSED) {
        console.log('Stream closed by server.');
        setStreamingState('completed');
      } else {
        setStreamingState('error');
      }
      // No matter the cause of the error/closure, we clean up.
      stopStreaming();
    };

  }, [stopStreaming]); // Depends on our stable stopStreaming function

  return { displayedText, streamingState, startStreaming, stopStreaming };
}
