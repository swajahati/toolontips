"use client";

import { useEffect } from "react";
import { agentTools, runAgentTool } from "@/lib/agent-tools";

interface ModelContextTool {
  name: string;
  title: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => unknown | Promise<unknown>;
}

interface ModelContext {
  registerTool(
    tool: ModelContextTool,
    options?: { signal?: AbortSignal },
  ): Promise<unknown>;
  waitForToolsUntil?(promise: Promise<unknown>): void;
}

type ModelContextHost = { modelContext?: ModelContext };

export function WebMcpTools() {
  useEffect(() => {
    const documentHost = document as Document & ModelContextHost;
    const navigatorHost = navigator as Navigator & ModelContextHost;
    const modelContext = documentHost.modelContext ?? navigatorHost.modelContext;

    if (!modelContext || typeof modelContext.registerTool !== "function") return;

    const controller = new AbortController();
    const registration = Promise.all(
      agentTools.map((tool) =>
        modelContext.registerTool(
          {
            name: tool.name,
            title: tool.title,
            description: tool.description,
            inputSchema: tool.inputSchema,
            annotations: { readOnlyHint: true },
            execute: (input) => runAgentTool(tool.name, input),
          },
          { signal: controller.signal },
        ),
      ),
    )
      .then(() => undefined)
      .catch(() => undefined);

    modelContext.waitForToolsUntil?.(registration);

    return () => controller.abort();
  }, []);

  return null;
}
