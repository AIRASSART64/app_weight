const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const SALT_ROUNDS = 10;

// Fonction pour hasher un mot de passe
async function hashPassword(password) {
    return bcrypt.hash(password, SALT_ROUNDS);
}

// s'enregistrer
async function register({ email, password, pseudo, size_cm, sex, date_of_birth }) {
    const hash = await hashPassword(password);
    return User.create({ email, password_hash: hash, pseudo, size_cm, sex, date_of_birth });
}

// validation des données de connexion
async function validateCredentials(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) return null;
    const isValid = await bcrypt.compare(password, user.password_hash);
    return isValid ? user : null;
}

// générer le token
function generateToken(user) {
    return jwt.sign(
        { sub: user.id, role: user.role },
        process.env.JWT_SECRET || 'dev_secret',
        { expiresIn: '2h' }
    );
}

module.exports = {
    generateToken,
    register,
    validateCredentials,
    hashPassword  
};
