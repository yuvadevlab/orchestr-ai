import type { Metadata } from "next";
import React from "react";
import { ConfigProvider, Toaster } from "@orchestr-ai/ui";
import { APP_ID } from "@/lib/routes";
import { AppQueryProvider } from "@/lib/providers";
import { AuthProvider } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "OrchestrAI Cowork — Universal Autonomous AI Agent Workspace",
  description:
    "Universal Autonomous AI Agent & Cowork Platform for research, document creation, engineering, and data analytics.",
};

/**
 * Root Layout for OrchestrAI Console application.
 *
 * WHY ConfigProvider only (no local ThemeProvider):
 *   ConfigProvider from @orchestr-ai/ui sets data-brand="orchestr-ai" AND
 *   data-theme="orchestr-ai-dark/light" on <html>. Our theme CSS (orchestr-ai.css)
 *   scopes tokens to those exact selectors. A second ThemeProvider that also
 *   writes class="dark/light" conflicts and causes light mode to appear broken.
 */
export default function RootLayout({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ConfigProvider brand={APP_ID} defaultTheme="dark" storageKey={`${APP_ID}-theme`}>
          <AppQueryProvider>
            <AuthProvider>
              {children}
              <Toaster />
            </AuthProvider>
          </AppQueryProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
