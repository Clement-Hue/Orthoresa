Update users_patient set pseudo = CONCAT_WS(' ', 
(select prenom From users_user where users_user.id = users_patient.patient_id),
(select nom From users_user where users_user.id = users_patient.patient_id))