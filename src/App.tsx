import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';

const queryClient = new QueryClient();

function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="max-w-xl space-y-4 p-8 text-center">
        <h1 className="text-3xl font-semibold">Sentri Template</h1>
        <p className="text-muted-foreground">
          Vite + React 18 + TypeScript strict + Tailwind v3 + shadcn/ui-ready + Supabase + TanStack Query + React Router.
        </p>
        <p className="text-sm text-muted-foreground">
          Lege deine Routen in <code className="rounded bg-muted px-1.5 py-0.5">src/App.tsx</code> an und Features in{' '}
          <code className="rounded bg-muted px-1.5 py-0.5">src/features/</code>.
        </p>
      </div>
    </main>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
