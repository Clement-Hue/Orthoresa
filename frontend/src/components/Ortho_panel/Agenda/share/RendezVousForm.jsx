import React from 'react';
import PropTypes from 'prop-types';
import {
    DialogActions,
    DialogContent,
    FormControl,
    FormControlLabel,
    FormGroup,
    Input,
    InputLabel,
    MenuItem,
    Select,
    Switch,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';
import { ButtonNormal } from '#components/share/Buttons';
import { EMAIL_ALERTE } from '#components/share/Constants';

const styles = () => ({
    input: {
        width: '50%',
    },
});

function SelectPatient(props) {
    const {
        errors, handleInputChange, patient, listPatient,
    } = props;
    return (
        <FormControl fullWidth error={!!errors.patient}>
            <InputLabel id="choix-patient-input">Choix du patient</InputLabel>
            <Select
                labelId="choix-patient-input"
                id="select-input"
                value={patient}
                name="patient"
                onChange={handleInputChange}
            >
                {listPatient.map((pat) => (
                    <MenuItem value={pat.id} key={pat.id}>
                        {pat.pseudo}
                    </MenuItem>
                ))}

            </Select>
        </FormControl>
    );
}

function RendezVousForm(props) {
    const {
        classes, handleInputChange, handleSwitch, handleSubmit, errors,
        loading, buttonText, showSwitch, alertMail, values, listPatient,
    } = props;
    return (
        <>
            <form noValidate onSubmit={handleSubmit}>
                <DialogContent>
                    {Object.values(errors).map((error) => (
                        <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                    ))}

                    {listPatient && (
                        <SelectPatient
                            patient={values.patient}
                            listPatient={listPatient}
                            errors={errors}
                            handleInputChange={handleInputChange}
                        />
                    )}
                    <FormControl error={!!errors.debut || !!errors.fin} fullWidth>
                        <InputLabel htmlFor="jour-input">Jour</InputLabel>
                        <Input
                            name="dateDebut"
                            type="date"
                            id="jour-input"
                            value={values.dateDebut}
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
}

RendezVousForm.propTypes = {
    buttonText: PropTypes.string.isRequired,
    alertMail: PropTypes.bool.isRequired,
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    errors: PropTypes.objectOf(PropTypes.string).isRequired,
    handleSubmit: PropTypes.func.isRequired,
    handleSwitch: PropTypes.func.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    listPatient: PropTypes.arrayOf(PropTypes.object),
    values: PropTypes.objectOf(PropTypes.any).isRequired,
    showSwitch: PropTypes.bool,
    loading: PropTypes.bool,
};
RendezVousForm.defaultProps = {
    listPatient: null,
    showSwitch: true,
    loading: false,
};

SelectPatient.propTypes = {
    listPatient: PropTypes.arrayOf(PropTypes.object).isRequired,
    patient: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    errors: PropTypes.objectOf(PropTypes.string).isRequired,
    handleInputChange: PropTypes.func.isRequired,
};

export default withStyles(styles)(RendezVousForm);
