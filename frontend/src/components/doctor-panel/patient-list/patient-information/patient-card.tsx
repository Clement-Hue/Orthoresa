import React from 'react';
import { lighten, styled } from '@mui/material';
import userPicto from 'images/user-picto.png';
import CardTitle from './card-title';

const Card = styled('div')(({ theme }) => ({
    position: 'relative',
    gap: theme.spacing(4),
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
    borderRadius: 10,
    height: 200,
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
        field, value, className, id,
    }: {field: string, value: string, className?: string, id?: string},
) => (
    <div className={className}>
        <span id={id} style={{ minWidth: 250, fontWeight: 'bold' }}>
            {field}
            :
        </span>
        <span role="textbox" aria-readonly="true" aria-labelledby={id}>{value}</span>
    </div>
))(({ theme }) => ({
    display: 'flex',
    minHeight: 30,
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
    },
}));

const PatientCard: React.FC<{}> = () => (
    <Card role="region" aria-labelledby="patient-card-title">
        <CardTitle>
            <span id="patient-card-title" style={{ padding: 9 }}> Information personnel </span>
        </CardTitle>
        <img
            style={{ minWidth: 160, height: '100%' }}
            src={userPicto}
            alt="user-pictogramme"
        />
        <UserInformationBlock>
            <Field id="firstname-field" field="Prénom" value="Pierre" />
            <Field id="lastname-field" field="Nom" value="Ninet" />
            <Field id="mail-field" field="Adresse email" value="pierre@hotmail.fr" />
            <Field id="tel-field" field="Numéro de téléphone" value="0645854212" />
        </UserInformationBlock>
    </Card>
);

export default PatientCard;
