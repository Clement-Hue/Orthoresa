import React from 'react';
import { Link } from 'react-router-dom';
import {
    ListItemIcon, MenuItem,
} from '@material-ui/core';
import DateRangeIcon from '@material-ui/icons/DateRange';
import routes from '#components/Routes';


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
            <DateRangeIcon />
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
