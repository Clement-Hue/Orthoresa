import React from 'react';
import {
    CircularProgress,
    Typography,
} from '@material-ui/core';
import { ButtonNormal } from '#components/share/Buttons';

const Validation: React.FC<Props> = ({
    classes, date, loading = false, handleValidation,
}) => (
    <>
        {loading ? (
            <div className={classes.center}>
                <CircularProgress />
            </div>
        ) : (
            <Typography className={classes.center}>
                Voulez-vous prendre rendez-vous avec votre orthophoniste le
                {` ${date}`}
                ?
            </Typography>
        )}
        <div className={classes.center}>
            <ButtonNormal
                onClick={handleValidation}
            >
                Valider
            </ButtonNormal>
        </div>
    </>
);

interface Props {
    handleValidation: () => void,
    classes: { [key:string]: string },
    date: string,
    loading?: boolean,
}

export default Validation;
