import React, { ReactElement, ReactNode } from 'react';
import { render as rtlRender } from '@testing-library/react';
import { Provider } from 'react-redux';
import myStore from '#components/store';

function renderWithStore(
    ui: ReactElement,
    {
        store = myStore,
        ...renderOptions
    } = {},
) {
    function Wrapper({ children }: {children?: ReactNode}) {
        return <Provider store={store}>{children}</Provider>;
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

// re-export everything
export * from '@testing-library/react';
// override render method
export { renderWithStore, mockServError };
