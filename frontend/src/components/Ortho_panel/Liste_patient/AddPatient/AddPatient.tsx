import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Dialog, DialogActions, DialogContent, DialogTitle,
} from '@material-ui/core';
import { Face } from '@material-ui/icons';
import { UserForm } from '#components/share';
import { ButtonNormal } from '#components/share/Buttons';
import { EMAIL_ALERTE } from '#helper';
import { ErrorUser, ChangeEvent, UserField } from '#components/Interfaces';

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

const AddPatient: React.FC<Props> = ({
    classes, errors, show, loading = false, handleClose, handleInputChange,
    handleSubmit,
}) => {
    const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSubmit();
        }
    };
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
                        onClick={handleSubmit}
                        tooltip="Le patient recevra un mot de passe aléatoire"
                    >
                        Ajouter
                    </ButtonNormal>
                </DialogActions>
            </Dialog>
        </>
    );
};

interface Props {
    classes: { [key:string]: string},
    errors?: ErrorUser,
    loading?: boolean,
    show: boolean,
    handleInputChange: ((event: ChangeEvent) => void) | undefined,
    handleClose: () => void,
    handleSubmit:() => void,
}


export default withStyles(styles)(AddPatient);
