import React, { ReactElement, ReactNode } from 'react';
import { createStore } from 'redux';
import { AppState, rootReducer, storeMiddlewares } from 'store';
import { Provider } from 'react-redux';
import { createTheme, ThemeProvider } from '@mui/material';
import theme from 'theme';
import { render as rtlRender } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from 'react-query';
import queryClientConfig from 'query-client.config.';

export function createTestStore(state: Partial<AppState> = {}) {
    return createStore(rootReducer, state, storeMiddlewares);
}

export function render(
    ui: ReactElement,
    {
        store = createTestStore(),
        ...renderOptions
    } = {},
) {
    function Wrapper({ children }: {children?: ReactNode}) {
        const queryClient = new QueryClient(queryClientConfig);
        return (
            <Provider store={store}>
                <ThemeProvider theme={createTheme(theme)}>
                    <QueryClientProvider client={queryClient}>
                        {children}
                    </QueryClientProvider>
                </ThemeProvider>
            </Provider>
        );
    }
    return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
}
