const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Récupération du header Authorization
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Pas de token trouvé',
            data: null
        });
    }

    // Extraction du token après "Bearer "
    const token = header.split(' ')[1];

    try {
        // Vérification du token
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        // Stockage des infos du token (user.id, role…) dans req.user
        req.user = payload;

        // Passage à la route protégée
        return next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token invalide',
            data: null
        });
    }
};
