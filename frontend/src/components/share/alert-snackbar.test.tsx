import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import { AlertSnackbarProvder, useAlertSnackbar } from './alert-snackbar';

describe('alert snackbar', () => {
    it('should open the snackbar', async () => {
        const ChildComponent = () => {
            const { alertMessage } = useAlertSnackbar();
            return (
                <button
                    aria-label="close-notification"
                    type="button"
                    onClick={() => alertMessage('success', 'mon message')}
                />
            );
        };
        const { queryByRole, getByRole, queryByText } = render(
            <AlertSnackbarProvder duration={1}>
                <ChildComponent />
            </AlertSnackbarProvder>,
        );
        expect(queryByRole('alert', { name: 'success' })).not.toBeInTheDocument();
        fireEvent.click(getByRole('button'));
        expect(queryByRole('alert', { name: 'success' })).toBeInTheDocument();
        expect(queryByText('mon message')).toBeInTheDocument();
        await waitFor(() => {
            expect(queryByRole('alert', { name: 'success' })).not.toBeInTheDocument();
        });
    });

    it('should show multiple message', () => {
        const ChildComponent = () => {
            const { alertMessage } = useAlertSnackbar();
            return (
                <button
                    aria-label="close-notification"
                    type="button"
                    onClick={() => alertMessage('success', {
                        msg: 'mon message 1',
                        msg2: 'mon message 2',
                    })}
                />
            );
        };
        const {
            queryByRole, getByRole, queryAllByRole, queryByText,
        } = render(
            <AlertSnackbarProvder>
                <ChildComponent />
            </AlertSnackbarProvder>,
        );
        expect(queryByRole('alert', { name: 'success' })).not.toBeInTheDocument();
        fireEvent.click(getByRole('button'));
        expect(queryAllByRole('alert', { name: 'success' })).toHaveLength(2);
        expect(queryByText('mon message 1')).toBeInTheDocument();
        expect(queryByText('mon message 2')).toBeInTheDocument();
    });

    it('should show default message', () => {
        const ChildComponent = () => {
            const { alertMessage } = useAlertSnackbar();
            return (
                <button
                    aria-label="close-notification"
                    type="button"
                    onClick={() => alertMessage('success')}
                />
            );
        };
        const { queryByRole, getByRole, queryByText } = render(
            <AlertSnackbarProvder>
                <ChildComponent />
            </AlertSnackbarProvder>,
        );
        expect(queryByRole('alert', { name: 'success' })).not.toBeInTheDocument();
        fireEvent.click(getByRole('button'));
        expect(queryByRole('alert', { name: 'success' })).toBeInTheDocument();
        expect(queryByText(/modification effectuée !/i)).toBeInTheDocument();
    });
});
