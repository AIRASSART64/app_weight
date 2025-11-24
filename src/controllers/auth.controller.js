const authService = require('../services/auth.services');
const { validationResult } = require('express-validator');

exports.register = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // stop si jamis payload invalide
        return res.status(400).json({
            succes: false,
            errors: errors.array()
        })

    }
    try {
        //get infos et les enregistrer en bdd

        const user = await authService.register(req.body);
        console.log(user);

        return res.status(200).json({
            succes: true,
            message: "compte user créé avec succés",
            data: {
                id: user.id,
                email: user.email
            }
        })

    } catch (error) {
        console.error(error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({
                succes: false,
                message: 'clé unique mail déjà utilisée',
                data: null
            });
        }
        return res.status(500).json({
            succes: false,
            message: 'erreur interne',
            data: null
        });
    }


}

exports.login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {

        return res.status(400).json({
            succes: false,
            errors: errors.array()
        })
    }

    const user = await authService.validateCredentials(req.body.email, req.body.password)
    if (!user) {
        return res.status(401).json({
            succes: false,
            message: 'identification erronnée',
            data: null
        })
    }

    const token = authService.generateToken(user);
    return res.status(200).json({
        succes: true,
        message: 'connexion reussie',
        data: { token }
    })


}