import React, { useState } from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Button, Checkbox, DialogActions, DialogContent, DialogTitle, FormControlLabel,
} from '@material-ui/core';
import { ButtonNormal, UserForm } from '#share';
import routes from '#components/Routes';
import {
    ErrorUser, UserField, ChangeEvent, OrthoData,
} from '#types';

const styles = () => ({
    input: {
        width: '50%',
    },
    dialogActions: {
        justifyContent: 'center',
    },
});

const FormInscription: React.FC<Props> = ({
    orthoId, listeOrtho, classes, errors, handleInputChange, handleInscription,
    orthoInscription, showOrthoInscription,
}) => {
    const [cgu, setCgu] = useState(false);
    const accpetCgu = (
        event: React.ChangeEvent<HTMLInputElement>, checked: boolean,
    ) => setCgu(checked);
    const fields = [
        UserField.NOM, UserField.PRENOM, UserField.EMAIL, UserField.PASSWORD,
        UserField.CONFIRM_PASSWORD, UserField.NUMERO_TEL,
    ];
    if (!orthoInscription) fields.push(UserField.ORTHO);
    return (
        <>
            <DialogTitle id="dialog-title">
                Inscrivez-vous
                {!orthoInscription && (
                    <div className="small-text text-muted ">
                        Vous êtes orthophoniste ?
                        <Button
                            onClick={showOrthoInscription}
                        >
                            cliquez ici
                        </Button>
                    </div>
                )}
            </DialogTitle>
            <form noValidate onSubmit={handleInscription}>
                <DialogContent>
                    <UserForm
                        fields={fields}
                        orthoId={orthoId}
                        listeOrtho={listeOrtho}
                        errors={errors}
                        handleInputChange={handleInputChange}
                    />
                    <FormControlLabel
                        control={(
                            <Checkbox
                                checked={cgu}
                                onChange={accpetCgu}
                                name="CGU"
                                color="primary"
                            />
                        )}
                        label={(
                            <>
                                J'accepte
                                <a href={routes.cgu} target="_blank" rel="noopener noreferrer"> les conditions d\'utilisation</a>
                            </>
                        )}
                    />
                </DialogContent>
                <DialogActions className={classes.dialogActions}>
                    <ButtonNormal disabled={!cgu}>
                        S'enregistrer
                    </ButtonNormal>
                </DialogActions>
            </form>
        </>
    );
};

interface Props {
    handleInputChange: (e: ChangeEvent) => void,
    handleInscription: (event: React.FormEvent<HTMLFormElement>) => void,
    showOrthoInscription: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
    orthoInscription: boolean,
    errors?: ErrorUser,
    classes: { [key:string]: string },
    listeOrtho: OrthoData[],
    orthoId: number
}

export default withStyles(styles)(FormInscription);
