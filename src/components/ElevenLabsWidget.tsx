import { useEffect } from "react";

const ElevenLabsWidget = () => {
  useEffect(() => {
    // Load the ElevenLabs script
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed@beta";
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        'script[src="https://unpkg.com/@elevenlabs/convai-widget-embed@beta"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* @ts-ignore - ElevenLabs custom element */}
      <elevenlabs-convai agent-id="agent_1501k9whw5s3esa8ae7gckkpybyn"></elevenlabs-convai>
    </div>
  );
};

export default ElevenLabsWidget;
