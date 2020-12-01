import '@testing-library/jest-dom';
import React from 'react';
import MockAdapter from 'axios-mock-adapter';
import {
    render, fireEvent, waitFor,
} from '@testing-library/react';
import renderer from 'react-test-renderer';
import axiosAuth from '#components/Axios';
import { EditAbsContainer } from '../Ortho_panel/Agenda/EditModal';

let mock;

beforeEach(() => {
    // This sets the mock adapter on the default instance
    mock = new MockAdapter(axiosAuth);
    mock.onPut('ortho/absence/10/update/').reply(200);
});

it('snapshot', () => {
    const updateEvent = jest.fn();
    const closeModal = jest.fn();
    const deleteEvent = jest.fn();
    const newEvent = jest.fn();
    const tree = renderer.create(
        <EditAbsContainer
            updateEvent={updateEvent}
            newEvent={newEvent}
            deleteEvent={deleteEvent}
            closeModal={closeModal}
            absData={{
                start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                end: new Date('Mon Jun 08 2020 16:19:26 GMT+0200'),
                title: 'vacance',
                id: '10-abs',
            }}
        />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
});

describe('edit absence', () => {
    it('modification réussie', async () => {
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByLabelText, getAllByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 16:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.change(getByLabelText(/heure de fin/i), { target: { value: '18:20' } });
        fireEvent.click(getAllByText(/modifier/i)[1]);
        await waitFor(() => expect(updateEvent).toHaveBeenCalled());
        await waitFor(() => expect(closeModal).toHaveBeenCalled());
        expect(mock.history.put[0].data).toBe(JSON.stringify(
            { debut: '2020-06-08T08:19:00.000Z', fin: '2020-06-08T16:20:00.000Z', raison: 'vacance' },
        ));
        expect(deleteEvent).not.toHaveBeenCalled();
        expect(newEvent).not.toHaveBeenCalled();
    });

    it('date incorrect', async () => {
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByText, getAllByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 09:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.click(getAllByText(/modifier/i)[1]);
        await waitFor(() => expect(updateEvent).not.toHaveBeenCalled());
        await waitFor(() => expect(closeModal).not.toHaveBeenCalled());
        getByText(/Veuillez saisir des dates correctes/i);
    });

    it('erreur serveur', async () => {
        mock.onPut('ortho/absence/10/update/').reply(400, {
            errors: [{ message: 'erreur serveur', field: 'date' }],
        });
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByText, getAllByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 12:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.click(getAllByText(/modifier/i)[1]);
        await waitFor(() => getByText(/erreur serveur/i));
        expect(getByText(/heure de début/i)).toHaveClass('Mui-error');
    });
});

describe('renouveler absence', () => {
    it('renouvellement réussie', async () => {
        mock.onPost('/ortho/absence/10/renew/').reply(200);
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 12:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.click(getByText(/renouveler/i));
        await waitFor(() => expect(newEvent).toHaveBeenCalled());
        await waitFor(() => expect(closeModal).toHaveBeenCalled());
    });


    it('erreur serveur', async () => {
        mock.onPost('/ortho/absence/10/renew/').reply(400, {
            errors: [{ message: 'erreur serveur', field: 'date' }],
        });
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 12:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.click(getByText(/renouveler/i));
        await waitFor(() => getByText(/erreur serveur/i));
    });
});


describe('supprimer absence', () => {
    it('suppression réussie', async () => {
        mock.onDelete('/ortho/absence/10/supprime/').reply(200);
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 12:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.click(getByText(/supprimer/i));
        await waitFor(() => expect(deleteEvent).toHaveBeenCalled());
        await waitFor(() => expect(closeModal).toHaveBeenCalled());
    });

    it('erreur serveur', async () => {
        mock.onDelete('/ortho/absence/10/supprime/').reply(400, {
            errors: [{ message: 'erreur serveur', field: 'date' }],
        });
        const updateEvent = jest.fn();
        const closeModal = jest.fn();
        const deleteEvent = jest.fn();
        const newEvent = jest.fn();
        const { getByText } = render(
            <EditAbsContainer
                updateEvent={updateEvent}
                newEvent={newEvent}
                deleteEvent={deleteEvent}
                closeModal={closeModal}
                absData={{
                    start: new Date('Mon Jun 08 2020 10:19:26 GMT+0200'),
                    end: new Date('Mon Jun 08 2020 12:19:26 GMT+0200'),
                    title: 'vacance',
                    id: '10-abs',
                }}
            />,
        );
        fireEvent.click(getByText(/supprimer/i));
        await waitFor(() => getByText(/erreur serveur/i));
        expect(closeModal).not.toHaveBeenCalled();
    });
});
