import React, { useState } from 'react';
import { Grid, TextField } from '@mui/material';
import { ButtonNormal, ButtonDelete, ButtonLight } from '#share';

const FooterDialog: React.FC<Props> = ({
    handleMainButton, handleDelete, tooltips = [], loading, buttonText,
    handleExtraButton,
}) => {
    const [nbRenew, setNbRenew] = useState(1);
    if (buttonText.length === 1) {
        return (
            <ButtonNormal
                loading={loading}
                tooltip={tooltips[0]}
                onClick={handleMainButton}
            >
                {buttonText[0]}
            </ButtonNormal>
        );
    }
    if (buttonText.length === 2) {
        return (
            <Grid container justifyContent="space-between">
                <ButtonDelete
                    tooltip={tooltips[0]}
                    onClick={handleDelete}
                >
                    {buttonText[0]}
                </ButtonDelete>

                <ButtonNormal
                    loading={loading}
                    tooltip={tooltips[1]}
                    onClick={handleMainButton}
                >
                    {buttonText[1]}
                </ButtonNormal>

            </Grid>
        );
    }
    if (buttonText.length === 3) {
        return (
            <Grid container justifyContent="space-between">
                <ButtonDelete
                    tooltip={tooltips[0]}
                    onClick={handleDelete}
                >
                    {buttonText[0]}
                </ButtonDelete>

                {handleExtraButton
                   && (
                       <>
                           <ButtonLight
                               onClick={() => handleExtraButton(nbRenew)}
                               tooltip={tooltips[1]}
                           >
                               {buttonText[1]}
                           </ButtonLight>
                           <TextField
                               type="number"
                               InputProps={{ inputProps: { min: 1, max: 12 } }}
                               value={nbRenew}
                               style={{ width: 50 }}
                               onChange={(e) => setNbRenew(Number(e.target.value))}
                           />
                       </>
                   )}

                <ButtonNormal
                    loading={loading}
                    tooltip={tooltips[2]}
                    onClick={handleMainButton}
                >
                    {buttonText[2]}
                </ButtonNormal>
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
