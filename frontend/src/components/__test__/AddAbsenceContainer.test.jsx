import '@testing-library/jest-dom';
import React from 'react';
import MockAdapter from 'axios-mock-adapter';
import {
    render, fireEvent, waitFor,
} from '@testing-library/react';
import renderer from 'react-test-renderer';
import axiosAuth from '#components/Axios';
import { AddAbsContainer } from '../Ortho_panel/Agenda/AddModal';

let mock;
beforeEach(() => {
    // This sets the mock adapter on the default instance
    mock = new MockAdapter(axiosAuth);
});

it('snapshot', () => {
    const closeModal = jest.fn();
    const newEvent = jest.fn();
    const tree = renderer.create(
        <AddAbsContainer
            dateDebut="2020-06-06"
            dateFin="2020-06-06"
            heureDebut="08:20"
            heureFin="08:40"
            closeModal={closeModal}
            newEvent={newEvent}
        />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
});

describe('Ajout absence', () => {
    test('création d\'absence réussie', async () => {
        const closeModal = jest.fn();
        const newEvent = jest.fn();
        // arguments for reply are (status, data, headers)
        mock.onPost('/ortho/absence/create/').reply(200);
        const { getByText } = render(<AddAbsContainer
            dateDebut="2020-06-06"
            dateFin="2020-06-06"
            heureDebut="08:20"
            heureFin="08:40"
            closeModal={closeModal}
            newEvent={newEvent}
        />);
        fireEvent.click(getByText(/ajouter/i));
        await waitFor(() => expect(closeModal).toHaveBeenCalled());
        await waitFor(() => expect(newEvent).toHaveBeenCalled());
    });

    test('incorrect date', () => {
        const closeModal = jest.fn();
        const newEvent = jest.fn();
        const { getByLabelText, getByText } = render(<AddAbsContainer
            dateDebut="2020-06-06"
            dateFin="2020-06-06"
            heureDebut="08:20"
            heureFin="08:40"
            closeModal={closeModal}
            newEvent={newEvent}
        />);
        const heureInput = getByLabelText(/heure de début/i);
        fireEvent.change(heureInput, { target: { value: '08:50' } });
        fireEvent.click(getByText(/ajouter/i));
        expect(closeModal).not.toHaveBeenCalled();
        expect(newEvent).not.toHaveBeenCalled();
        getByText(/veuillez saisir des dates correctes/i);
    });

    test('erreur serveur', async () => {
        const closeModal = jest.fn();
        const newEvent = jest.fn();
        mock.onPost('/ortho/absence/create/').reply(400, {
            errors: [{ message: 'Une erreur', field: 'date' }],
        });
        const { getByText } = render(<AddAbsContainer
            dateDebut="2020-06-06"
            dateFin="2020-06-06"
            heureDebut="08:20"
            heureFin="08:40"
            closeModal={closeModal}
            newEvent={newEvent}
        />);
        fireEvent.click(getByText(/ajouter/i));
        await waitFor(() => getByText(/une erreur/i));
        expect(getByText(/date de fin/i)).toHaveClass('Mui-error');
    });
});
