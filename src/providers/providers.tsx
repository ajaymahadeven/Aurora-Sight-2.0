'use client';

import type React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import ServiceWorkerRegister from '@/components/shell/ServiceWorkerRegister';
import { SettingsProvider } from '@/providers/settings-provider';
import { ThemeProvider } from '@/providers/theme-provider';

const queryClient = new QueryClient();

export const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <SettingsProvider>{children}</SettingsProvider>
            </ThemeProvider>

            <ServiceWorkerRegister />
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
};
