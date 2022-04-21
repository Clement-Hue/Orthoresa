import { styled } from '@mui/material';

const CardTitle = styled('div')(({ theme }) => ({
    position: 'absolute',
    top: -20,
    overflow: 'hidden',
    left: 0,
    fontSize: 12,
    fontWeight: 'bold',
    borderRadius: '10px 10px 0 0',
    backgroundColor: theme.palette.primary.light,
    height: 20,
}));

export default CardTitle;
