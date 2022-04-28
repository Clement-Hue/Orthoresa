import React from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { styled } from '@mui/styles';
import { RegistrationData } from 'types';
import EditField from './edit-field';

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    '&:hover': {
        backgroundColor: theme.palette.action.selected,
    },
}));

const InfoUserTable: React.FC<Props> = ({
    handleSubmit, user,
}) => (
    <TableContainer>
        <Table size="medium">
            <TableHead>
                <TableRow sx={{ backgroundColor: 'primary.light' }}>
                    <TableCell colSpan={2}> Informations personnelles</TableCell>
                    <TableCell colSpan={1}> Modifier</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                <StyledTableRow>
                    <EditField
                        initValue={user?.lastname}
                        name="Nom"
                        fieldName="lastname"
                        handleSubmit={handleSubmit}
                    />
                </StyledTableRow>
                <StyledTableRow>
                    <EditField
                        initValue={user?.firstname}
                        name="Prénom"
                        fieldName="firstname"
                        handleSubmit={handleSubmit}
                    />
                </StyledTableRow>
                <StyledTableRow>
                    <EditField
                        initValue={user?.email}
                        name="Adresse email"
                        fieldName="email"
                        handleSubmit={handleSubmit}
                    />
                </StyledTableRow>
                <StyledTableRow>
                    <EditField
                        initValue={user?.phoneNumber}
                        name="Numéro de téléphone"
                        fieldName="phoneNumber"
                        handleSubmit={handleSubmit}
                    />
                </StyledTableRow>
            </TableBody>
        </Table>
    </TableContainer>
);

interface Props {
    handleSubmit: (value: string, fieldName: string) => void,
    user?: RegistrationData,
}

export default InfoUserTable;
