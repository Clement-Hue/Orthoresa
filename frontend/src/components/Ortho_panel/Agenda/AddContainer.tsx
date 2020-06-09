import React, { useState } from 'react';
import { Tab, Tabs } from '@material-ui/core';
import { withStyles } from '@material-ui/core/styles';
import moment from 'moment';
import { AddAbsContainer, AddRdvContainer } from './AddModal';
import {
    ValidatedAbsData, ValidatedRdvData, Type, SelectedCell,
} from '#interfaces';

const styles = () => ({});

const MyTabs = withStyles({
    root: {
        backgroundColor: '#fff2e6',
    },
    indicator: {
        backgroundColor: 'red',
    },
})(Tabs);

const MyTab = withStyles({
    root: {
        fontSize: 14,
        color: '#be6b02',
    },
    selected: {
        backgroundColor: '#f2c6a6',
    },
})(Tab);


const AddContainer: React.FC<Props> = ({
    selectedCell, newEvent, closeModal, classes,
}) => {
    /**
     * Check si c'est une range selection ou un click selection et met à
     * jour les states en conséquence * pour pré-remplir les formulaire
     * d'ajout d'absence ou de rendez-vous
     */
    const values = {
        dateDebut: moment(selectedCell.start).format('YYYY-MM-DD'),
        heureDebut: moment(selectedCell.start).format('HH:mm'),
        dateFin: moment(selectedCell.end).format('YYYY-MM-DD'),
        heureFin: moment(selectedCell.end).format('HH:mm'),
    };
    const [tab, setTab] = useState<Type>(Type.rdv);
    return (
        <>
            <MyTabs
                value={tab}
                onChange={(e, tabValue) => setTab(tabValue)}
                variant="fullWidth"
                aria-label="switch-event"
                className={classes.tabs}
            >
                <MyTab value={Type.rdv} label={<div> Ajouter un rendez-vous</div>} />
                <MyTab value={Type.abs} label={<div> Ajouter une absence </div>} />
            </MyTabs>
            <>
                {{
                    [Type.rdv]: <AddRdvContainer
                        newEvent={newEvent}
                        closeModal={closeModal}
                        date={values.dateDebut}
                        heureDebut={values.heureDebut}
                        heureFin={values.heureFin}
                    />,
                    [Type.abs]: <AddAbsContainer
                        newEvent={newEvent}
                        closeModal={closeModal}
                        dateDebut={values.dateDebut}
                        dateFin={values.dateFin}
                        heureDebut={values.heureDebut}
                        heureFin={values.heureFin}
                    />,
                }[tab]}
            </>
        </>
    );
};

interface Props {
    newEvent: (data: ValidatedAbsData | ValidatedRdvData, type: Type) => void,
    closeModal: () => void,
    classes: { [key: string] : string},
    selectedCell: SelectedCell,
}

export default withStyles(styles)(AddContainer);
