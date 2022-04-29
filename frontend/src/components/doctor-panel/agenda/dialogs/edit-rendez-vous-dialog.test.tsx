import React from 'react';
import { createTestStore, mockServError, render } from 'test-utils';
import EditRendezVousDialog from 'components/doctor-panel/agenda/dialogs/edit-rendez-vous-dialog';
import { RendezVous } from 'types';
import { fireEvent, waitFor, within } from '@testing-library/react';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { messages } from 'utils';
import moment from 'moment';

jest.mock('api');
const mockApi = mocked(api);

const handleClose = jest.fn();
const handleModifiedRdv = jest.fn();
const handleDeletedRdv = jest.fn();

const rdvData: RendezVous = {
    start: '2021-05-24T10:30',
    end: '2021-05-24T11:45',
    id: 1,
    comment: 'Patient récurrent',
    patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
    confirm: false,
    takeBy: 'Doctor',
};

function renderDialog({ rdv = rdvData, store = createTestStore() } = {}) {
    return render(<EditRendezVousDialog
        open
        onClose={handleClose}
        rdv={rdv}
        onRdvUpdated={handleModifiedRdv}
        onRdvDeleted={handleDeletedRdv}
    />, { store });
}

describe('Edit rendez-vous dialog', () => {
    it('should display rdv value', () => {
        const { getByLabelText, queryByLabelText } = renderDialog();
        expect(getByLabelText(/choix du patient/i)).toHaveValue(`${rdvData.patient.firstname} ${rdvData.patient.lastname}`);
        expect(getByLabelText(/choix du patient/i)).toBeDisabled();
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(rdvData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(rdvData.end);
        expect(queryByLabelText(/confirmer le rendez-vous/i)).toBeInTheDocument();
        expect(getByLabelText(/commentaire/i)).toHaveValue(rdvData.comment);
    });

    it('should display dates with dates iso string pass as props', () => {
        const { getByLabelText } = renderDialog({
            rdv: {
                ...rdvData,
                start: new Date(rdvData.start).toISOString(),
                end: new Date(rdvData.end).toISOString(),
            },
        });
        expect(getByLabelText(/date et heure de début/i)).toHaveValue(rdvData.start);
        expect(getByLabelText(/date et heure de fin/i)).toHaveValue(rdvData.end);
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
                start: new Date(start),
                end: new Date(rdvData.end),
                comment,
                confirm: true,
                reason: '',
            });
            expect(mockApi.renewRdv).not.toHaveBeenCalled();
            expect(handleModifiedRdv).toHaveBeenCalledWith({
                ...rdvData, start, comment, confirm: true,
            }, []);
            expect(handleClose).toHaveBeenCalled();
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
                start: new Date(rdvData.start),
                end: new Date(rdvData.end),
                comment: rdvData.comment,
                confirm: rdvData.confirm,
                reason: '',
            });
            expect(mockApi.renewRdv).toHaveBeenCalledWith(rdvData.id, 2);
            expect(handleModifiedRdv).toHaveBeenCalledWith(rdvData, listRenewedRdv);
        });
    });

    it('should delete the unconfirmed rendez-vous', async () => {
        const { getByRole } = renderDialog();
        fireEvent.click(getByRole('button', { name: /supprimer/i }));
        await waitFor(() => {
            expect(api.deleteRdv).toHaveBeenCalledWith(rdvData.id, '');
            expect(handleDeletedRdv).toHaveBeenCalledWith(rdvData.id);
            expect(handleClose).toHaveBeenCalled();
        });
    });

    it('should delete the confirmed rendez-vous', async () => {
        const { getByRole, queryByRole } = renderDialog({ rdv: { ...rdvData, confirm: true } });
        fireEvent.click(getByRole('button', { name: /supprimer/i }));
        expect(queryByRole('dialog', { name: /Ëtes-vous sûr de vouloir/i })).toBeInTheDocument();
        expect(handleDeletedRdv).not.toHaveBeenCalled();
        const confirmDialog = within(getByRole('dialog', { name: /Ëtes-vous sûr de vouloir/i }));
        fireEvent.change(confirmDialog.getByLabelText(/raison/i), { target: { value: 'empêchement' } });
        fireEvent.click(confirmDialog.getByRole('button', { name: /supprimer/i }));
        await waitFor(() => {
            expect(api.deleteRdv).toHaveBeenCalledWith(rdvData.id, 'empêchement');
            expect(handleDeletedRdv).toHaveBeenCalledWith(rdvData.id);
            expect(handleClose).toHaveBeenCalled();
        });
    });

    it('should close the confirm dialog when clicking on cancel', async () => {
        const { getByRole, queryByRole } = renderDialog({ rdv: { ...rdvData, confirm: true } });
        fireEvent.click(getByRole('button', { name: /supprimer/i }));
        const confirmDialog = within(getByRole('dialog', { name: /Ëtes-vous sûr de vouloir/i }));
        fireEvent.click(confirmDialog.getByRole('button', { name: /annuler/i }));
        await waitFor(() => {
            expect(queryByRole('dialog', { name: /Ëtes-vous sûr de vouloir/i })).not.toBeInTheDocument();
        });
    });
});

describe('Update list new rdv', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.setSystemTime(new Date(2021, 3, 10));
    });

    afterEach(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });

    it('should remove the rdv from the list of new rdv when confirming', async () => {
        const rdv: RendezVous = { ...rdvData, confirm: false, takeBy: 'Patient' };
        const store = createTestStore({
            counter: { newPatientList: [], newRdvList: [rdv.id] },
        });
        mockApi.updateRdv.mockResolvedValue({ ...rdv, confirm: true });
        const { getByLabelText, getByRole } = renderDialog({ rdv, store });
        fireEvent.click(getByLabelText(/confirmer le rendez-vous/i));
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => expect(handleClose).toHaveBeenCalled());
        expect(store.getState().counter.newRdvList).toEqual([]);
    });

    it('should remove the rdv from the list of new rdv when the date is changed before today', async () => {
        const start = '2021-01-24T09:00';
        const end = '2021-01-24T09:30';
        const rdv: RendezVous = { ...rdvData, confirm: false, takeBy: 'Patient' };
        const store = createTestStore({
            counter: { newPatientList: [], newRdvList: [rdv.id] },
        });
        mockApi.updateRdv.mockResolvedValue({ ...rdv, start, end });
        const { getByLabelText, getByRole } = renderDialog({ rdv, store });
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: start } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: end } },
        );
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => expect(handleClose).toHaveBeenCalled());
        expect(store.getState().counter.newRdvList).toEqual([]);
    });

    it('should add the rdv to the list of new rdv when the date is changed after today', async () => {
        const start = '2021-05-24T09:00';
        const end = '2021-05-24T09:30';
        const rdv: RendezVous = {
            ...rdvData,
            confirm: false,
            takeBy: 'Patient',
            start: '2021-01-24T10:30',
            end: '2021-01-24T11:45',
        };
        const store = createTestStore({
            counter: { newPatientList: [], newRdvList: [] },
        });
        mockApi.updateRdv.mockResolvedValue({ ...rdv, start, end });
        const { getByLabelText, getByRole } = renderDialog({ rdv, store });
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: start } },
        );
        fireEvent.change(
            getByLabelText(/date et heure de fin/i),
            { target: { value: end } },
        );
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => expect(handleClose).toHaveBeenCalled());
        expect(store.getState().counter.newRdvList).toEqual([rdv.id]);
    });

    it('should not remove the rdv from the list of new rdv if not confirming', async () => {
        const rdv: RendezVous = { ...rdvData, confirm: false, takeBy: 'Patient' };
        const comment = 'Patient intéressant';
        const store = createTestStore({
            counter: { newPatientList: [], newRdvList: [rdv.id] },
        });
        mockApi.updateRdv.mockResolvedValue({ ...rdv, comment });
        const { getByLabelText, getByRole } = renderDialog({ rdv, store });
        fireEvent.change(
            getByLabelText(/commentaire/i),
            { target: { value: comment } },
        );
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => expect(handleClose).toHaveBeenCalled());
        expect(store.getState().counter.newRdvList).toEqual([rdv.id]);
    });

    it('should remove the rdv from the list of new rdv if deleting', async () => {
        const rdv: RendezVous = { ...rdvData, confirm: false, takeBy: 'Patient' };
        const store = createTestStore({
            counter: { newPatientList: [], newRdvList: [rdv.id] },
        });
        const { getByRole } = renderDialog({ rdv, store });
        fireEvent.click(getByRole('button', { name: /supprimer/i }));
        await waitFor(() => {
            expect(store.getState().counter.newRdvList).toEqual([]);
        });
    });
});
