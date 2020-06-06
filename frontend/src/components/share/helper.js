/**
 * Renvoie l'erreur formater, errors contient les messages d'erreur, et errorIndicator
 * les champs où les erreurs se sont produite
 * @param {obj} error
 * @return {obj} error et errorIndicator en object
 */
export function handleError(error) {
    const errorIndicator = {};
    const errors = [];
    const listErrors = error.response?.data?.errors || [];
    listErrors.forEach((err) => {
        if (!errors.length) errors.push(err.message);
        errorIndicator[err.field] = true;
    });
    return { errors, errorIndicator };
}

/**
 *  gére les promesses proprement, renvoie un objet avec les dates ou les erreurs
 * @param {obj} promise
 */
export async function resolve(promise) {
    try {
        return Promise.resolve(await promise.then((res) => res.data));
    } catch (error) {
        return Promise.reject(handleError(error));
    }
}
