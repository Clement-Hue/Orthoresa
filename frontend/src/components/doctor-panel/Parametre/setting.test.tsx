import React from 'react';
import * as api from 'api';
import { mocked } from 'jest-mock';
import { render, RenderResult, within } from '@testing-library/react';
import DoctorSetting from 'fixtures/doctor-setting';
import ParamPage from './ParamPage';

jest.mock('api');
const mockApi = mocked(api);

describe('doctor setting page', () => {
    let fixture: RenderResult;

    beforeEach(() => {
        mockApi.getDoctorSetting.mockResolvedValue(DoctorSetting);
        fixture = render(
            <ParamPage />,
        );
    });

    it('should display start day', () => {
        const { getAllByLabelText } = fixture;
        const startDay = getAllByLabelText(/début de la journée/i);
        expect(startDay[0]).toHaveValue('08:00:00');
        expect(startDay[1]).toHaveValue('09:00:00');
        expect(startDay[2]).toHaveValue('09:00:00');
        expect(startDay[3]).toHaveValue('09:00:00');
        expect(startDay[4]).toHaveValue('09:00:00');
        expect(startDay[5]).toHaveValue('09:00:00');
    });

    it('should display activate checkbox', () => {
        const { getAllByLabelText } = fixture;
        const checkboxes = getAllByLabelText(/activer la journée/i);
        expect(checkboxes[0]).toBeChecked();
        expect(checkboxes[1]).toBeChecked();
        expect(checkboxes[2]).toBeChecked();
        expect(checkboxes[3]).not.toBeChecked();
        expect(checkboxes[4]).toBeChecked();
        expect(checkboxes[5]).toBeChecked();
    });

    it('should display end day', () => {
        const { getAllByLabelText } = fixture;
        const startDay = getAllByLabelText(/fin de la journée/i);
        expect(startDay[0]).toHaveValue('17:00:00');
        expect(startDay[1]).toHaveValue('17:00:00');
        expect(startDay[2]).toHaveValue('17:00:00');
        expect(startDay[3]).toHaveValue('17:00:00');
        expect(startDay[4]).toHaveValue('17:00:00');
        expect(startDay[5]).toHaveValue('18:00:00');
    });
});
