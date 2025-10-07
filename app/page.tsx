'use client';

import { Pipeline1, Pipeline2, Pipeline3, Pipeline4, AllToolsPipeline } from '@/components/pipelines';
import { ThemeToggle } from '@/components/theme/theme-toggle';

export default function Home() {
  return (
    <div className="min-h-screen p-8 space-y-8">
      <div className="flex justify-between items-center max-w-[1600px] mx-auto">
        <div>
          <h1 className="text-3xl font-bold">AI Image Generation Pipeline</h1>
          <p className="text-muted-foreground">MCP Stability AI → 15 Tools Available</p>
        </div>
        <ThemeToggle />
      </div>

      {/* All Tools Pipeline - Full Width */}
      <div className="max-w-[1600px] mx-auto">
        <AllToolsPipeline />
      </div>

      {/* Original 4 Pipelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1600px] mx-auto">
        <Pipeline1 />
        <Pipeline2 />
        <Pipeline3 />
        <Pipeline4 />
      </div>
    </div>
  );
}

