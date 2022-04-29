import React, { ReactElement, ReactNode } from 'react';
import { createStore } from 'redux';
import { AppState, rootReducer, storeMiddlewares } from 'store';
import { Provider } from 'react-redux';
import { createTheme, ThemeProvider } from '@mui/material';
import theme from 'theme';
import { render as rtlRender } from '@testing-library/react';
import { QueryClient, QueryClientProvider, setLogger } from 'react-query';
import { AlertSnackbarProvder } from 'components/share/alert-snackbar';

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
        const queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false, cacheTime: Infinity },
            },
        });
        setLogger({
            log: console.log,
            warn: console.warn,
            error: () => {},
        });
        return (
            <Provider store={store}>
                <AlertSnackbarProvder>
                    <ThemeProvider theme={createTheme(theme)}>
                        <QueryClientProvider client={queryClient}>
                            {children}
                        </QueryClientProvider>
                    </ThemeProvider>
                </AlertSnackbarProvder>
            </Provider>
        );
    }
    return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
}
