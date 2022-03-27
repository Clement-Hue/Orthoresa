import React, { useState } from 'react';
import { Grid, TextField } from '@mui/material';
import {
    Tooltip, Button,
} from '#share';

const FooterDialog: React.FC<Props> = ({
    handleMainButton, handleDelete, tooltips = [], loading, buttonText,
    handleExtraButton,
}) => {
    const [nbRenew, setNbRenew] = useState(1);
    if (buttonText.length === 1) {
        return (
            <Tooltip title={tooltips[0]}>
                <Button
                    loading={loading}
                    onClick={handleMainButton}
                >
                    {buttonText[0]}
                </Button>
            </Tooltip>
        );
    }
    if (buttonText.length === 2) {
        return (
            <Grid container justifyContent="space-between">
                <Tooltip title={tooltips[0]}>
                    <Button
                        color="error"
                        onClick={handleDelete}
                    >
                        {buttonText[0]}
                    </Button>
                </Tooltip>

                <Tooltip title={tooltips[1]}>
                    <Button
                        loading={loading}
                        onClick={handleMainButton}
                    >
                        {buttonText[1]}
                    </Button>
                </Tooltip>

            </Grid>
        );
    }
    if (buttonText.length === 3) {
        return (
            <Grid container justifyContent="space-between">
                <Tooltip title={tooltips[0]}>
                    <Button
                        color="error"
                        onClick={handleDelete}
                    >
                        {buttonText[0]}
                    </Button>
                </Tooltip>

                {handleExtraButton
                   && (
                       <>
                           <Tooltip title={tooltips[1]}>
                               <Button
                                   color="secondary"
                                   onClick={() => handleExtraButton(nbRenew)}
                               >
                                   {buttonText[1]}
                               </Button>
                           </Tooltip>
                           <TextField
                               type="number"
                               InputProps={{ inputProps: { min: 1, max: 12 } }}
                               value={nbRenew}
                               style={{ width: 50 }}
                               onChange={(e) => setNbRenew(Number(e.target.value))}
                           />
                       </>
                   )}

                <Tooltip title={tooltips[2]}>
                    <Button
                        loading={loading}
                        onClick={handleMainButton}
                    >
                        {buttonText[2]}
                    </Button>
                </Tooltip>
            </Grid>
        );
    }
    throw Error('invalide type');
};

interface Props {
    handleExtraButton?: (nbRenew: number) => void,
    handleDelete?: () => void,
    handleMainButton?: ((e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void) | undefined
    loading?: boolean,
    tooltips?: Array<string>,
    buttonText: Array<string | React.ReactNode>,
}

export default FooterDialog;
