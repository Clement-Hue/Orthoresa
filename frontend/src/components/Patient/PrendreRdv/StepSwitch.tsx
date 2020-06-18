import React from 'react';
import {
    SelectDate, SelectHours, Validation, SuccessMessage,
} from './Steps';

const StepSwitch: React.FC<Props> = ({
    classes, listDate, listHoraire, loading = false, date = '', handleClose, etape,
    handleSelectHours, handleSelectDate, handleValidation,
}) => {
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
    return (<div> Erreur </div>);
};

interface Props {
    handleClose: () => void,
    handleSelectDate: (date: Date) => void,
    handleSelectHours: (horaire: string) => void,
    handleValidation: () => void,
    classes: { [key:string]: string },
    listHoraire: string[],
    listDate: moment.Moment[],
    loading?: boolean,
    date?: string,
    etape: number
}

export default StepSwitch;
