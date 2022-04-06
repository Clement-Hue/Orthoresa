import React from 'react';
import * as api from 'api';
import { mocked } from 'jest-mock';
import {
    fireEvent, render, RenderResult, screen, waitFor,
} from '@testing-library/react';
import { mockServError } from 'test-utils';
import { AlertSnackbarProvder } from 'components/share/alert-snackbar';
import { createTheme, ThemeProvider } from '@mui/material';
import SettingsPage from './settings-page';

jest.mock('api');
const mockApi = mocked(api);

describe('doctor setting page', () => {
    let fixture: RenderResult;

    beforeEach(async () => {
        mockApi.getDoctorSetting.mockResolvedValue(
            {
                nbOpenWeek: 0,
                days: [
                    {
                        name: 'mon',
                        activate: true,
                        start: '08:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 55,
                    },
                    {
                        name: 'tue',
                        activate: true,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 56,
                    },
                    {
                        name: 'wed',
                        activate: true,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 57,
                    },
                    {
                        name: 'thu',
                        activate: false,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 58,
                    },
                    {
                        name: 'fri',
                        activate: true,
                        start: '09:00:00',
                        end: '17:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 59,
                    },
                    {
                        name: 'sat',
                        activate: true,
                        start: '09:00:00',
                        end: '18:00:00',
                        startBreak: '12:00:00',
                        endBreak: '14:00:00',
                        id: 60,
                    },
                ],
            },
        );
        fixture = render(
            <ThemeProvider theme={createTheme()}>
                <AlertSnackbarProvder>
                    <SettingsPage />
                </AlertSnackbarProvder>
                ,
            </ThemeProvider>,
        );
        expect(fixture.queryByRole('progressbar')).toBeInTheDocument();
        await waitFor(() => {
            expect(fixture.queryByLabelText(/ouverture de la plage/i)).toBeInTheDocument();
        });
    });

    it('should change setting', async () => {
        const { getAllByLabelText, getByRole } = fixture;
        const saveButton = getByRole('button', { name: /enregistrer/i });
        expect(saveButton).toBeDisabled();
        fireEvent.change(getAllByLabelText(/fin de la journée/i)[1], { target: { value: '18:00:00' } });
        expect(getAllByLabelText(/fin de la journée/i)[1]).toHaveValue('18:00:00');
        expect(saveButton).toBeEnabled();
        fireEvent.click(getAllByLabelText(/activer la journée/i)[0]);
        fireEvent.change(getAllByLabelText(/début de la journée/i)[2], { target: { value: '07:00:00' } });
        fireEvent.change(getAllByLabelText(/début de la pause/i)[4], { target: { value: '11:00:00' } });
        fireEvent.change(getAllByLabelText(/fin de la pause/i)[5], { target: { value: '13:00:00' } });
        fireEvent.mouseDown(getByRole('button', { name: /ouverture de la plage/i }));
        fireEvent.click(getByRole('option', { name: /4 semaines/i }));
        fireEvent.click(saveButton);
        await waitFor(() => {
            expect(mockApi.updateDoctorSetting).toHaveBeenCalledWith(
                {
                    nbOpenWeek: 4,
                    days: [
                        {
                            name: 'mon',
                            activate: false,
                            start: '08:00:00',
                            end: '17:00:00',
                            startBreak: '12:00:00',
                            endBreak: '14:00:00',
                            id: 55,
                        },
                        {
                            name: 'tue',
                            activate: true,
                            start: '09:00:00',
                            end: '18:00:00',
                            startBreak: '12:00:00',
                            endBreak: '14:00:00',
                            id: 56,
                        },
                        {
                            name: 'wed',
                            activate: true,
                            start: '07:00:00',
                            end: '17:00:00',
                            startBreak: '12:00:00',
                            endBreak: '14:00:00',
                            id: 57,
                        },
                        {
                            name: 'thu',
                            activate: false,
                            start: '09:00:00',
                            end: '17:00:00',
                            startBreak: '12:00:00',
                            endBreak: '14:00:00',
                            id: 58,
                        },
                        {
                            name: 'fri',
                            activate: true,
                            start: '09:00:00',
                            end: '17:00:00',
                            startBreak: '11:00:00',
                            endBreak: '14:00:00',
                            id: 59,
                        },
                        {
                            name: 'sat',
                            activate: true,
                            start: '09:00:00',
                            end: '18:00:00',
                            startBreak: '12:00:00',
                            endBreak: '13:00:00',
                            id: 60,
                        },
                    ],
                },
            );
            expect(screen.queryByRole('alert', { name: 'success' })).toBeInTheDocument();
            expect(getByRole('button', { name: /enregistrer/i })).toBeDisabled();
            expect(getAllByLabelText(/activer la journée/i)[0]).not.toBeChecked();
        });
    });

    it('should show server error', async () => {
        const { getByRole, getAllByLabelText } = fixture;
        mockApi.updateDoctorSetting.mockRejectedValueOnce(mockServError({ msg: 'invalid setting' }));
        const saveButton = getByRole('button', { name: /enregistrer/i });
        expect(saveButton).toBeDisabled();
        expect(getAllByLabelText(/début de la journée/i)[2]).toHaveValue('09:00:00');
        fireEvent.change(getAllByLabelText(/début de la journée/i)[2], { target: { value: '07:00:00' } });
        expect(saveButton).toBeEnabled();
        fireEvent.click(saveButton);
        await waitFor(() => {
            expect(mockApi.updateDoctorSetting).toHaveBeenCalled();
            const alert = screen.queryByRole('alert', { name: 'error' });
            expect(alert).toBeInTheDocument();
            expect(alert).toHaveTextContent(/invalid setting/i);
        });
    });

    it('should disable time inputs when day is deactivated', async () => {
        const { getAllByLabelText, getByRole } = fixture;
        expect(getAllByLabelText(/début de la journée/i)[1]).toBeEnabled();
        expect(getAllByLabelText(/fin de la journée/i)[1]).toBeEnabled();
        expect(getAllByLabelText(/début de la pause/i)[1]).toBeEnabled();
        expect(getAllByLabelText(/fin de la pause/i)[1]).toBeEnabled();
        fireEvent.click(getAllByLabelText(/activer la journée/i)[1]);
        await waitFor(() => {
            expect(getAllByLabelText(/activer la journée/i)[1]).not.toBeChecked();
            expect(getAllByLabelText(/début de la journée/i)[1]).toBeDisabled();
            expect(getAllByLabelText(/fin de la journée/i)[1]).toBeDisabled();
            expect(getAllByLabelText(/début de la pause/i)[1]).toBeDisabled();
            expect(getAllByLabelText(/fin de la pause/i)[1]).toBeDisabled();
            expect(getByRole('button', { name: /enregistrer/i })).toBeEnabled();
        });
    });
});
