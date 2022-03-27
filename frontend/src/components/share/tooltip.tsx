import React from 'react';
import { styled } from '@mui/styles';
import {
    Tooltip as MuiTooltip, TooltipProps,
} from '@mui/material';

const CustomTooltip = styled(({ className, ...props }: TooltipProps) => (
    <MuiTooltip arrow placement="top" {...props} componentsProps={{ tooltip: { className } }} />
))(({ theme }) => ({
    fontSize: 14,
    backgroundColor: theme.palette.primary.dark,
}));

export default CustomTooltip;
