const { User } = require('../models');
const { validateCreateProfile, validateUpdateProfile } = require('../utils/profileValidation');
const { parseId } = require('../services/id.validation');
const { register, hashPassword } = require('../services/auth.services');

function formatDateOnly(date) {
  if (!date) return null;
  // date peut être Date ou string selon dialecte, on essaye toISOString
  if (date instanceof Date) {
    return date.toISOString().split('T')[0];
  }
  // sinon si c'est déjà une string au format ISO, on récupère la partie date
  if (typeof date === 'string' && date.includes('T')) {
    return date.split('T')[0];
  }
  return date;
}

exports.listUsers = async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Accès interdit" });
    }

    try {
        const users = await User.findAll();

        // Formatage date_of_birth dans chaque user
        const usersFormatted = users.map(user => {
          const u = user.toJSON();
          u.date_of_birth = formatDateOnly(u.date_of_birth);
          return u;
        });

        return res.status(200).json({
            success: true,
            message: "Liste des utilisateurs",
            data: usersFormatted,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur interne" });
    }
};

exports.createUser = async (req, res) => {
  try {
     if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Accès interdit" });
    }
    const errors = validateCreateProfile(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Erreur de validation des données",
        data: errors,
      });
    }

    const newUser = await register(req.body);

    // Formatage date_of_birth avant renvoi
    const newUserJson = newUser.toJSON();
    newUserJson.date_of_birth = formatDateOnly(newUserJson.date_of_birth);

    return res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
      data: newUserJson,
    });
  } catch (error) {
    console.error("Erreur lors de la création de l'utilisateur", error);
    return res.status(500).json({
      success: false,
      message: "Erreur interne lors de la création de l'utilisateur",
      data: null,
    });
  }
};

exports.getUserById = async (req, res) => {
    const id = parseId(req.params);
    if (!id) return res.status(400).json({ message: "ID invalide" });

    if (req.user.role !== "admin" && req.user.sub !== id) {
        return res.status(403).json({ message: "Accès interdit" });
    }

    try {
        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

        const userJson = user.toJSON();
        userJson.date_of_birth = formatDateOnly(userJson.date_of_birth);

        return res.json(userJson);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur interne" });
    }
};

exports.updateUser = async (req, res) => {
  try {
    const id = parseId(req.params);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "id utilisateur invalide",
        data: null,
      });
    }
     if (req.user.role !== 'admin' && req.user.sub !== id) {
        return res.status(403).json({ message: "Accès interdit" });
    }

    const errors = validateUpdateProfile(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Erreur de validation des données",
        data: errors,
      });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
        data: null,
      });
    }

    if (typeof req.body.email === "string") { user.email = req.body.email.trim(); }
    if (typeof req.body.pseudo === "string") { user.pseudo = req.body.pseudo.trim(); }
    if (typeof req.body.password === "string") {
      user.password_hash = await hashPassword(req.body.password.trim());
    }
    if (typeof req.body.size_cm === "number" && Number.isInteger(req.body.size_cm)) {
      user.size_cm = req.body.size_cm;
    }
      
    if (typeof req.body.sex === "string") {user.sex = req.body.sex.trim().toUpperCase();}
    if (typeof req.body.date_of_birth === "string") { user.date_of_birth = req.body.date_of_birth.trim();}

    await user.save();

    // Formatage date_of_birth avant renvoi
    const userJson = user.toJSON();
    userJson.date_of_birth = formatDateOnly(userJson.date_of_birth);

    return res.status(200).json({
      success: true,
      message: "Utilisateur modifié avec succès",
      data: userJson,
    });
  } catch (error) {
    console.error("Erreur lors de la modification de l'utilisateur", error);
    return res.status(500).json({
      success: false,
      message: "Erreur interne lors de la modification de l'utilisateur",
      data: null,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
     if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Accès interdit" });
    }
    const id = parseId(req.params);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID utilisateur invalide",
        data: null,
      });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur non trouvé",
        data: null,
      });
    }

    await user.destroy();

    return res.status(200).json({
      success: true,
      message: "Utilisateur supprimé avec succès",
      data: null,
    });
  } catch (error) {
    console.error("Erreur lors de la suppression de l'utilisateur", error);
    return res.status(500).json({
      success: false,
      message: "Erreur interne lors de la suppression de l'utilisateur",
      data: null,
    });
  }
};


