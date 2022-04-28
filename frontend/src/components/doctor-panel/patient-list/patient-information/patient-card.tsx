import React, { ChangeEvent, useEffect, useState } from 'react';
import {
    Box, IconButton, lighten, styled,
} from '@mui/material';
import userPicto from 'images/user-picto.png';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import * as api from 'api';
import { Edit } from '@mui/icons-material';
import { useAlertSnackbar } from 'components/share/alert-snackbar';
import { Patient } from 'types';
import { formatServError } from 'utils';
import CardTitle from './card-title';
import { EditField } from '#share';

const Card = styled('div')(({ theme }) => ({
    position: 'relative',
    gap: theme.spacing(4),
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
    borderRadius: 10,
    height: 250,
    borderWidth: 5,
    background: `linear-gradient(200deg, ${theme.palette.primary.light} 0%, 
     ${lighten(theme.palette.primary.light, 0.7)} 100%)`,
    borderColor: theme.palette.primary.light,
    borderStyle: 'solid',
    padding: theme.spacing(2),
}));

const UserInformationBlock = styled('div')(({ theme }) => ({
    flexGrow: 1,
    overflow: 'auto',
}));

const Field = styled((
    {
        field, value, className, id, onValidate, onCancel, onChange,
    }: {field: string, value?: string, className?: string, id?: string, onValidate?: () => void,
    onCancel?: () => void, onChange?: (e: ChangeEvent<HTMLInputElement>) => void},
) => {
    const [edit, setEdit] = useState(false);
    const handleValidation = async () => {
        await onValidate?.();
        setEdit(false);
    };

    const handleCancellation = () => {
        onCancel?.();
        setEdit(false);
    };
    return (
        <div className={className}>
            <span id={id} style={{ minWidth: 250, fontWeight: 'bold' }}>
                {field}
                :
            </span>
            <Box
                sx={{ display: 'flex', alignItems: 'center' }}
                aria-labelledby={id}
            >
                <EditField
                    edit={edit}
                    onValidate={handleValidation}
                    onCancel={handleCancellation}
                    onChange={onChange}
                    value={value}
                />
                {onValidate && onCancel && !edit && (
                    <IconButton
                        onClick={() => setEdit(true)}
                        aria-label="Éditer"
                    >
                        <Edit />
                    </IconButton>
                )}
            </Box>
        </div>
    );
})(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    minHeight: 40,
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        alignItems: 'start',
    },
}));

const PatientCard: React.FC<Props> = ({ patientId }) => {
    const queryClient = useQueryClient();
    const { alertMessage } = useAlertSnackbar();
    const { data: patient } = useQuery(['patient', patientId], () => api.getPatient(patientId));
    const [field, setField] = useState<Partial<Patient>>({ firstname: '', lastname: '' });
    const updatePatient = useMutation(() => api.updatePatient(patientId, {
        lastname: field.lastname, firstname: field.firstname, rdvDuration: patient?.rdvDuration,
    }), {
        onError(error) {
            resetField();
            alertMessage('error', formatServError(error));
        },
        onSuccess(data) {
            queryClient.setQueryData(['patient', patientId], data);
            alertMessage('success');
        },
    });

    const resetField = () => {
        setField({
            firstname: patient?.firstname,
            lastname: patient?.lastname,
        });
    };

    useEffect(() => {
        setField({ firstname: patient?.firstname, lastname: patient?.lastname });
    }, [patient]);

    return (
        <Card role="region" aria-labelledby="patient-card-title">
            <CardTitle>
                <span id="patient-card-title" style={{ padding: 9 }}> Information personnel </span>
            </CardTitle>
            <img
                style={{ minWidth: 187, height: '90%' }}
                src={userPicto}
                alt="user-pictogramme"
            />
            <UserInformationBlock>
                <Field
                    onValidate={updatePatient.mutate}
                    onChange={(e) => setField((v) => (
                        { ...v, firstname: e.target.value }))}
                    onCancel={resetField}
                    id="firstname-field"
                    field="Prénom"
                    value={field.firstname}
                />
                <Field
                    onValidate={updatePatient.mutate}
                    onChange={(e) => setField((v) => (
                        { ...v, lastname: e.target.value }))}
                    onCancel={resetField}
                    id="lastname-field"
                    field="Nom"
                    value={field.lastname}
                />
                <Field id="mail-field" field="Adresse email" value={patient?.email} />
                <Field id="tel-field" field="Numéro de téléphone" value={patient?.phoneNumber} />
            </UserInformationBlock>
        </Card>
    );
};

interface Props {
    patientId: number
}

export default PatientCard;
