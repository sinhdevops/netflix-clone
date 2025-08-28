/* eslint-disable @typescript-eslint/no-explicit-any */
import { QueryClient } from '@tanstack/react-query';
const queryConfig = {
    queries: {
        useErrorBoundary: true,
        refetchOnWindowFocus: false,
        retry: false
    }
};
export const queryClient = new QueryClient({ defaultOptions: queryConfig });
//# sourceMappingURL=react-query.config.js.map