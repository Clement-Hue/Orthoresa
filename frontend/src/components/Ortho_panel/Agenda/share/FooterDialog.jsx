import React from 'react';
import PropTypes from 'prop-types';
import {
    Grid,
} from '@material-ui/core';
import { ButtonNormal, ButtonDelete } from '#components/share/Buttons';


function FooterDialog(props) {
    const {
        handleSubmit, handleDelete, tooltipButton1, loading, buttonText,
    } = props;
    if (buttonText.length === 1) {
        return (
            <ButtonNormal
                loading={loading}
                tooltip={tooltipButton1}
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
                    tooltip={tooltipButton1}
                    onClick={handleDelete}
                >
                    {buttonText[0]}
                </ButtonDelete>

                <ButtonNormal
                    loading={loading}
                    onClick={handleSubmit}
                >
                    {buttonText[1]}
                </ButtonNormal>

            </Grid>
        );
    }
    throw Error('invalide type');
}

FooterDialog.propTypes = {
    buttonText: PropTypes.arrayOf(PropTypes.string).isRequired,
    loading: PropTypes.bool,
    handleSubmit: PropTypes.func.isRequired,
    handleDelete: PropTypes.func,
    tooltipButton1: PropTypes.string,
};

FooterDialog.defaultProps = {
    handleDelete: null,
    tooltipButton1: '',
    loading: false,
};

export default FooterDialog;
