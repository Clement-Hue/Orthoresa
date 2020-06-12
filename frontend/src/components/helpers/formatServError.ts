export default function formatServError(error: any) {
    const errors: any = {};
    const listErrors = error.response?.data?.errors || [];
    listErrors.forEach((err: any) => {
        errors[err.field] = err.message;
    });
    return errors;
}
