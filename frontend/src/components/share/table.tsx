import {
    lighten, styled, TableCell, TableRow as MuiTableRow,
} from '@mui/material';

export const TableRow = styled(MuiTableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: lighten(theme.palette.primary.light, 0.7),
    },
    '&:hover': {
        backgroundColor: lighten(theme.palette.primary.main, 0.5),
    },
}));

export const TableHeaderRow = styled(MuiTableRow)(({ theme }) => ({
    backgroundColor: theme.palette.primary.light,
}));

export const TitleCell = styled(TableCell)({
    fontWeight: 'bold',
});
