import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Tab, Tabs } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import moment from 'moment';
import AbsenceModal from './Absence.modal';
import RendezVousModal from './RendezVous.modal';


const styles = (theme) => ({});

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


class Agenda_AddModal extends Component {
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
    switchModal = ({ modal }) => (
        <>
            {{
                rendez_vous: <RendezVousModal {...this.props} {...this.state} />,
                absence: <AbsenceModal {...this.props} {...this.state} />,
            }[modal]}
        </>
    );

    /**
     * Permet de basculer du modal ajout rendez-vous et absence lors du clique sur le tab
     */
    handleChangeTab = (event, tab) => {
        let modalName = '';
        if (tab === 0) modalName = 'rendez_vous';
        else if (tab === 1) modalName = 'absence';
        this.setState({
            modalName,
            tab,
        });
    };

    /**
     * Check si c'est une range selection ou un click selection et met à jour les states en conséquence
     * pour pré-remplir les formulaire d'ajout d'absence ou de rendez-vous
     */
    componentDidMount() {
        this.setState({
            dateDebut: moment(this.props.selected_cell.start).format('YYYY-MM-DD'),
            heureDebut: moment(this.props.selected_cell.start).format('HH:mm'),
            dateFin: moment(this.props.selected_cell.end).format('YYYY-MM-DD'),
            heureFin: moment(this.props.selected_cell.end).format('HH:mm'),
            modalName: 'rendez_vous',
        });
    }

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

AbsenceModal.propTypes = {
    new_event: PropTypes.func.isRequired,
    selected_cell: PropTypes.object.isRequired,
    closeModal: PropTypes.func.isRequired,
};

export default withStyles(styles)(Agenda_AddModal);
