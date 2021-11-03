import {render} from '@testing-library/react';
import React from 'react';
import ComptePage from './ComptePage';

describe('test page account', () => {
    it('first test', () => {
        render(
            <ComptePage />,
        );
        expect(true).toBeTruthy();
    });
});
