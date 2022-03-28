import React from 'react';
import { Link } from 'react-router-dom';
import {
    Badge, ListItemIcon, MenuItem,
} from '@mui/material';
import { DateRange, People, Settings } from '@mui/icons-material';
import routes from 'routes';

const DoctorMenu: React.FC<Props> = ({
    classes, newRdv, newPatient, pathname, handleDrawerClose,
}) => (
    <div>
        <MenuItem
            className={classes.menuItem}
            onClick={handleDrawerClose}
            component={Link}
            to={routes.orthoPanel.agenda}
            selected={routes.orthoPanel.agenda === pathname}
        >
            <ListItemIcon>
                <Badge badgeContent={newRdv} color="primary">
                    <DateRange />
                </Badge>
            </ListItemIcon>
            Agenda
        </MenuItem>
        <MenuItem
            className={classes.menuItem}
            onClick={handleDrawerClose}
            component={Link}
            to={routes.orthoPanel.listePatient}
            selected={routes.orthoPanel.listePatient === pathname}
        >
            <ListItemIcon>
                <Badge badgeContent={newPatient} color="secondary">
                    <People />
                </Badge>
            </ListItemIcon>
            Liste des patients
        </MenuItem>
        <MenuItem
            className={classes.menuItem}
            onClick={handleDrawerClose}
            component={Link}
            to={routes.orthoPanel.parametre}
            selected={routes.orthoPanel.parametre === pathname}
        >
            <ListItemIcon>
                <Settings />
            </ListItemIcon>
            Paramètres
        </MenuItem>
    </div>
);

interface Props {
    handleDrawerClose: () => void,
    classes: { [key:string]: string },
    newPatient: number,
    newRdv: number,
    pathname: string
}

export default DoctorMenu;
