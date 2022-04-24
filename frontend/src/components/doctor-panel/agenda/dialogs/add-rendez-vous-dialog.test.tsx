import React from 'react';
import {
    fireEvent, waitFor, screen,
} from '@testing-library/react';
import { mockServError, render } from 'test-utils';
import AddEventDialog from 'components/doctor-panel/agenda/dialogs/add-event-dialog';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { messages } from 'utils';
import { RendezVous } from 'types';
import moment from 'moment';
import { when } from 'jest-when';

jest.mock('api');
const mockApi = mocked(api);
const rdvData: RendezVous = {
    start: '2022-01-20T10:30',
    end: '2022-01-20T11:40',
    confirm: true,
    id: 1,
    patient: {
        id: 1,
        firstname: 'Pierre',
        lastname: 'Ninet',
    },
    takeBy: 'Doctor',
    comment: 'un commentaire',
};
const handleClose = jest.fn();
const handleAddedRdv = jest.fn();
async function renderDialog({ start = '2017-05-24T10:30', end = '2017-05-24T11:45' } = {}) {
    const fixture = render(
        <AddEventDialog
            open
            onClose={handleClose}
            start={start}
            end={end}
            onAddedRdv={handleAddedRdv}
        />,
    );
    await waitFor(() => {
        expect(fixture.queryByRole('combobox')).toBeInTheDocument();
    });
    return fixture;
}

describe('Add rendez-vous dialog', () => {
    beforeEach(() => {
        when(mockApi.getPatients).calledWith({
            isActive: true,
            sort: [{ by: 'lastname', order: 'asc' },
                { by: 'firstname', order: 'asc' }],
        }).mockReturnValue([
            {
                id: 1,
                firstname: 'Pierre',
                lastname: 'Ninet',
                isActive: true,
                email: 'pierre@hotmail.fr',
                rdvDuration: 1800,
            },
            {
                id: 2,
                firstname: 'Chloé',
                lastname: 'Rami',
                isActive: true,
                email: 'chloe@hotmail.fr',
                rdvDuration: 1800,
            },
        ]);
    });

    it('should display init start and end', async () => {
        const { getByLabelText } = await renderDialog();
        expect(getByLabelText(/date et heure de début/i)).toHaveValue('2017-05-24T10:30');
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue('2017-05-24T11:45');
    });

    it('should close the dialog when clicking cancel', async () => {
        const { getByRole } = await renderDialog();
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(handleClose).toHaveBeenCalled();
    });

    it('should enable renew input', async () => {
        const { getByLabelText } = await renderDialog();
        expect(getByLabelText(/nombre de semaine/i)).toHaveValue(null);
        expect(getByLabelText(/nombre de semaine/i)).not.toBeEnabled();
        fireEvent.click(getByLabelText(/renouveler/i));
        expect(getByLabelText(/nombre de semaine/i)).toBeEnabled();
        expect(getByLabelText(/nombre de semaine/i)).toHaveValue(1);
        fireEvent.change(getByLabelText(/nombre de semaine/i), { target: { value: 4 } });
        fireEvent.click(getByLabelText(/renouveler/i));
        await waitFor(() => {
            expect(getByLabelText(/nombre de semaine/i)).toHaveValue(null);
        });
    });

    it('should add a rendez-vous', async () => {
        const { getByLabelText, getByRole } = await renderDialog();
        mockApi.createRdv.mockResolvedValue(rdvData);
        const autocomplete = getByRole('combobox');
        fireEvent.keyDown(autocomplete, { key: 'ArrowDown' });
        fireEvent.click(screen.getAllByRole('option')[0]);
        expect(autocomplete).toHaveDisplayValue(/pierre ninet/i);
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: rdvData.start } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: rdvData.end } },
        );
        fireEvent.change(getByLabelText(/commentaire/i), { target: { value: rdvData.comment } });
        fireEvent.click(getByLabelText(/confirmer le rendez-vous/i));
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(mockApi.createRdv).toHaveBeenCalledWith({
                start: new Date(rdvData.start),
                end: new Date(rdvData.end),
                confirm: true,
                comment: rdvData.comment,
                patient: 1,
            });
            expect(mockApi.renewRdv).not.toHaveBeenCalled();
            expect(handleAddedRdv).toHaveBeenCalledWith([rdvData]);
            expect(handleClose).toHaveBeenCalled();
        });
    });

    it('should display dates with dates iso string pass as props', async () => {
        const { getByLabelText } = await renderDialog({
            start: new Date(rdvData.start).toISOString(),
            end: new Date(rdvData.end).toISOString(),
        });
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(rdvData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(rdvData.end);
    });

    it('should add a rendez-vous with renew', async () => {
        const { getByLabelText, getByRole } = await renderDialog();
        const listAddedRdv = [{
            ...rdvData,
            start: moment(rdvData.start).add(1, 'weeks').toISOString(),
            end: moment(rdvData.end).add(1, 'weeks').toISOString(),
        }, {
            ...rdvData,
            start: moment(rdvData.start).add(2, 'weeks').toISOString(),
            end: moment(rdvData.end).add(2, 'weeks').toISOString(),
        }];
        mockApi.createRdv.mockResolvedValue(rdvData);
        mockApi.renewRdv.mockResolvedValue(listAddedRdv);
        const autocomplete = getByRole('combobox');
        fireEvent.keyDown(autocomplete, { key: 'ArrowDown' });
        fireEvent.click(screen.getAllByRole('option')[0]);
        expect(autocomplete).toHaveDisplayValue(/pierre ninet/i);
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: rdvData.start } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: rdvData.end } },
        );
        fireEvent.change(getByLabelText(/commentaire/i), { target: { value: rdvData.comment } });
        fireEvent.click(getByLabelText(/renouveler toute les semaines/i));
        fireEvent.change(getByLabelText(/nombre de semaine/i), { target: { value: 2 } });
        fireEvent.click(getByLabelText(/confirmer le rendez-vous/i));
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(mockApi.createRdv).toHaveBeenCalledWith({
                start: new Date(rdvData.start),
                end: new Date(rdvData.end),
                confirm: true,
                comment: rdvData.comment,
                patient: 1,
            });
            expect(mockApi.renewRdv).toHaveBeenCalledWith(rdvData.id, 2);
            expect(handleAddedRdv).toHaveBeenCalledWith([rdvData, ...listAddedRdv]);
        });
    });

    it('should warn required fields', async () => {
        const { getByLabelText, getByRole, getAllByText } = await renderDialog({ start: '', end: '' });
        const autocomplete = getByRole('combobox');
        fireEvent.blur(autocomplete);
        fireEvent.blur(getByLabelText(/date et heure de début/i));
        fireEvent.blur(getByLabelText(/date et heure de fin/i));
        await waitFor(() => {
            expect(getAllByText(messages.REQUIRED)).toHaveLength(3);
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, getByRole, getByText } = await renderDialog();
        mockApi.createRdv.mockRejectedValue(mockServError({ msg: 'server error' }));
        const autocomplete = getByRole('combobox');
        fireEvent.keyDown(autocomplete, { key: 'ArrowDown' });
        fireEvent.click(screen.getAllByRole('option')[0]);
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: '2022-01-20T10:30' } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: '2022-01-20T11:40' } },
        );
        fireEvent.click(getByLabelText(/confirmer le rendez-vous/i));
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(getByText('server error')).toBeInTheDocument();
        });
    });
});
