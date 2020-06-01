import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import {
    Badge,
    ListItemIcon,
    MenuItem,
} from '@material-ui/core';
import DateRangeIcon from '@material-ui/icons/DateRange';
import PeopleIcon from '@material-ui/icons/People';
import SettingsIcon from '@material-ui/icons/Settings';
import routes from '#components/Routes';


function OrthoMenu(props) {
    const {
        classes, newRdv, newPatient, pathname, handleDrawerClose,
    } = props;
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
                    <Badge badgeContent={newRdv} color="primary">
                        <DateRangeIcon />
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
                        <PeopleIcon />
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
                    <SettingsIcon />
                </ListItemIcon>
                Paramètres
            </MenuItem>
        </div>
    );
}

OrthoMenu.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    newPatient: PropTypes.number.isRequired,
    newRdv: PropTypes.number.isRequired,
    pathname: PropTypes.string.isRequired,
    handleDrawerClose: PropTypes.func.isRequired,
};

export default OrthoMenu;
