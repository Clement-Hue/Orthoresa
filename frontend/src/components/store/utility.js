/**
 * Met à jour un objet 
 * @param {*} oldObject: objet à mettre à jour
 * @param {*} updatedProperties: prorpiéte de l'objet à changer
 */
export const updateObject = (oldObject, updatedProperties) => {
    return {
        ...oldObject,
        ...updatedProperties
    };
};