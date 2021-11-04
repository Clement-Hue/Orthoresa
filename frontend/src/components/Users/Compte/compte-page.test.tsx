import {
    within, RenderResult, screen, waitFor, fireEvent, prettyDOM, waitForElementToBeRemoved,
} from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { renderWithStore } from 'test-utils';
import { mocked } from 'ts-jest/utils';
import ComptePage from './ComptePage';
import * as api from '#api';
import { UserData } from '#types';

jest.mock('#api');
const mockApi = mocked(api);

describe('test page account', () => {
    let data: UserData;
    let fixture: RenderResult;
    afterEach(() => {
        jest.clearAllMocks();
    });
    beforeEach(() => {
        data = {
            nom: 'Houl',
            email: 'pierre@hotmail.fr',
            prenom: 'Pierre',
            numeroTel: '0647524585',
        };
        mockApi.getUserData.mockResolvedValue(data);
        mockApi.updateUser.mockImplementation((args) => Promise.resolve(args));
        fixture = renderWithStore(
            <MemoryRouter>
                <ComptePage />
            </MemoryRouter>,
        );
    });

    describe('Personal information', () => {
        it('info displayed', async () => {
            const { queryByText } = fixture;
            await waitFor(() => {
                expect(queryByText(data.nom!)).toBeInTheDocument();
                expect(queryByText(data.prenom!)).toBeInTheDocument();
                expect(queryByText(data.email!)).toBeInTheDocument();
                expect(queryByText(data.numeroTel!)).toBeInTheDocument();
            });
        });

        it('should change the name', async () => {
            const row = fixture.getByRole('row', {
                name: new RegExp(`nom ${data.nom}`, 'i'),
            });
            const editButton = within(row).getByRole('button', { name: /edit/i });
            fireEvent.click(editButton);
            const textBox = within(row).getByRole('textbox') as HTMLInputElement;
            expect(textBox.value).toEqual(data.nom);
            fireEvent.change(textBox, { target: { value: 'falo' } });
            const validateButton = within(row).getByRole('button', {
                name: /validate/i,
            });
            fireEvent.click(validateButton);
            await waitFor(() => {
                expect(within(row).queryByText('falo')).toBeInTheDocument();
            });
            expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            expect(mockApi.updateUser).toHaveBeenCalledWith({
                ...data, nom: 'falo',
            });
        });

        it('should cancel the edition', () => {
            const row = fixture.getByRole('row', {
                name: new RegExp(`nom ${data.nom}`, 'i'),
            });
            const editButton = within(row).getByRole('button', { name: /edit/i });
            fireEvent.click(editButton);
            const textBox = within(row).getByRole('textbox') as HTMLInputElement;
            fireEvent.change(textBox, { target: { value: 'falo' } });
            const cancelButton = within(row).getByRole('button', {
                name: /cancel/i,
            });
            fireEvent.click(cancelButton);
            expect(within(row).queryByRole('textbox')).not.toBeInTheDocument();
            expect(within(row).queryByText(data.nom!)).toBeInTheDocument();
            expect(mockApi.updateUser).not.toHaveBeenCalled();
        });
    });

    describe('delete account', () => {
        const confirmDialog = () => fixture.queryByRole('dialog', {
            name: /êtes-vous sûr/i,
        });

        it('should delete account', async () => {
            const { getByRole } = fixture;
            const deleteButton = getByRole('button', {
                name: /supprimer mon compte/i,
            });
            fireEvent.click(deleteButton);
            expect(confirmDialog()).toBeInTheDocument();
            const validateButton = getByRole('button', {
                name: /supprimer mon compte/i,
            });
            fireEvent.click(validateButton);
            expect(mockApi.deleteCompte).toHaveBeenCalled();
            // TODO change history location
        });

        it('should cancel the deletion', async () => {
            const { getByRole } = fixture;
            const deleteButton = getByRole('button', {
                name: /supprimer mon compte/i,
            });
            fireEvent.click(deleteButton);
            expect(confirmDialog()).toBeInTheDocument();
            const cancelButton = getByRole('button', {
                name: /annuler/i,
            });
            fireEvent.click(cancelButton);
            expect(mockApi.deleteCompte).not.toHaveBeenCalled();
            await waitForElementToBeRemoved(
                () => confirmDialog(),
            );
        });
    });
});
