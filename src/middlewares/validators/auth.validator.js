const { body } = require('express-validator');

//validation d'enregistrement
exports.registerRules = [
 body('email').isEmail().withMessage("L'email saisi n'est pas correct"),
 body('password').isLength({min:7}).withMessage('le mot de passe doit être composé de 7 caractéres au minimum'),
 body('pseudo').isLength({max:155}).withMessage("le pseudo doit être renseigné et "),
 body('date_of_birth').isDate().withMessage("Saisir uniquement une date"),
 body('size_cm').isInt().withMessage("La taille doit être un nombre (en cm)"),
 body('sex').notEmpty().withMessage("Choisir une option")

];

// validation de connexion
exports.loginRules = [
 body('email').isEmail(),
 body('password').notEmpty()

]