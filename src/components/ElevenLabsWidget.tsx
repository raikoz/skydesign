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
    <>
      <style>{`
        elevenlabs-convai {
          position: fixed !important;
          bottom: 24px !important;
          right: 24px !important;
          top: auto !important;
          left: auto !important;
          z-index: 9999 !important;
        }
      `}</style>
      {/* @ts-ignore - ElevenLabs custom element */}
      <elevenlabs-convai agent-id="agent_1501k9whw5s3esa8ae7gckkpybyn"></elevenlabs-convai>
    </>
  );
};

export default ElevenLabsWidget;
