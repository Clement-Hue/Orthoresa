import * as Yup from 'yup';

const messages = {
    REQUIRED: 'Ce champ est obligatoire',
    PASSWORD_MISMATCH: 'Le mot de passe de confirmation ne correspond pas au mot de passe',
    EMAIL: 'Veuillez saisir une adresse email valide',
};

Yup.addMethod(Yup.string, 'match', function match(field: string, message: string) {
    return this.test('match other field', message, function test(value) {
        return this.parent[field] === value;
    });
});

Yup.setLocale({
    mixed: {
        required: messages.REQUIRED,
    },
    string: {
        email: messages.EMAIL,
    },
});

export { Yup, messages };
