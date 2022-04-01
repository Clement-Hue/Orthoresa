import { mocked } from 'jest-mock';
import * as api from 'api';
import { render } from 'test-utils';
import AddEventDialog from 'components/doctor-panel/Agenda/add-event-dialog';
import { fireEvent, waitFor } from '@testing-library/react';
import React from 'react';

jest.mock('api');
const mockApi = mocked(api);
const handleClose = jest.fn();
const handleAddedAbs = jest.fn();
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

    it('Add bouton should be enable', async () => {
        const { getByRole } = await renderDialog();
        expect(getByRole('button', { name: /ajouter/i })).toBeEnabled();
    });
});
