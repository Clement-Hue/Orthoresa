import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Tab, Tabs } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import moment from 'moment';
import AbsenceModal from './Absence.modal';
import RendezVousModal from './RendezVous.modal';


const styles = () => ({});

const MyTabs = withStyles({
    root: {
        backgroundColor: '#fff2e6',
    },
    indicator: {
        backgroundColor: 'red',
    },
})(Tabs);

const Mytab = withStyles({
    root: {
        fontSize: 14,
        color: '#be6b02',
    },
    selected: {
        backgroundColor: '#f2c6a6',
    },
})(Tab);


class AgendaAddModal extends Component {
    constructor() {
        super();
        this.state = {
            modalName: '',
            dateDebut: '',
            heureDebut: '',
            dateFin: '',
            heureFin: '',
            tab: 0,
        };
    }

    /**
     * Check si c'est une range selection ou un click selection et met à
     * jour les states en conséquence * pour pré-remplir les formulaire
     * d'ajout d'absence ou de rendez-vous
     */
    componentDidMount() {
        const { selectedCell } = this.props;
        this.setState({
            dateDebut: moment(selectedCell.start).format('YYYY-MM-DD'),
            heureDebut: moment(selectedCell.start).format('HH:mm'),
            dateFin: moment(selectedCell.end).format('YYYY-MM-DD'),
            heureFin: moment(selectedCell.end).format('HH:mm'),
            modalName: 'rendezVous',
        });
    }

    /**
     * Définie le modal à afficher
     * @param {str} modalNameœ: nom du modal à afficher selon l'énum SOUS_MODAL
     */
    showModal = (modalName) => {
        this.setState({
            modalName,
        });
    };


    /**
     * Switch de entre le modal absence ou rendez-vous
     */
    switchModal = ({ modal }) => {
        const { newEvent, closeModal } = this.props;
        const {
            dateDebut, dateFin, heureFin, heureDebut,
        } = this.state;
        return (
            <>
                {{
                    rendezVous: <RendezVousModal
                        newEvent={newEvent}
                        closeModal={closeModal}
                        dateDebut={dateDebut}
                        heureDebut={heureDebut}
                        heureFin={heureFin}
                    />,
                    absence: <AbsenceModal
                        newEvent={newEvent}
                        closeModal={closeModal}
                        dateDebut={dateDebut}
                        dateFin={dateFin}
                        heureDebut={heureDebut}
                        heureFin={heureFin}
                    />,
                }[modal]}
            </>
        );
    };

    /**
     * Permet de basculer du modal ajout rendez-vous et absence lors du clique sur le tab
     */
    handleChangeTab = (event, tab) => {
        let modalName = '';
        if (tab === 0) modalName = 'rendezVous';
        else if (tab === 1) modalName = 'absence';
        this.setState({
            modalName,
            tab,
        });
    };


    render() {
        const { modalName, tab } = this.state;
        const { classes } = this.props;
        return (
            <>
                <MyTabs
                    value={tab}
                    onChange={this.handleChangeTab}
                    variant="fullWidth"
                    aria-label="switch-event"
                    className={classes.tabs}
                >
                    <Mytab label={<div> Ajouter un rendez-vous</div>} />
                    <Mytab label={<div> Ajouter une absence </div>} />
                </MyTabs>
                <this.switchModal modal={modalName} />
            </>
        );
    }
}

AgendaAddModal.propTypes = {
    classes: PropTypes.objectOf(PropTypes.string).isRequired,
    newEvent: PropTypes.func.isRequired,
    selectedCell: PropTypes.objectOf(PropTypes.any).isRequired,
    closeModal: PropTypes.func.isRequired,
};

export default withStyles(styles)(AgendaAddModal);
