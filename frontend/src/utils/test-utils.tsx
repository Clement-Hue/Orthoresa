import React, { ReactElement, ReactNode } from 'react';
import { render as rtlRender } from '@testing-library/react';
import { Provider } from 'react-redux';
import {
    rootReducer, storeMiddlewares,
} from 'store';
import { createTheme, ThemeProvider } from '@mui/material';
import theme from 'theme';
import { createStore } from 'redux';

function render(
    ui: ReactElement,
    {
        store = createStore(rootReducer, storeMiddlewares),
        ...renderOptions
    } = {},
) {
    function Wrapper({ children }: {children?: ReactNode}) {
        return (
            <Provider store={store}>
                <ThemeProvider theme={createTheme(theme)}>
                    {children}
                </ThemeProvider>
            </Provider>
        );
    }
    return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
}

function mockServError(...err: {msg: string, field?: string}[]) {
    return {
        response: {
            data: { errors: err.map((e) => ({ message: e.msg, field: e.field })) },
        },
    };
}

// override render method
export { render, mockServError };
