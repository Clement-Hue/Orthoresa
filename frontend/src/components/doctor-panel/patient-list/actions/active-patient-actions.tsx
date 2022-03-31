import { Patient } from 'types';
import React, { useState } from 'react';
import { Button, ConfirmDialog } from '#share';

const ActivePatientActions: React.FC<Props> = (
    { patient, onArchived },
) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const handleConfirm = () => {
        onArchived(patient.id);
        setShowConfirm(false);
    };
    return (
        <>
            <ConfirmDialog
                show={showConfirm}
                title="Êtes-vous sûr de vouloir archiver ce patient ? "
                buttonText="Archiver"
                handleConfirm={handleConfirm}
                handleClose={() => setShowConfirm(false)}
            >
                Ce patient sera archivé
            </ConfirmDialog>
            <Button
                color="error"
                onClick={() => setShowConfirm(true)}
            >
                Archiver
            </Button>
        </>
    );
};

interface Props {
    patient: Patient
    onArchived: (id: number) => void
}

export default ActivePatientActions;
