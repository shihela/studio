'use client';

import { RecommendationTool } from './recommendation-tool';

export function ChatInterface() {
  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col h-[calc(100vh-4rem)]">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24">
        <RecommendationTool />
      </div>
    </div>
  );
}
