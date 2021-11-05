import * as Yup from 'yup';

const messages = {
    REQUIRED: 'Ce champ est obligatoire',
    PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
};

Yup.setLocale({
    mixed: {
        required: messages.REQUIRED,
    },
});

export { Yup, messages };
