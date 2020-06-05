import React from 'react';
import PropTypes from 'prop-types';
import {
    Grid,
} from '@material-ui/core';
import { ButtonNormal, ButtonDelete, ButtonLight } from '#components/share/Buttons';


function FooterDialog(props) {
    const {
        handleSubmit, handleDelete, tooltips, loading, buttonText,
        handleExtraButton,
    } = props;
    if (buttonText.length === 1) {
        return (
            <ButtonNormal
                loading={loading}
                tooltip={tooltips[0]}
                onClick={handleSubmit}
            >
                {buttonText[0]}
            </ButtonNormal>
        );
    }
    if (buttonText.length === 2) {
        return (
            <Grid container justify="space-between">
                <ButtonDelete
                    loading={loading}
                    tooltip={tooltips[0]}
                    onClick={handleDelete}
                >
                    {buttonText[0]}
                </ButtonDelete>

                <ButtonNormal
                    loading={loading}
                    tooltip={tooltips[1]}
                    onClick={handleSubmit}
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
                    loading={loading}
                    tooltip={tooltips[0]}
                    onClick={handleDelete}
                >
                    {buttonText[0]}
                </ButtonDelete>

                <ButtonLight
                    loading={loading}
                    onClick={handleExtraButton}
                    tooltip={tooltips[1]}
                >
                    {buttonText[1]}
                </ButtonLight>

                <ButtonNormal
                    loading={loading}
                    tooltip={tooltips[2]}
                    onClick={handleSubmit}
                >
                    {buttonText[2]}
                </ButtonNormal>
            </Grid>
        );
    }
    throw Error('invalide type');
}

FooterDialog.propTypes = {
    buttonText: PropTypes.arrayOf(PropTypes.string).isRequired,
    loading: PropTypes.bool,
    handleSubmit: PropTypes.func,
    handleDelete: PropTypes.func,
    tooltips: PropTypes.arrayOf(PropTypes.string),
    handleExtraButton: PropTypes.func,
};

FooterDialog.defaultProps = {
    handleSubmit: null,
    handleExtraButton: null,
    handleDelete: null,
    tooltips: [],
    loading: false,
};

export default FooterDialog;
