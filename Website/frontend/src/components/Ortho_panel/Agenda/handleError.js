/**
 * Message d'erreur qui apparait lorsque les date d'une abs/rdv se chevauchent ou qu'une
 * abs/rdv existe déjà à cette date
 * @param {*} error: erreur émis lors de l'émission du post au serveur (error.response.data)
 */
export  const errorMessage = (error) => {
    let errorMessage = []
    if (error.dates !== undefined){
        errorMessage.push('Un autre événement est déjà présent à cette date')
    }
    else if (error.raison !== undefined){
        errorMessage.push('La raison ne peut faire plus de 40 caractères')
    }
    else {
        errorMessage.push("Une erreur s'est produite")
    }
    return errorMessage
}