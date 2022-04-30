import React from 'react';
import { fireEvent, waitFor, within } from '@testing-library/react';
import { mocked } from 'jest-mock';
import * as api from 'api';
import { render } from 'test-utils';
import RendezVousCard from 'components/doctor-panel/patient-list/patient-information/rendez-vous-card';
import { RendezVous } from 'types';
import moment from 'moment';

jest.mock('api');
const mockApi = mocked(api);

async function renderCard() {
    const fixture = render(
        <RendezVousCard patientId={1} />,
    );
    await fixture.findByRole('tabpanel', { name: /prochain rendez-vous/i });
    return fixture;
}

describe('Rendez vous card', () => {
    let rdvList: RendezVous[];
    beforeEach(() => {
        rdvList = [
            {
                start: '2021-05-24T10:30',
                end: '2021-05-24T11:45',
                id: 1,
                comment: 'Patient récurrent',
                patient: { firstname: 'Pierre', lastname: 'Ninet', id: 1 },
                confirm: false,
                takeBy: 'Doctor',
            },
            {
                start: '2021-05-25T11:30',
                end: '2021-05-25T12:00',
                id: 2,
                comment: '',
                patient: { firstname: 'Michel', lastname: 'Drucker', id: 2 },
                confirm: true,
                takeBy: 'Patient',
            },
            {
                start: '2022-05-25T11:30',
                end: '2022-05-25T12:00',
                id: 3,
                comment: '',
                patient: { firstname: 'Michel', lastname: 'Drucker', id: 2 },
                confirm: false,
                takeBy: 'Patient',
            },
        ];
        jest.useFakeTimers().setSystemTime(new Date(2022, 1, 1));
        mockApi.getRdvs.mockResolvedValue(rdvList);
    });

    afterAll(() => {
        jest.useRealTimers();
    });

    it('should display old rendez-vous', async () => {
        const { getByRole, getAllByRole } = await renderCard();
        const tab = getByRole('tab', { name: /ancien rendez-vous/i });
        fireEvent.click(tab);
        const oldRdvList = within(getByRole('tabpanel', { name: /ancien rendez-vous/i }));
        await waitFor(() => {
            expect(getAllByRole('row')).toHaveLength(3);
            const row1 = within(oldRdvList.getAllByRole('row')[1]);
            const row2 = within(oldRdvList.getAllByRole('row')[2]);
            expect(row1.queryByRole('cell', { name: /2021-05-25 à 11:30/i })).toBeInTheDocument();
            expect(row1.queryByRole('cell', { name: /30m/i })).toBeInTheDocument();
            expect(row1.queryByRole('cell', { name: /patient/i })).toBeInTheDocument();
            expect(row1.queryByLabelText(/confirmé/i)).toBeInTheDocument();
            expect(row2.queryByRole('cell', { name: /2021-05-24 à 10:30/i })).toBeInTheDocument();
            expect(row2.queryByRole('cell', { name: /75m/i })).toBeInTheDocument();
            expect(row2.queryByRole('cell', { name: /vous/i })).toBeInTheDocument();
            expect(row2.queryByLabelText(/non confirmé/i)).toBeInTheDocument();
        });
    });

    it('should display new rendez-vous', async () => {
        const { getByRole, getAllByRole } = await renderCard();
        const newRdvList = within(getByRole('tabpanel', { name: /prochain rendez-vous/i }));
        await waitFor(() => {
            expect(getAllByRole('row')).toHaveLength(2);
            const row1 = within(newRdvList.getAllByRole('row')[1]);
            expect(row1.queryByRole('cell', { name: /2022-05-25 à 11:30/i })).toBeInTheDocument();
            expect(row1.queryByRole('cell', { name: /30m/i })).toBeInTheDocument();
            expect(row1.queryByRole('cell', { name: /patient/i })).toBeInTheDocument();
            expect(row1.queryByLabelText(/non confirmé/i)).toBeInTheDocument();
        });
    });

    it('should open change rdv dialog on click', async () => {
        const { getByRole, queryByRole } = await renderCard();
        const newRdvList = within(getByRole('tabpanel', { name: /prochain rendez-vous/i }));
        fireEvent.click(newRdvList.queryAllByRole('row')[1]);
        await waitFor(() => {
            expect(queryByRole('dialog', { name: /modifier le rendez-vous/i })).toBeInTheDocument();
        });
    });

    it('should delete the rendez-vous', async () => {
        const { getByRole, findByRole, queryAllByRole } = await renderCard();
        const newRdvList = within(getByRole('tabpanel', { name: /prochain rendez-vous/i }));
        fireEvent.click(newRdvList.queryAllByRole('row')[1]);
        fireEvent.click(await findByRole('button', { name: /supprimer/i }));
        await waitFor(() => {
            expect(queryAllByRole('row')[1]).toHaveTextContent(/aucun rendez-vous/i);
        });
    });

    it('should update the rendez-vous', async () => {
        const { getByRole, getByLabelText } = await renderCard();
        const newRdvList = within(getByRole('tabpanel', { name: /prochain rendez-vous/i }));
        const start = '2022-06-24T09:00';
        fireEvent.click(newRdvList.queryAllByRole('row')[1]);
        mockApi.updateRdv.mockResolvedValue({ ...rdvList[2], start });
        fireEvent.change(
            getByLabelText(/date et heure de début/i),
            { target: { value: start } },
        );
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            const row1 = within(newRdvList.getAllByRole('row')[1]);
            expect(row1.queryByRole('cell', { name: /2022-06-24 à 09:00/i })).toBeInTheDocument();
        });
    });

    it('should add the renewed rendez-vous', async () => {
        const { getByRole, getByLabelText, queryAllByRole } = await renderCard();
        const newRdvList = within(getByRole('tabpanel', { name: /prochain rendez-vous/i }));
        fireEvent.click(newRdvList.queryAllByRole('row')[1]);
        const listRenewedRdv = [{
            ...rdvList[2],
            id: 111,
            start: moment(rdvList[2].start).add(1, 'weeks').toISOString(),
            end: moment(rdvList[2].end).add(1, 'weeks').toISOString(),
        }, {
            ...rdvList[2],
            id: 112,
            start: moment(rdvList[2].start).add(2, 'weeks').toISOString(),
            end: moment(rdvList[2].end).add(2, 'weeks').toISOString(),
        }];
        mockApi.renewRdv.mockResolvedValue(listRenewedRdv);
        mockApi.updateRdv.mockResolvedValue(rdvList[2]);
        fireEvent.click(getByLabelText(/renouveler toute les semaines/i));
        fireEvent.change(getByLabelText(/nombre de semaine/i), { target: { value: 2 } });
        fireEvent.click(getByRole('button', { name: /valider/i }));
        await waitFor(() => {
            expect(queryAllByRole('row')).toHaveLength(4);
        });
    });
});
