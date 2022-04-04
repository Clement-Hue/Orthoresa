import { Outlet } from 'react-router-dom';
import { NotFoundPage } from 'components/other';
import React from 'react';

const RestrictedRoute: React.FC<Props> = ({
    condition,
}) => (condition ? <Outlet /> : <NotFoundPage />);

interface Props {
    condition: boolean
}

export default RestrictedRoute;
