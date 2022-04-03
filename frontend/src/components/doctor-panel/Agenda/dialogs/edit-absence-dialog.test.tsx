import React from 'react';
import { mockServError, render } from 'test-utils';
import { Absence } from 'types';
import { fireEvent, waitFor } from '@testing-library/react';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { messages } from 'utils';
import moment from 'moment';
import EditAbsenceDialog from 'components/doctor-panel/Agenda/dialogs/edit-absence-dialog';

jest.mock('api');
const mockApi = mocked(api);

const handleClose = jest.fn();
const handleModifiedAbs = jest.fn();
const handleDeletedAbs = jest.fn();

const absData: Absence = {
    start: '2021-05-24T10:30',
    end: '2021-05-24T11:45',
    id: 1,
    reason: 'vacance',
};

function renderDialog({ abs = absData } = {}) {
    return render(<EditAbsenceDialog
        open
        onClose={handleClose}
        abs={abs}
        onAbsModified={handleModifiedAbs}
        onAbsDeleted={handleDeletedAbs}
    />);
}

describe('Edit absence dialog', () => {
    it('should display abs value', () => {
        const { getByLabelText } = renderDialog();
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(absData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(absData.end);
        expect(getByLabelText(/raison/i)).toHaveValue(absData.reason);
    });

    it('should display dates with dates iso string pass as props', () => {
        const { getByLabelText } = renderDialog({
            abs: {
                ...absData,
                start: new Date(absData.start).toISOString(),
                end: new Date(absData.end).toISOString(),
            },
        });
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(absData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(absData.end);
    });

    it('should close the dialog when clicking cancel', () => {
        const { getByRole } = renderDialog();
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(handleClose).toHaveBeenCalled();
    });

    it('should modify the abs', async () => {
        const { getByLabelText, getByRole } = renderDialog();
        const start = '2021-05-24T09:00';
        const reason = 'vacance d\'été';
        mockApi.updateAbs.mockResolvedValue({
            ...absData, start, reason,
        });
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: start } },
        );
        fireEvent.change(
            getByLabelText(/raison/i),
            { target: { value: reason } },
        );
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(mockApi.updateAbs).toHaveBeenCalledWith(absData.id, {
                start,
                end: absData.end,
                reason,
            });
            expect(mockApi.renewAbs).not.toHaveBeenCalled();
            expect(handleModifiedAbs).toHaveBeenCalledWith([{
                ...absData, start, reason,
            }]);
            expect(handleClose).toHaveBeenCalled();
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, queryByText, getByRole } = renderDialog();
        mockApi.updateAbs.mockRejectedValue(mockServError({ msg: 'server error' }));
        fireEvent.change(
            getByLabelText(/raison/i),
            { target: { value: '' } },
        );
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(queryByText(/server error/i)).toBeInTheDocument();
        });
    });

    it('should warn required field', async () => {
        const { getByLabelText, queryAllByText } = renderDialog();
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: '' } },
        );
        fireEvent.blur(getByLabelText(/date et heure de début/i));
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: '' } },
        );
        fireEvent.blur(getByLabelText(/date et heure de fin/i));
        await waitFor(() => {
            expect(queryAllByText(messages.REQUIRED)).toHaveLength(2);
        });
    });

    it('should renew the abs', async () => {
        const { getByLabelText, getByRole } = renderDialog();
        const listRenewedAbs = [{
            ...absData,
            start: moment(absData.start).add(1, 'weeks').toISOString(),
            end: moment(absData.end).add(1, 'weeks').toISOString(),
        }, {
            ...absData,
            start: moment(absData.start).add(2, 'weeks').toISOString(),
            end: moment(absData.end).add(2, 'weeks').toISOString(),
        }];
        mockApi.renewAbs.mockResolvedValue(listRenewedAbs);
        mockApi.updateAbs.mockResolvedValue(absData);
        fireEvent.click(getByLabelText(/renouveler toute les semaines/i));
        fireEvent.change(getByLabelText(/nombre de semaine/i), { target: { value: 2 } });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(mockApi.updateAbs).toHaveBeenCalledWith(absData.id, {
                start: absData.start,
                end: absData.end,
                reason: absData.reason,
            });
            expect(mockApi.renewAbs).toHaveBeenCalledWith(absData.id, 2);
            expect(handleModifiedAbs).toHaveBeenCalledWith([
                absData, ...listRenewedAbs,
            ]);
        });
    });

    it('should delete the unconfirmed rendez-vous', async () => {
        const { getByRole } = renderDialog();
        fireEvent.click(getByRole('button', { name: /supprimer/i }));
        await waitFor(() => {
            expect(api.deleteAbs).toHaveBeenCalledWith(absData.id);
            expect(handleDeletedAbs).toHaveBeenCalledWith(absData.id);
            expect(handleClose).toHaveBeenCalled();
        });
    });
});
