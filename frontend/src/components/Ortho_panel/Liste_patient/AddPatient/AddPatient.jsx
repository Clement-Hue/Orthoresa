import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@material-ui/core';
import {
    Face,
} from '@material-ui/icons';
import { UserForm } from '#components/share';
import { ButtonNormal } from '#components/share/Buttons';
import { EMAIL_ALERTE } from '#components/share/Constants';

const styles = () => ({
    dialogPaper: {
        backgroundColor: '#fcf1e9',
        borderStyle: 'solid',
        borderWidth: 10,
        borderColor: '#eca979',
        borderRadius: 30,
    },
    iconTitle: {
        fontSize: 40,
    },
});

function AddPatient(props) {
    const {
        classes, errors, errorIndicator, show, loading, handleClose, handleInputChange,
        handleKeyPress, handleSubmit,
    } = props;
    return (
        <>
            <Dialog
                open={show}
                fullWidth
                maxWidth="xs"
                onClose={handleClose}
                aria-labelledby="ajout-patient-dialog"
                PaperProps={{
                    className: classes.dialogPaper,
                }}
            >
                <DialogTitle className={classes.title}>
                    <Face className={classes.iconTitle} />
                    Ajouter un patient
                </DialogTitle>
                <DialogContent onKeyPress={handleKeyPress}>
                    <UserForm
                        fields={['nom', 'prenom', 'email', 'numeroTel']}
                        errors={errors}
                        errorIndicator={errorIndicator}
                        handleInputChange={handleInputChange}
                    />
                </DialogContent>
                <DialogActions>
                    <div className="col text-muted">{EMAIL_ALERTE}</div>
                    <ButtonNormal
                        loading={loading}
                        onClick={handleSubmit}
                        tooltip="Le patient recevra un mot de passe aléatoire"
                    >
                        Ajouter
                    </ButtonNormal>
                </DialogActions>
            </Dialog>
        </>
    );
}

AddPatient.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    errors: PropTypes.arrayOf(PropTypes.string),
    errorIndicator: PropTypes.objectOf(PropTypes.bool),
    loading: PropTypes.bool,
    show: PropTypes.bool.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    handleKeyPress: PropTypes.func.isRequired,
};

AddPatient.defaultProps = {
    errors: [],
    errorIndicator: {},
    loading: false,
};

export default withStyles(styles)(AddPatient);
