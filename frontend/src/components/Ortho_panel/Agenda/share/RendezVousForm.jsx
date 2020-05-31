import React from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    CircularProgress,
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

const styles = () => ({
    tabTitle: {
        fontSize: 12,
        color: '#be6b02',
    },
    button: {
        backgroundColor: '#cc7000',
        borderRadius: 15,
        '&:disabled': {
            backgroundColor: '#FF8C00',
        },
        '&:hover': {
            backgroundColor: '#ffa333',
        },
    },
    input: {
        width: '50%',
    },
});

function SelectPatient(props) {
    const {
        errorIndicator, handleInputChange, listPatient, patient,
    } = props;
    return (
        <FormControl fullWidth error={errorIndicator.patient}>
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
                        {`${pat.prenom} ${pat.nom}`}
                    </MenuItem>
                ))}

            </Select>
        </FormControl>
    );
}

function RendezVousForm(props) {
    const {
        classes, handleKeyPress, errorIndicator, handleInputChange,
        handleSwitch, handleSubmit, errors, patient, listPatient, dateDebut,
        heureDebut, heureFin, confirme, loading, commentaire, type, showSwitch, alertMail,
    } = props;

    return (
        <>
            <DialogContent onKeyPress={handleKeyPress}>
                {errors.map((error) => (
                    <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                ))}

                <form noValidate>
                    {listPatient && (
                        <SelectPatient
                            patient={patient}
                            listPatient={listPatient}
                            errorIndicator={errorIndicator}
                            handleInputChange={handleInputChange}
                        />
                    )}
                    <FormControl error={errorIndicator.debut || errorIndicator.fin} fullWidth>
                        <InputLabel htmlFor="jour-input">Jour</InputLabel>
                        <Input
                            name="dateDebut"
                            type="date"
                            id="jour-input"
                            value={dateDebut}
                            onChange={handleInputChange}
                        />
                    </FormControl>
                    <FormControl
                        error={errorIndicator.debut || errorIndicator.date}
                        margin="normal"
                        className={classes.input}
                    >
                        <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                        <Input
                            name="heureDebut"
                            type="time"
                            id="heureDebut-input"
                            value={heureDebut}
                            onChange={handleInputChange}
                        />
                    </FormControl>
                    <FormControl
                        error={errorIndicator.fin || errorIndicator.date}
                        margin="normal"
                        className={classes.input}
                    >
                        <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                        <Input
                            name="heureFin"
                            type="time"
                            id="heureFin-input"
                            value={heureFin}
                            onChange={handleInputChange}
                        />
                    </FormControl>
                    <FormControl error={errorIndicator.commentaire} fullWidth>
                        <InputLabel htmlFor="commentaire-input">Commentaire (Optionnel)</InputLabel>
                        <Input
                            name="commentaire"
                            type="text"
                            id="commentaire-input"
                            multiline
                            rows={4}
                            value={commentaire}
                            onChange={handleInputChange}
                        />
                    </FormControl>
                    <FormGroup row hidden={!showSwitch}>
                        <FormControlLabel
                            control={
                                <Switch name="confirme" checked={confirme} onChange={handleSwitch} />
                            }
                            label="Confirmer le rendez-vous"
                        />
                    </FormGroup>
                </form>
            </DialogContent>
            <DialogActions>
                {alertMail && <div className="col text-muted">Un email sera envoyé au patient</div>}
                {(loading && alertMail) ? (
                    <Button className={classes.button} variant="contained" disabled>
                        <CircularProgress size={24} />
                            Envoi du mail...
                    </Button>
                ) : (
                    <Button
                        className={classes.button}
                        variant="contained"
                        onClick={handleSubmit}
                    >
                        {type === 'add' && 'Ajouter' }
                        {type === 'edit' && 'Enregistrer' }
                    </Button>
                )}
            </DialogActions>
        </>
    );
}

RendezVousForm.propTypes = {
    type: PropTypes.string.isRequired,
    showSwitch: PropTypes.bool,
    alertMail: PropTypes.bool.isRequired,
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    errorIndicator: PropTypes.objectOf(PropTypes.bool).isRequired,
    errors: PropTypes.arrayOf(PropTypes.string).isRequired,
    listPatient: PropTypes.arrayOf(PropTypes.object),
    confirme: PropTypes.bool.isRequired,
    loading: PropTypes.bool.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    handleSwitch: PropTypes.func.isRequired,
    handleKeyPress: PropTypes.func.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    patient: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
    dateDebut: PropTypes.string.isRequired,
    commentaire: PropTypes.string.isRequired,
};
RendezVousForm.defaultProps = {
    patient: '',
    listPatient: null,
    showSwitch: true,
};

SelectPatient.propTypes = {
    errorIndicator: PropTypes.objectOf(PropTypes.bool).isRequired,
    listPatient: PropTypes.arrayOf(PropTypes.object).isRequired,
    handleInputChange: PropTypes.func.isRequired,
    patient: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default withStyles(styles)(RendezVousForm);
