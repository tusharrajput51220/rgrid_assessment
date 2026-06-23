import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Moving this outside the component is correct—it prevents recreating the client on every render.
const queryClient = new QueryClient();

export default function HomePage({ children }) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
