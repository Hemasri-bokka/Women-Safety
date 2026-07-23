import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/guardian/Navbar";
import { Starfield } from "@/components/guardian/Starfield";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-galaxy px-4">
      <div className="max-w-md text-center glass-strong rounded-2xl p-10">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Signal lost</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This coordinate is not on the GuardianSphere grid.
        </p>
        <a href="/" className="mt-6 inline-block rounded-full px-6 py-2.5 text-sm font-medium bg-primary text-primary-foreground glow-cyan">
          Return to base
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-galaxy px-4">
      <div className="max-w-md text-center glass-strong rounded-2xl p-10">
        <h1 className="text-xl font-semibold">System interference detected</h1>
        <p className="mt-2 text-sm text-muted-foreground">Recalibrating uplink…</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-full px-6 py-2.5 text-sm font-medium bg-primary text-primary-foreground glow-cyan"
        >
          Retry uplink
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "GuardianSphere AI — Women's Safety Intelligence" },
      { name: "description", content: "AI-powered command center for real-time women's safety: 3D risk mapping, safe routing, emergency SOS, and community intelligence." },
      { name: "theme-color", content: "#050816" },
      { property: "og:title", content: "GuardianSphere AI" },
      { property: "og:description", content: "The world's most advanced AI safety platform for women — a holographic command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen bg-galaxy overflow-hidden">
        <Starfield />
        <Navbar />
        <main className="relative z-10">
          <Outlet />
        </main>
      </div>
    </QueryClientProvider>
  );
}
