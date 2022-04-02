import React from 'react';
import { mockServError, render } from 'test-utils';
import EditRendezVousDialog from 'components/doctor-panel/Agenda/edit-rendez-vous-dialog';
import { RendezVous } from 'types';
import { fireEvent, waitFor } from '@testing-library/react';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { messages } from 'utils';
import moment from 'moment';

jest.mock('api');
const mockApi = mocked(api);

const handleClose = jest.fn();
const handleModifiedRdv = jest.fn();

const rdvData: RendezVous = {
    start: '2021-05-24T10:30',
    end: '2021-05-24T11:45',
    id: 1,
    comment: 'Patient récurrent',
    patient: { pseudo: 'Pierre Ninet', id: 1 },
    confirm: false,
    takeBy: 'Doctor',
};

function renderDialog({ rdv = rdvData } = {}) {
    return render(<EditRendezVousDialog
        open
        onClose={handleClose}
        rdv={rdv}
        onRdvModified={handleModifiedRdv}
    />);
}

describe('Edit rendez-vous dialog', () => {
    it('should display rdv value', () => {
        const { getByLabelText, queryByLabelText } = renderDialog();
        expect(getByLabelText(/choix du patient/i)).toHaveValue(rdvData.patient.pseudo);
        expect(getByLabelText(/choix du patient/i)).toBeDisabled();
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(rdvData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(rdvData.end);
        expect(queryByLabelText(/confirmer le rendez-vous/i)).toBeInTheDocument();
        expect(getByLabelText(/commentaire/i)).toHaveValue(rdvData.comment);
    });

    it('should hide confirm checkbox', () => {
        const { queryByLabelText } = renderDialog({ rdv: { ...rdvData, confirm: true } });
        expect(queryByLabelText(/confirmer le rendez-vous/i)).not.toBeInTheDocument();
    });

    it('should close the dialog when clicking cancel', () => {
        const { getByRole } = renderDialog();
        fireEvent.click(getByRole('button', { name: /annuler/i }));
        expect(handleClose).toHaveBeenCalled();
    });

    it('should show change start reason when changing start of confirmed rdv', async () => {
        const { getByLabelText, queryByLabelText } = renderDialog({
            rdv: { ...rdvData, confirm: true },
        });
        expect(queryByLabelText(/raison du changement de date/i)).not.toBeInTheDocument();
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: '2021-05-24T09:00' } },
        );
        await waitFor(() => {
            expect(queryByLabelText(/raison du changement de date/i)).toBeInTheDocument();
        });
    });

    it('should not show change start reason if rdv is not confirmed', async () => {
        const { getByLabelText, queryByLabelText } = renderDialog();
        expect(queryByLabelText(/raison du changement de date/i)).not.toBeInTheDocument();
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: '2021-05-24T09:00' } },
        );
        await waitFor(() => {
            expect(queryByLabelText(/raison du changement de date/i)).not.toBeInTheDocument();
        });
    });

    it('should warn change start reason is required', async () => {
        const { getByLabelText, queryByText } = renderDialog({
            rdv: { ...rdvData, confirm: true },
        });
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: '2021-05-24T09:00' } },
        );
        fireEvent.blur(getByLabelText(/raison du changement de date/i));
        await waitFor(() => {
            expect(queryByText(messages.REQUIRED)).toBeInTheDocument();
        });
        fireEvent.change(getByLabelText(/raison du changement de date/i), { target: { value: 'reason' } });
        fireEvent.blur(getByLabelText(/raison du changement de date/i));
        await waitFor(() => {
            expect(queryByText(messages.REQUIRED)).not.toBeInTheDocument();
        });
    });

    it('should modify the rdv', async () => {
        const { getByLabelText, getByRole } = renderDialog();
        const start = '2021-05-24T09:00';
        const comment = 'Patient non venu';
        mockApi.updateRdv.mockResolvedValue({
            ...rdvData, start, comment, confirm: true,
        });
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: start } },
        );
        fireEvent.change(
            getByLabelText(/commentaire/i),
            { target: { value: comment } },
        );
        fireEvent.click(getByLabelText(/confirmer le rendez-vous/i));
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(mockApi.updateRdv).toHaveBeenCalledWith(rdvData.id, {
                start,
                end: rdvData.end,
                comment,
                confirm: true,
                reason: '',
            });
            expect(mockApi.renewRdv).not.toHaveBeenCalled();
            expect(handleModifiedRdv).toHaveBeenCalledWith([{
                ...rdvData, start, comment, confirm: true,
            }]);
        });
    });

    it('should show server error', async () => {
        const { getByLabelText, queryByText, getByRole } = renderDialog();
        mockApi.updateRdv.mockRejectedValue(mockServError({ msg: 'server error' }));
        fireEvent.change(
            getByLabelText(/commentaire/i),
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

    it('should renew the rdv', async () => {
        const { getByLabelText, getByRole } = renderDialog();
        const listRenewedRdv = [{
            ...rdvData,
            start: moment(rdvData.start).add(1, 'weeks').toISOString(),
            end: moment(rdvData.end).add(1, 'weeks').toISOString(),
        }, {
            ...rdvData,
            start: moment(rdvData.start).add(2, 'weeks').toISOString(),
            end: moment(rdvData.end).add(2, 'weeks').toISOString(),
        }];
        mockApi.renewRdv.mockResolvedValue(listRenewedRdv);
        mockApi.updateRdv.mockResolvedValue(rdvData);
        fireEvent.click(getByLabelText(/renouveler toute les semaines/i));
        fireEvent.change(getByLabelText(/nombre de semaine/i), { target: { value: 2 } });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(mockApi.updateRdv).toHaveBeenCalledWith(rdvData.id, {
                start: rdvData.start,
                end: rdvData.end,
                comment: rdvData.comment,
                confirm: rdvData.confirm,
                reason: '',
            });
            expect(mockApi.renewRdv).toHaveBeenCalledWith(rdvData.id, 2);
            expect(handleModifiedRdv).toHaveBeenCalledWith([
                rdvData, ...listRenewedRdv,
            ]);
        });
    });
});
