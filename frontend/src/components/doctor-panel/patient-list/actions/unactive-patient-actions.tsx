import { Patient } from 'types';
import React, { useState } from 'react';
import { FormButton, ConfirmDialog } from '#share';

const UnactivePatientActions: React.FC<Props> = (
    { patient, onRefused, onAccepted },
) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const handleConfirm = () => {
        onRefused(patient);
        setShowConfirm(false);
    };
    return (
        <>
            <ConfirmDialog
                show={showConfirm}
                title="Êtes-vous sûr de vouloir refuser ce patient ? "
                buttonText="Refuser"
                handleConfirm={handleConfirm}
                handleClose={() => setShowConfirm(false)}
            >
                Ce patient sera refusé
            </ConfirmDialog>
            <FormButton
                variant="text"
                color="success"
                onClick={() => onAccepted(patient)}
            >
                Accepter
            </FormButton>
            <FormButton
                color="error"
                onClick={() => setShowConfirm(true)}
            >
                Refuser
            </FormButton>
        </>
    );
};

interface Props {
    patient: Patient
    onRefused: (patient: Patient) => void
    onAccepted: (patient: Patient) => void
}

export default UnactivePatientActions;
