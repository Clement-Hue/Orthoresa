import React from 'react';
import PropTypes from 'prop-types';
import {
    Grid,
} from '@material-ui/core';
import { ButtonNormal, ButtonDelete } from '#components/share/Button';


function FooterForm(props) {
    const {
        handleSubmit, type, handleDelete,
    } = props;
    if (type === 'add') {
        return (
            <ButtonNormal variant="contained" onClick={handleSubmit}> Ajouter </ButtonNormal>
        );
    }
    if (type === 'edit') {
        return (
            <Grid container justify="space-between">
                <ButtonDelete
                    variant="contained"
                    color="secondary"
                    onClick={handleDelete}
                >
                Supprimer
                </ButtonDelete>
                <ButtonNormal
                    variant="contained"
                    onClick={handleSubmit}
                >
                Enregistrer
                </ButtonNormal>
            </Grid>
        );
    }
    throw Error('invalide type');
}

FooterForm.propTypes = {
    handleSubmit: PropTypes.func.isRequired,
    type: PropTypes.string.isRequired,
    handleDelete: PropTypes.func,
};

FooterForm.defaultProps = {
    handleDelete: null,
};

export default FooterForm;
