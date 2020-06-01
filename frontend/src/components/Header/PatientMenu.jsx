import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import {
    ListItemIcon,
    MenuItem,
} from '@material-ui/core';
import DateRangeIcon from '@material-ui/icons/DateRange';
import routes from '#components/Routes';


function OrthoMenu(props) {
    const {
        classes, pathname, handleDrawerClose,
    } = props;
    return (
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
}

OrthoMenu.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    pathname: PropTypes.string.isRequired,
    handleDrawerClose: PropTypes.func.isRequired,
};

export default OrthoMenu;
