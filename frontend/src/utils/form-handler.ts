import { Formik, FormikConfig, FormikErrors } from 'formik';
import formatServError from './formatServError';

const FormHandler = <V>({ onSubmit, ...props }: FormikConfig<V>) => Formik({
    validateOnChange: true,
    async onSubmit(values, helper) {
        try {
            await onSubmit(values, helper);
        } catch (err) {
            helper.setErrors(formatServError(err) as FormikErrors<any>);
        }
    },
    ...props,
});

export default FormHandler;
