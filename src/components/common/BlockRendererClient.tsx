import React, { useEffect } from "react";
interface HtmlContentProps {
  content: string;
}

const HtmlContent: React.FC<HtmlContentProps> = ({ content }) => {
    return (
    <div dangerouslySetInnerHTML={{ __html: content }} />
  );
};


const BlockRendererClient: React.FC<{ content: string }> = ({ content }) => {
  useEffect(() => {
    if (!content) return;

    // Create the script elements
    const script1 = document.createElement('script');
    script1.src = "https://platform.twitter.com/widgets.js";
    script1.async = true;
    script1.charset = "utf-8";
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = 'https://www.instagram.com/embed.js';
    script2.async = true;
    document.body.appendChild(script2);

    return () => {
      document.body.removeChild(script1);
      document.body.removeChild(script2);
    };

  }, [content]);

  if (!content) return null;
  return (
    <HtmlContent
      content={content}
    ></HtmlContent>
  );
};

export default BlockRendererClient;
