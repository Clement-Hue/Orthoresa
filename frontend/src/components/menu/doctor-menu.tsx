import React from 'react';
import { Link } from 'react-router-dom';
import {
    Badge, ListItemIcon, MenuItem,
} from '@mui/material';
import { DateRange, People, Settings } from '@mui/icons-material';
import routes from 'routes';
import { AppState } from 'store';
import { useSelector } from 'react-redux';

const DoctorMenu: React.FC<Props> = ({
    classes, pathname, handleDrawerClose,
}) => {
    const newPatientList = useSelector((state: AppState) => state.counter.newPatientList);
    const newRdvList = useSelector((state: AppState) => state.counter.newRdvList);
    return (
        <div>
            <MenuItem
                className={classes.menuItem}
                onClick={handleDrawerClose}
                component={Link}
                to={routes.orthoPanel.agenda}
                selected={routes.orthoPanel.agenda === pathname}
            >
                <ListItemIcon>
                    <Badge badgeContent={newRdvList.length} color="info">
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
                    <Badge badgeContent={newPatientList.length} color="success">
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
};

interface Props {
    handleDrawerClose: () => void,
    classes: { [key:string]: string },
    pathname: string
}

export default DoctorMenu;
