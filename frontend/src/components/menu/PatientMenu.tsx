import React from 'react';
import { Link } from 'react-router-dom';
import {
    ListItemIcon, MenuItem,
} from '@mui/material';
import { DateRange } from '@mui/icons-material';
import routes from 'routes';

const OrthoMenu: React.FC<Props> = ({
    classes, pathname, handleDrawerClose,
}) => (
    <MenuItem
        className={classes.menuItem}
        onClick={handleDrawerClose}
        component={Link}
        to={routes.rendezVous}
        selected={routes.rendezVous === pathname}
    >
        <ListItemIcon>
            <DateRange />
        </ListItemIcon>
        Mes rendez-vous
    </MenuItem>
);

interface Props {
    handleDrawerClose: () => void,
    classes: { [key:string]: string},
    pathname: string,
}

export default OrthoMenu;
