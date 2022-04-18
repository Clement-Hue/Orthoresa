import React from 'react';
import { lighten, styled } from '@mui/material';
import userPicto from 'images/user-picto.png';

const Card = styled('div')(({ theme }) => ({
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    width: 800,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
    },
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
    margin: theme.spacing(4),
    flexGrow: 1,
    overflow: 'auto',
}));

const Field = styled((
    { field, value, className }: {field: string, value: string, className?: string},
) => (
    <div className={className}>
        <span style={{ minWidth: 250, fontWeight: 'bold' }}>
            {field}
            :
        </span>
        <span>{value}</span>
    </div>
))(({ theme }) => ({
    display: 'flex',
    minHeight: 30,
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
    },
}));

const CardTitle = styled('div')(({ theme }) => ({
    position: 'absolute',
    top: -28,
    left: 0,
    fontSize: 11,
    fontWeight: 'bold',
    borderRadius: '10px 10px 0 0',
    backgroundColor: theme.palette.primary.light,
    padding: 6,
}));

const PatientCard: React.FC<{}> = () => (
    <Card>
        <CardTitle>
            Information personnel
        </CardTitle>
        <img
            style={{ minWidth: 159, height: '100%' }}
            src={userPicto}
            alt="user-pictogramme"
        />
        <UserInformationBlock>
            <Field field="Prénom" value="Pierre" />
            <Field field="Nom" value="Ninet" />
            <Field field="Adresse email" value="pierre@hotmail.fr" />
            <Field field="Numéro de téléphone" value="0645854212" />
        </UserInformationBlock>
    </Card>
);

export default PatientCard;
