import React from 'react';
import PropTypes from 'prop-types';
import {
    SelectDate, SelectHours, Validation, SuccessMessage,
} from './Steps';

function StepSwitch(props) {
    const {
        classes, listDate, listHoraire, loading, date, handleClose, etape,
        handleSelectHours, handleSelectDate, handleValidation,
    } = props;
    // const date = moment(dataRdv.debut).format('dddd DD MMMM à HH:mm');
    if (etape === 0) {
        return (
            <SelectDate classes={classes} listDate={listDate} nextStep={handleSelectDate} />
        );
    }
    if (etape === 1) {
        return (
            <SelectHours
                classes={classes}
                listHoraire={listHoraire}
                nextStep={handleSelectHours}
            />
        );
    }
    if (etape === 2) {
        return (
            <Validation
                classes={classes}
                loading={loading}
                date={date}
                handleValidation={handleValidation}
            />
        );
    }
    if (etape === 3) {
        return (
            <SuccessMessage
                classes={classes}
                handleClose={handleClose}
            />
        );
    }
}

StepSwitch.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleClose: PropTypes.func.isRequired,
    handleSelectHours: PropTypes.func.isRequired,
    handleSelectDate: PropTypes.func.isRequired,
    handleValidation: PropTypes.func.isRequired,
    listHoraire: PropTypes.arrayOf(PropTypes.string),
    listDate: PropTypes.arrayOf(PropTypes.object),
    loading: PropTypes.bool,
    date: PropTypes.string,
    etape: PropTypes.number.isRequired,
};

StepSwitch.defaultProps = {
    date: '',
    loading: false,
    listHoraire: [],
    listDate: [],
};

export default StepSwitch;
