import React from 'react';
import PropTypes from 'prop-types';
import {
    DialogActions, DialogContent, FormControl, Input, InputLabel,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';
import FooterDialog from './FooterDialog';
import { DUPLICATE_MESSAGE } from '#components/share/Constants';

const styles = () => ({
    input: {
        width: '50%',
    },
});


function AbsenceForm(props) {
    const {
        handleKeyPress, errors, classes, handleInputChange,
        handleSubmit, errorIndicator, dateDebut, raison, heureFin, heureDebut,
        dateFin, type, handleDelete, handleExtraButton,
    } = props;
    return (
        <>
            <DialogContent onKeyPress={handleKeyPress}>
                <form noValidate>
                    {errors.map((error) => (
                        <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                    ))}
                    <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.debut}>
                        <InputLabel htmlFor="date-debut-input">Date de début</InputLabel>
                        <Input
                            name="dateDebut"
                            type="date"
                            id="date-debut-input"
                            value={dateDebut}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.fin}>
                        <InputLabel htmlFor="date-fin-input">Date de fin</InputLabel>
                        <Input
                            name="dateFin"
                            type="date"
                            id="date-fin-input"
                            value={dateFin}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.debut}>
                        <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                        <Input
                            name="heureDebut"
                            type="time"
                            id="heureDebut-input"
                            value={heureDebut}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="dense" className={classes.input} error={errorIndicator.date || errorIndicator.fin}>
                        <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                        <Input
                            name="heureFin"
                            type="time"
                            id="heureFin-input"
                            value={heureFin}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="normal" fullWidth error={errorIndicator.raison}>
                        <InputLabel htmlFor="raison-input">Raison (Optionnel</InputLabel>
                        <Input
                            name="raison"
                            type="text"
                            id="raison-input"
                            value={raison}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                </form>
            </DialogContent>
            <DialogActions>
                <FooterDialog
                    handleSubmit={handleSubmit}
                    handleDelete={handleDelete}
                    handleExtraButton={handleExtraButton}
                    buttonText={(type === 'edit' && ['Supprimer', 'Renouveler', 'Modifier']) || (type === 'add' && ['Ajouter'])}
                    tooltips={['', DUPLICATE_MESSAGE.ABS]}
                />
            </DialogActions>
        </>
    );
}

AbsenceForm.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    errorIndicator: PropTypes.objectOf(PropTypes.bool).isRequired,
    handleDelete: PropTypes.func,
    handleKeyPress: PropTypes.func.isRequired,
    handleInputChange: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    dateDebut: PropTypes.string.isRequired,
    raison: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
    heureDebut: PropTypes.string.isRequired,
    dateFin: PropTypes.string.isRequired,
    errors: PropTypes.arrayOf(PropTypes.string).isRequired,
    type: PropTypes.string.isRequired,
    handleExtraButton: PropTypes.func,
};

AbsenceForm.defaultProps = {
    handleDelete: null,
    handleExtraButton: null,
};

export default withStyles(styles)(AbsenceForm);
