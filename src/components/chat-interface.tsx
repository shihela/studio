'use client';

import { RecommendationTool } from './recommendation-tool';

export function ChatInterface() {
  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col h-[calc(100vh-4.6rem)]">
        <RecommendationTool />
    </div>
  );
}
