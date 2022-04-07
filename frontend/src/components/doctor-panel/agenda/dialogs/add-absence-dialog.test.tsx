import { mocked } from 'jest-mock';
import * as api from 'api';
import { mockServError, render } from 'test-utils';
import AddEventDialog from 'components/doctor-panel/agenda/dialogs/add-event-dialog';
import { fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { Absence } from 'types';
import moment from 'moment';
import { messages } from 'utils';

jest.mock('api');
const mockApi = mocked(api);
const handleClose = jest.fn();
const handleAddedAbs = jest.fn();
const absData: Absence = {
    start: '2022-01-20T10:30',
    end: '2022-01-20T11:40',
    id: 1,
    reason: 'vacance',
};
async function renderDialog({ start = '2017-05-24T10:30', end = '2017-05-24T11:45' } = {}) {
    const fixture = render(
        <AddEventDialog
            open
            onClose={handleClose}
            start={start}
            end={end}
            onAddedAbs={handleAddedAbs}
        />,
    );
    await waitFor(() => {
        expect(fixture.queryByRole('combobox')).toBeInTheDocument();
    });
    fireEvent.click(fixture.getByRole('tab', { name: /ajouter une absence/i }));
    return fixture;
}
describe('Add absence dialog', () => {
    it('should display init start and end', async () => {
        const { getByLabelText } = await renderDialog();
        expect(getByLabelText(/date et heure de début/i)).toHaveValue('2017-05-24T10:30');
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue('2017-05-24T11:45');
    });

    it('should display dates with dates iso string pass as props', async () => {
        const { getByLabelText } = await renderDialog({
            start: new Date(absData.start).toISOString(),
            end: new Date(absData.end).toISOString(),
        });
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(absData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(absData.end);
    });

    it('Add bouton should be enable', async () => {
        const { getByRole } = await renderDialog();
        expect(getByRole('button', { name: /ajouter/i })).toBeEnabled();
    });

    it('should close the dialog when clicking cancel', async () => {
        const { getByRole } = await renderDialog();
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(handleClose).toHaveBeenCalled();
    });

    it('should add an absence', async () => {
        const { getByLabelText, getByRole } = await renderDialog();
        mockApi.createAbs.mockResolvedValue(absData);
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: absData.start } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: absData.end } },
        );
        fireEvent.change(getByLabelText(/raison/i), { target: { value: absData.reason } });
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(mockApi.createAbs).toHaveBeenCalledWith({
                start: new Date(absData.start),
                end: new Date(absData.end),
                reason: absData.reason,
            });
            expect(mockApi.renewAbs).not.toHaveBeenCalled();
            expect(handleAddedAbs).toHaveBeenCalledWith([absData]);
            expect(handleClose).toHaveBeenCalled();
        });
    });

    it('should add a abs with renew', async () => {
        const { getByLabelText, getByRole } = await renderDialog();
        const listAddedAbs = [{
            ...absData,
            start: moment(absData.start).add(1, 'weeks').toISOString(),
            end: moment(absData.end).add(1, 'weeks').toISOString(),
        }, {
            ...absData,
            start: moment(absData.start).add(2, 'weeks').toISOString(),
            end: moment(absData.end).add(2, 'weeks').toISOString(),
        }];
        mockApi.createAbs.mockResolvedValue(absData);
        mockApi.renewAbs.mockResolvedValue(listAddedAbs);
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: absData.start } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: absData.end } },
        );
        fireEvent.change(getByLabelText(/raison/i), { target: { value: absData.reason } });
        fireEvent.click(getByLabelText(/renouveler toute les semaines/i));
        fireEvent.change(getByLabelText(/nombre de semaine/i), { target: { value: 2 } });
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(mockApi.createAbs).toHaveBeenCalledWith({
                start: new Date(absData.start),
                end: new Date(absData.end),
                reason: absData.reason,
            });
            expect(mockApi.renewAbs).toHaveBeenCalledWith(absData.id, 2);
            expect(handleAddedAbs).toHaveBeenCalledWith([absData, ...listAddedAbs]);
        });
    });

    it('should warn required fields', async () => {
        const { getByLabelText, getAllByText } = await renderDialog({ start: '', end: '' });
        fireEvent.blur(getByLabelText(/date et heure de début/i));
        fireEvent.blur(getByLabelText(/date et heure de fin/i));
        await waitFor(() => {
            expect(getAllByText(messages.REQUIRED)).toHaveLength(2);
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, getByRole, getByText } = await renderDialog();
        mockApi.createAbs.mockRejectedValue(mockServError({ msg: 'server error' }));
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: '2022-01-20T10:30' } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: '2022-01-20T11:40' } },
        );
        fireEvent.click(getByRole('button', { name: /ajouter/i }));
        await waitFor(() => {
            expect(getByText('server error')).toBeInTheDocument();
        });
    });

    it('should re-open on add rendez-vous tab', async () => {
        const { rerender, getByRole } = await renderDialog();
        rerender(
            <AddEventDialog
                open={false}
                onClose={handleClose}
                start={new Date(2022, 1, 1)}
                end={new Date(2022, 1, 2)}
                onAddedAbs={handleAddedAbs}
            />,
        );
        rerender(
            <AddEventDialog
                open
                onClose={handleClose}
                start={new Date(2022, 1, 1)}
                end={new Date(2022, 1, 2)}
                onAddedAbs={handleAddedAbs}
            />,
        );
        await waitFor(() => {
            expect(getByRole('tab', { name: /ajouter un rendez-vous/i })).toHaveAttribute('aria-selected', 'true');
        });
    });
});
