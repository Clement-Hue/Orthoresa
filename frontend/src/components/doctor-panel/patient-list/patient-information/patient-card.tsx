import React, { ChangeEvent, useState } from 'react';
import {
    Box, IconButton, lighten, styled,
} from '@mui/material';
import userPicto from 'images/user-picto.png';
import { useQuery } from 'react-query';
import * as api from 'api';
import { Edit } from '@mui/icons-material';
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
        field, value, className, id, handleValidate, handleCancel, handleChange,
    }: {field: string, value?: string, className?: string, id?: string, handleValidate?: () => void,
    handleCancel?: () => void, handleChange?: (e: ChangeEvent) => void},
) => {
    const [edit, setEdit] = useState(false);
    return (
        <div className={className}>
            <span id={id} style={{ minWidth: 250, fontWeight: 'bold' }}>
                {field}
                :
            </span>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <EditField
                    edit={edit}
                    onValidate={handleValidate}
                    onCancel={handleCancel}
                    onChange={handleChange}
                    aria-labelledby={id}
                    value={value}
                />
                {handleValidate && handleCancel && !edit && (
                    <IconButton
                        onClick={() => setEdit(true)}
                        aria-label="edit"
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
    const { data: patient } = useQuery(['patient', patientId], () => api.getPatient(patientId));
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
                    handleCancel={() => {}}
                    handleValidate={() => {}}
                    id="firstname-field"
                    field="Prénom"
                    value={patient?.firstname}
                />
                <Field
                    handleValidate={() => {}}
                    handleCancel={() => {}}
                    id="lastname-field"
                    field="Nom"
                    value={patient?.lastname}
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
