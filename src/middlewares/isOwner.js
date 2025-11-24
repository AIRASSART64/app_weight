const { parseId } = require('../services/id.validation');

module.exports = (Model) => async (req, res, next) => {
  const id = parseId(req.params);
  if (!id) return res.status(400).json({ message: 'ID invalide.' });

  try {
    const resource = await Model.findByPk(id);
    if (!resource) return res.status(404).json({ message: 'Ressource non trouvée.' });

    console.log("Utilisateur connecté (req.user.sub) :", req.user.sub);
    console.log("Ressource trouvée :", resource.toJSON ? resource.toJSON() : resource);

    if (req.user.role === 'admin') {
      return next();
    }

    // Cas particulier si la ressource est un User
    if (Model.name === 'User') {
      if (resource.id === req.user.sub) {
        return next();
      }
    } else {
      // Pour les autres modèles, on suppose qu'il y a un user_id
      if (resource.user_id === req.user.sub) {
        return next();
      }
    }

    return res.status(403).json({ message: 'Accès interdit.' });
  } catch (error) {
    console.error('Erreur middleware isOwner:', error);
    res.status(500).json({ message: 'Erreur interne.' });
  }
};



