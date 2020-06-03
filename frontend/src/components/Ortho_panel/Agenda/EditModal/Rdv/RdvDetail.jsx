import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
    DialogActions,
    DialogContent,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
} from '@material-ui/core';
import {
    Comment, Event, Person, Schedule, Warning, HowToReg,
} from '@material-ui/icons';
import Alert from '@material-ui/lab/Alert';
import moment from 'moment';
import { withStyles } from '@material-ui/core/styles';
import FooterDialog from '../../share/FooterDialog';
import { RaisonDialog } from '#components/share';
import { DUPLICATE_MESSAGE, EMAIL_MESSAGE } from '#components/share/Constants';

const WarningMessage = withStyles({
    root: {
        color: '#cc7a00',
        fontWeight: 'bold',
    },
})(Typography);

const WarningIcon = withStyles({
    root: {
        color: '#cc7a00',
    },
})(Warning);


function RdvDetail(props) {
    const {
        nom, commentaire, confirme, prisPar, handleExtraButton,
        handleDelete, handleModif, date, heureDebut, heureFin, errors,
    } = props;
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [raison, setRaison] = useState('');
    const dateDebut = moment(date).format('dddd DD MMMM YYYY');
    let minutes = moment(heureFin, 'HH:mm').diff(moment(heureDebut, 'HH:mm'), 'minutes');
    const hours = Math.floor(minutes / 60);
    minutes %= 60;
    return (
        <>
            <RaisonDialog
                show={confirmDelete}
                title="Veuillez indiquer une raison pour le patient"
                buttonText="Supprimer"
                raison={raison}
                disabled={!raison}
                handleConfirme={() => handleDelete(raison)}
                handleClose={() => setConfirmDelete(false)}
                handleInputChange={(e) => setRaison(e.target.value)}
            />
            <DialogContent dividers>
                {errors.map((error) => (
                    <Alert variant="filled" severity="error" key={error}>{error}</Alert>
                ))}
                <List aria-label="info-rendez-vous">
                    <ListItem>
                        <ListItemIcon>
                            <Person />
                        </ListItemIcon>
                        <ListItemText
                            primary="Nom du patient"
                            secondary={nom}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon>
                            <Event />
                        </ListItemIcon>
                        <ListItemText primary="Jour du rendez-vous" secondary={`${dateDebut}`} />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon>
                            <Schedule />
                        </ListItemIcon>
                        <ListItemText
                            primary="Durée"
                            secondary={`${hours > 0 ? `${hours} heure(s)` : ''} ${minutes > 0 ? `${minutes} minutes` : ''} (${heureDebut} - ${heureFin})`}
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemIcon>
                            <HowToReg />
                        </ListItemIcon>
                        <ListItemText primary="Pris par" secondary={prisPar === 'Ortho' ? 'Vous' : 'Le patient'} />
                    </ListItem>
                    <ListItem hidden={!commentaire}>
                        <ListItemIcon>
                            <Comment />
                        </ListItemIcon>
                        <ListItemText primary="Commentaire" secondary={commentaire} />
                    </ListItem>
                    <ListItem hidden={confirme}>
                        <ListItemIcon>
                            <WarningIcon size={40} />
                        </ListItemIcon>
                        <ListItemText primary={(
                            <WarningMessage>
                                Le rendez-vous n'est pas confirmé
                            </WarningMessage>
                        )}
                        />
                    </ListItem>

                </List>
            </DialogContent>
            <DialogActions>
                <FooterDialog
                    handleDelete={confirme || prisPar === 'Patient' ? () => setConfirmDelete(true) : () => handleDelete()}
                    handleSubmit={handleModif}
                    handleExtraButton={handleExtraButton}
                    nbButton={2}
                    tooltips={(confirme || prisPar === 'Patient') ? [EMAIL_MESSAGE, DUPLICATE_MESSAGE.RDV] : ['', DUPLICATE_MESSAGE.RDV]}
                    buttonText={['Supprimer', 'Dupliquer', 'Modifier']}
                />
            </DialogActions>
        </>
    );
}

RdvDetail.propTypes = {
    handleDelete: PropTypes.func.isRequired,
    handleModif: PropTypes.func.isRequired,
    handleExtraButton: PropTypes.func.isRequired,
    commentaire: PropTypes.string,
    nom: PropTypes.string.isRequired,
    confirme: PropTypes.bool.isRequired,
    prisPar: PropTypes.string,
    errors: PropTypes.arrayOf(PropTypes.string),
    date: PropTypes.instanceOf(Date).isRequired,
    heureDebut: PropTypes.string.isRequired,
    heureFin: PropTypes.string.isRequired,
};

RdvDetail.defaultProps = {
    commentaire: '',
    prisPar: '',
    errors: [],
};

export default RdvDetail;
