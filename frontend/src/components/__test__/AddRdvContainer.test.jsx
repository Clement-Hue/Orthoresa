import '@testing-library/jest-dom';
import React from 'react';
import MockAdapter from 'axios-mock-adapter';
import { Provider } from 'react-redux';
import {
    render, fireEvent, waitFor, within,
} from '@testing-library/react';
import configureStore from 'redux-mock-store';
import axiosAuth from '#components/Axios';
import { AddRdvContainer } from '../Ortho_panel/Agenda/AddModal';

let mock;
let store;

const axiosSpy = jest.spyOn(axiosAuth, 'get');
const mockStore = configureStore([]);
beforeEach(() => {
    store = mockStore({
        myState: 'sample text',
    });
    // This sets the mock adapter on the default instance
    mock = new MockAdapter(axiosAuth);
    mock.onGet('/ortho/patient/active/').reply(200,
        [{ id: 10, pseudo: 'jean michel' }]);
});


describe('Ajout rendez-vous', () => {
    test('création d\'un rendez-vous réussie', async () => {
        const newEvent = jest.fn();
        const newRdvPlusOne = jest.fn();
        const closeModal = jest.fn();
        mock.onPost('/ortho/rendez_vous/create/').reply(200);
        const {
            getByRole, getAllByRole, getByText, getByLabelText,
        } = render(
            <Provider store={store}>
                <AddRdvContainer
                    dateDebut="2020-06-06"
                    dateFin="2020-06-06"
                    heureDebut="08:20"
                    heureFin="08:40"
                    closeModal={closeModal}
                    newEvent={newEvent}
                    newRdvPlusOne={newRdvPlusOne}
                />
            </Provider>,
        );
        await waitFor(() => expect(axiosSpy).toHaveBeenCalled());
        fireEvent.mouseDown(getAllByRole('button')[0]);
        const listbox = within(getByRole('listbox'));
        fireEvent.click(listbox.getByText(/jean michel/i));
        fireEvent.change(getByLabelText(/commentaire/i), { target: { value: 'ça va toi' } });
        fireEvent.click(getByText(/ajouter/i));
        await waitFor(() => expect(newEvent).toHaveBeenCalled());
        await waitFor(() => expect(closeModal).toHaveBeenCalled());
        expect(newRdvPlusOne).not.toHaveBeenCalled();
        expect(mock.history.post[0].data).toBe(JSON.stringify(
            {
                debut: '2020-06-06T06:20:00.000Z', fin: '2020-06-06T06:40:00.000Z', patient: 10, commentaire: 'ça va toi', confirme: true, raison: '',
            },
        ));
    });


    test('incorrect date', async () => {
        const newEvent = jest.fn();
        const newRdvPlusOne = jest.fn();
        const closeModal = jest.fn();
        const { getByLabelText, getByText } = render(
            <Provider store={store}>
                <AddRdvContainer
                    dateDebut="2020-06-06"
                    dateFin="2020-06-06"
                    heureDebut="08:20"
                    heureFin="08:40"
                    closeModal={closeModal}
                    newEvent={newEvent}
                    newRdvPlusOne={newRdvPlusOne}
                />
            </Provider>,
        );
        await waitFor(() => expect(axiosSpy).toHaveBeenCalled());
        const heureInput = getByLabelText(/heure de début/i);
        fireEvent.change(heureInput, { target: { value: '08:50' } });
        fireEvent.click(getByText(/ajouter/i));
        expect(closeModal).not.toHaveBeenCalled();
        expect(newEvent).not.toHaveBeenCalled();
        expect(newRdvPlusOne).not.toHaveBeenCalled();
        getByText(/veuillez saisir des heures correctes/i);
    });


    test('erreur serveur', async () => {
        const newEvent = jest.fn();
        const newRdvPlusOne = jest.fn();
        const closeModal = jest.fn();
        mock.onPost('/ortho/rendez_vous/create/').reply(400, {
            errors: [{ message: 'Une erreur', field: 'date' }],
        });
        const { getAllByRole, getByRole, getByText } = render(
            <Provider store={store}>
                <AddRdvContainer
                    dateDebut="2020-06-06"
                    dateFin="2020-06-06"
                    heureDebut="08:20"
                    heureFin="08:40"
                    closeModal={closeModal}
                    newEvent={newEvent}
                    newRdvPlusOne={newRdvPlusOne}
                />
            </Provider>,
        );
        await waitFor(() => expect(axiosSpy).toHaveBeenCalled());
        fireEvent.mouseDown(getAllByRole('button')[0]);
        const listbox = within(getByRole('listbox'));
        fireEvent.click(listbox.getByText(/jean michel/i));
        fireEvent.click(getByText(/ajouter/i));
        await waitFor(() => getByText(/une erreur/i));
        expect(getByText(/jour/i)).toHaveClass('Mui-error');
    });
});
