import React from 'react';
import { makeStyles } from '@mui/styles';
import {
    Dialog, DialogActions, DialogContent, DialogTitle,
} from '@mui/material';
import { Face } from '@mui/icons-material';
import { ErrorUser, UserField, ChangeEvent } from 'types';
import { UserForm } from 'components/share';
import { ButtonNormal } from 'components/share/button';
import { EMAIL_ALERTE } from 'helper';

const useStyles = makeStyles(() => ({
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
}));

const AddPatient: React.FC<Props> = ({
    errors, show, loading = false, handleClose, handleInputChange,
    handleSubmit,
}) => {
    const classes = useStyles();
    return (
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
            <DialogTitle>
                <Face className={classes.iconTitle} />
                Ajouter un Patient
            </DialogTitle>
            <form noValidate onSubmit={handleSubmit}>
                <DialogContent>
                    <UserForm
                        fields={[
                            UserField.NOM, UserField.PRENOM, UserField.EMAIL, UserField.NUMERO_TEL,
                        ]}
                        errors={errors}
                        handleInputChange={handleInputChange}
                    />
                </DialogContent>
                <DialogActions>
                    <div className="col text-muted">{EMAIL_ALERTE}</div>
                    <ButtonNormal
                        loading={loading}
                        tooltip="Le Patient recevra un mot de passe aléatoire"
                    >
                        Ajouter
                    </ButtonNormal>
                </DialogActions>
            </form>
        </Dialog>
    );
};

interface Props {
    errors?: ErrorUser,
    loading?: boolean,
    show: boolean,
    handleInputChange?: (event: ChangeEvent) => void,
    handleClose: () => void,
    handleSubmit:(e: React.FormEvent<HTMLFormElement>) => void,
}

export default AddPatient;
