import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import {
    Tooltip,
} from '@material-ui/core';

const styles = () => ({
    tooltip: {
        fontSize: 14,
        backgroundColor: '#cc7000',
    },
});

const MyTooltip: React.FC<Props> = ({
    children, title, placement = 'top', arrow = true, classes,
}) => (
    <Tooltip
        title={title}
        arrow={arrow}
        placement={placement}
        classes={classes}
    >
        <div>
            {children}
        </div>
    </Tooltip>
);

interface Props {
    title: string | React.ReactElement<any, any>,
    arrow?: boolean,
    classes: {[key:string] : string}
    placement?: 'top' | 'bottom-end' | 'bottom-start' | 'bottom' | 'left-end' | 'left-start' | 'left' | 'right-end' | 'right-start' | 'right' | 'top-end' | 'top-start'
}

export default withStyles(styles)(MyTooltip);
