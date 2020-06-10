import React from 'react';
import {
    DialogActions,
    DialogContent,
    FormControl,
    FormControlLabel,
    FormGroup,
    Input,
    InputLabel,
    MenuItem,
    Switch,
    TextField,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import { EMAIL_ALERTE } from '#helper';
import { ShowErrors, ButtonNormal } from '#share';
import { ErrorRdv, RdvData, PatientActive } from '#components/Interfaces';

const styles = () => ({
    input: {
        width: '50%',
    },
});

const RendezVousForm: React.FC<Props> = ({
    classes, handleInputChange, handleSwitch, handleSubmit, errors,
    loading = false, buttonText, showSwitch = true, alertMail, values, listPatient,
}) => (
    <>
        <form noValidate onSubmit={handleSubmit}>
            <DialogContent>
                <ShowErrors errors={errors} />
                {listPatient && (
                    <>
                        <TextField
                            fullWidth
                            id="select-patient"
                            select
                            name="patientId"
                            label="Choix du patient"
                            value={values.patientId}
                            onChange={handleInputChange}
                            error={!!errors.patient}
                            helperText={errors.patient}
                        >
                            {listPatient.map((pat) => (
                                <MenuItem value={pat.id} key={pat.id}>
                                    {pat.pseudo}
                                </MenuItem>
                            ))}
                        </TextField>
                    </>
                )}
                <FormControl error={!!errors.date} fullWidth>
                    <InputLabel htmlFor="jour-input">Jour</InputLabel>
                    <Input
                        name="dateDebut"
                        type="date"
                        id="jour-input"
                        value={values.date}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl
                    error={!!errors.debut || !!errors.date}
                    margin="normal"
                    className={classes.input}
                >
                    <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                    <Input
                        name="heureDebut"
                        type="time"
                        id="heureDebut-input"
                        value={values.heureDebut}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl
                    error={!!errors.fin || !!errors.date}
                    margin="normal"
                    className={classes.input}
                >
                    <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                    <Input
                        name="heureFin"
                        type="time"
                        id="heureFin-input"
                        value={values.heureFin}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl error={!!errors.commentaire} fullWidth>
                    <InputLabel htmlFor="commentaire-input">Commentaire (Optionnel)</InputLabel>
                    <Input
                        name="commentaire"
                        type="text"
                        id="commentaire-input"
                        multiline
                        rows={4}
                        value={values.commentaire}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormGroup row hidden={!showSwitch}>
                    <FormControlLabel
                        control={
                            <Switch name="confirme" checked={values.confirme} onChange={handleSwitch} />
                        }
                        label="Confirmer le rendez-vous"
                    />
                </FormGroup>
            </DialogContent>
            <DialogActions>
                {alertMail && <div className="col text-muted">{EMAIL_ALERTE}</div>}
                <ButtonNormal
                    loading={loading}
                >
                    {buttonText}
                </ButtonNormal>
            </DialogActions>
        </form>
    </>
);

interface Props {
    handleSubmit: ((event: React.FormEvent<HTMLFormElement>) => void) | undefined,
    handleSwitch: ((e: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void) | undefined,
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void,
    classes: { [key:string]: string},
    alertMail: boolean,
    buttonText: string,
    errors: ErrorRdv,
    listPatient?: Array<PatientActive>,
    values: RdvData,
    showSwitch?: boolean,
    loading?: boolean
}


export default withStyles(styles)(RendezVousForm);
