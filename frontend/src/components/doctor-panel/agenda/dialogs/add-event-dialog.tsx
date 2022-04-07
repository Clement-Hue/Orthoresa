import {
    Dialog, Tab,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import AddRendezVousForm from 'components/doctor-panel/agenda/dialogs/add-rendez-vous-form';
import { TabContext, TabPanel, TabList } from '@mui/lab';
import { RendezVous, Absence } from 'types';
import AddAbsenceForm from 'components/doctor-panel/agenda/dialogs/add-absence-form';
import moment from 'moment';

const AddEventDialog: React.FC<Props> = ({
    open, onClose, start: startProp, end: endProps, onAddedRdv,
    onAddedAbs,
}) => {
    const [tabValue, setTabValue] = useState('1');
    const start = startProp ? moment(startProp).format('YYYY-MM-DDTHH:mm') : '';
    const end = endProps ? moment(endProps).format('YYYY-MM-DDTHH:mm') : '';

    useEffect(() => {
        if (open) setTabValue('1');
    }, [open]);

    return (
        <Dialog
            open={open}
            fullWidth
            maxWidth="sm"
            onClose={onClose}
        >
            <TabContext value={tabValue}>
                <TabList
                    onChange={(e, tab) => setTabValue(tab)}
                    variant="fullWidth"
                    aria-label="Ajouter un événement"
                >
                    <Tab value="1" label="Ajouter un rendez-vous" />
                    <Tab value="2" label="Ajouter une absence" />
                </TabList>
                <TabPanel value="1" sx={{ p: 0 }}>
                    <AddRendezVousForm
                        start={start}
                        end={end}
                        onSubmit={onAddedRdv}
                        onClose={onClose}
                    />
                </TabPanel>
                <TabPanel value="2" sx={{ p: 0 }}>
                    <AddAbsenceForm
                        start={start}
                        end={end}
                        onSubmit={onAddedAbs}
                        onClose={onClose}
                    />
                </TabPanel>
            </TabContext>
        </Dialog>
    );
};

interface Props {
    open: boolean
    onClose: () => void
    start?: string | Date
    end?: string | Date
    onAddedRdv?: (rdv: RendezVous[]) => void
    onAddedAbs?: (abs: Absence[]) => void
}

export default AddEventDialog;
