import { Patient } from 'types';
import React, { useState } from 'react';
import { FormButton, ConfirmDialog } from '#share';

const ActivePatientActions: React.FC<Props> = (
    { patient, onArchived },
) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const handleConfirm = () => {
        onArchived(patient);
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
            <FormButton
                color="error"
                onClick={() => setShowConfirm(true)}
            >
                Archiver
            </FormButton>
        </>
    );
};

interface Props {
    patient: Patient
    onArchived: (patient: Patient) => void
}

export default ActivePatientActions;
