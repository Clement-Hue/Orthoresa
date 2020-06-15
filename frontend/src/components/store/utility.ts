/**
 * Met à jour un objet
 * @param oldObject: objet à mettre à jour
 * @param updatedProperties: prorpiéte de l'objet à changer
 */
const updateObject = (oldObject: object, updatedProperties: object) => ({
    ...oldObject,
    ...updatedProperties,
});

export default updateObject;
