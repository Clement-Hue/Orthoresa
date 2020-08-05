import React from 'react';
import {
    DialogActions, DialogContent, FormControl, Input, InputLabel,
} from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import FooterDialog from './FooterDialog';
import { ShowErrors } from '#share';
import { AbsData, ErrorAbs, Mode } from '#types';
import { RENEW_MESSAGE } from '#helpers';

const styles = () => ({
    input: {
        width: '50%',
    },
});


const AbsenceForm: React.FC<Props> = (props: Props) => {
    const {
        errors, classes, handleInputChange,
        handleSubmit, values, mode, handleDelete, handleExtraButton,
    } = props;
    return (
        <>
            <form noValidate onSubmit={handleSubmit}>
                <DialogContent>
                    <ShowErrors errors={errors} />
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
                        buttonText={mode === Mode.edit ? ['Supprimer', 'Renouveler', 'Modifier'] : ['Ajouter']}
                        tooltips={['', RENEW_MESSAGE.ABS]}
                    />
                </DialogActions>
            </form>
        </>
    );
};

interface Props {
    handleExtraButton?: (nbRenew: number) => void,
    handleDelete?: () => void,
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void,
    classes: { input: string },
    values: AbsData,
    errors: ErrorAbs,
    mode: Mode
}


export default withStyles(styles)(AbsenceForm);
