Reserved keyword for pages. I've implemented the pages were frequently used. Remain everything in this blog.


page	

Makes a route publicly accessible and renders its unique UI.

layout	

Defines shared UI (like headers or sidebars) that wraps child pages and preserves state across navigations.

template	

Similar to layout, but creates a fresh component instance and resets DOM/state on every navigation.

loading	

Automatically wraps a page in a React Suspense boundary to show a loading spinner or skeleton while data loads.

error	

Acts as a React Error Boundary to catch runtime errors in a route segment without crashing the whole app.

global-error	

Catches errors specifically within the root layout.tsx file.

not-found	

Renders a custom 404 UI when a URL doesn't match or when the notFound() function is called.

unauthorized	

Renders a custom UI when the unauthorized() function is triggered (401 errors).

forbidden	

Renders a custom UI when the forbidden() function is triggered (403 errors).

route	

Creates a server-side API endpoint (handling GET, POST, etc.) instead of rendering a UI page.

default	

Renders a fallback UI for Parallel Routes (@slot) when Next.js cannot recover the active state on a hard reload.
