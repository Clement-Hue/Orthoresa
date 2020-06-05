export default function formatServError(error) {
    const errors = {};
    const listErrors = error.response?.data?.errors || [];
    listErrors.forEach((err) => {
        errors[err.field] = err.message;
    });
    return errors;
}
