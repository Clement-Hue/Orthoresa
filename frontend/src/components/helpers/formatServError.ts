/**
 * Format les erreurs serveur en un objet errors au format: { field: message }
 * @param error: erreur venant du serveur de format: { errros : [ { message, field}] }
 */
export default function formatServError(error: any) {
    const errors: { [key:string]: string } = {};
    const listErrors = error.response?.data?.errors || [];
    listErrors.forEach((err: { [key:string ] :string }) => {
        if (err?.field) errors[err.field] = err.message;
        else errors.common = err.message;
    });
    return errors;
}
