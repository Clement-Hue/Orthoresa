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
        errors, classes, handleInputChange,
        handleSubmit, values, type, handleDelete, handleExtraButton,
    } = props;
    return (
        <>
            <form noValidate onSubmit={handleSubmit}>
                <DialogContent>
                    {Object.values(errors).map((error) => (
                        <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                    ))}
                    <FormControl margin="dense" className={classes.input} error={!!errors.date || !!errors.debut}>
                        <InputLabel htmlFor="date-debut-input">Date de début</InputLabel>
                        <Input
                            name="dateDebut"
                            type="date"
                            id="date-debut-input"
                            value={values.dateDebut}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="dense" className={classes.input} error={!!errors.date || !!errors.fin}>
                        <InputLabel htmlFor="date-fin-input">Date de fin</InputLabel>
                        <Input
                            name="dateFin"
                            type="date"
                            id="date-fin-input"
                            value={values.dateFin}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="dense" className={classes.input} error={!!errors.date || !!errors.debut}>
                        <InputLabel htmlFor="heureDebut-input">Heure de début</InputLabel>
                        <Input
                            name="heureDebut"
                            type="time"
                            id="heureDebut-input"
                            value={values.heureDebut}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="dense" className={classes.input} error={!!errors.date || !!errors.fin}>
                        <InputLabel htmlFor="heureFin-input">Heure de fin</InputLabel>
                        <Input
                            name="heureFin"
                            type="time"
                            id="heureFin-input"
                            value={values.heureFin}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                    <FormControl margin="normal" fullWidth error={!!errors.raison}>
                        <InputLabel htmlFor="raison-input">Raison (Optionnel</InputLabel>
                        <Input
                            name="raison"
                            type="text"
                            id="raison-input"
                            value={values.raison}
                            onChange={handleInputChange}
                        />
                    </FormControl>

                </DialogContent>
                <DialogActions>
                    <FooterDialog
                        handleDelete={handleDelete}
                        handleExtraButton={handleExtraButton}
                        buttonText={(type === 'edit' && ['Supprimer', 'Renouveler', 'Modifier']) || (type === 'add' && ['Ajouter'])}
                        tooltips={['', DUPLICATE_MESSAGE.ABS]}
                    />
                </DialogActions>
            </form>
        </>
    );
}

AbsenceForm.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    handleDelete: PropTypes.func,
    handleInputChange: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    values: PropTypes.objectOf(PropTypes.string).isRequired,
    errors: PropTypes.objectOf(PropTypes.string).isRequired,
    type: PropTypes.string.isRequired,
    handleExtraButton: PropTypes.func,
};

AbsenceForm.defaultProps = {
    handleDelete: null,
    handleExtraButton: null,
};

export default withStyles(styles)(AbsenceForm);
