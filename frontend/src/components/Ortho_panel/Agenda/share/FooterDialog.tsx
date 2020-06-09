import React from 'react';
import { Grid } from '@material-ui/core';
import { ButtonNormal, ButtonDelete, ButtonLight } from '#share';


const FooterDialog: React.FC<Props> = ({
    handleMainButton, handleDelete, tooltips = [], loading, buttonText,
    handleExtraButton,
}) => {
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
            <Grid container justify="space-between">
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
            <Grid container justify="space-between">
                <ButtonDelete
                    tooltip={tooltips[0]}
                    onClick={handleDelete}
                >
                    {buttonText[0]}
                </ButtonDelete>

                <ButtonLight
                    onClick={handleExtraButton}
                    tooltip={tooltips[1]}
                >
                    {buttonText[1]}
                </ButtonLight>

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
    handleExtraButton?: () => void,
    handleDelete?: () => void,
    handleMainButton?: ((e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void) | undefined
    loading?: boolean,
    tooltips?: Array<string>,
    buttonText: Array<string>,
}

export default FooterDialog;
