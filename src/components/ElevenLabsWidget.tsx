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

  // Just loads the script, widget is rendered inline in Hero
  return null;
};

export default ElevenLabsWidget;
