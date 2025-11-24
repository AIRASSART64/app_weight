const { Weight, User } = require('../models');
const { parseId } = require('../services/id.validation');
const { validateCreateWeight, validateUpdateWeight } = require('../utils/weightValidation');

exports.listWeights = async (req, res) => {
  try {
    let weights;

    if (req.user.role === "admin") {
      // Admin voit toutes les mesures avec info user
      weights = await Weight.findAll({
        include: [{ model: User, as: "user", attributes: ["id", "email", "pseudo"] }]
      });
    } else {
      // User normal ne voit que ses propres mesures
      weights = await Weight.findAll({
        where: { user_id: req.user.sub },
        include: [{ model: User, as: "user", attributes: ["id", "email", "pseudo"] }]
      });
    }

    return res.json(weights);
  } catch (error) {
    console.error("Erreur liste poids:", error);
    return res.status(500).json({ message: "Erreur interne." });
  }
};

exports.getWeightById = async (req, res) => {
  const id = parseId(req.params);
  if (!id) return res.status(400).json({ message: "id invalide." });

  try {
    const weight = await Weight.findByPk(id);

    if (!weight) return res.status(404).json({ message: "Mesure de poids non trouvée." });

    // Vérifier que le poids appartient à l'user ou que l'user est admin
    if (req.user.role !== "admin" && weight.user_id !== req.user.sub) {
      return res.status(403).json({ message: "Accès interdit." });
    }

    return res.json(weight);
  } catch (error) {
    console.error("Erreur get weight:", error);
    return res.status(500).json({ message: "Erreur interne." });
  }
};

exports.createWeight = async (req, res) => {
  const errors = validateCreateWeight(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { weight_kg } = req.body;
  const user_id = req.user.sub;

  try {

    const user = await User.findByPk(user_id);
    if (!user) {
      return res.status(404).json({ message: `Utilisateur ${user_id} n'existe pas` });
    }

    const newWeight = await Weight.create({
      user_id,
      weight_kg,
    });

    return res.status(201).json({
      success: true,
      message: "Mesure créée avec succès",
      data: newWeight,
    });
  } catch (error) {
    console.error("Erreur création poids:", error);
    return res.status(500).json({ message: "Erreur interne." });
  }
};

exports.updateWeight = async (req, res) => {
  const id = parseId(req.params);
  if (!id) return res.status(400).json({ message: "id invalide." });

  const errors = validateUpdateWeight(req.body);
  if (errors.length > 0) return res.status(400).json({ errors });

  try {
    const weight = await Weight.findByPk(id);
    if (!weight) return res.status(404).json({ message: "Mesure non trouvée." });

    // Vérifier que l'user peut modifier cette mesure
    if (req.user.role !== "admin" && weight.user_id !== req.user.sub) {
      return res.status(403).json({ message: "Accès interdit." });
    }

    if (typeof req.body.weight_kg === "number") {
      weight.weight_kg = req.body.weight_kg;
    }
    if (typeof req.body.measured_at === "string") {
      weight.measured_at = req.body.measured_at;
    }

    await weight.save();

    return res.status(200).json({
      success: true,
      message: `Mesure ${id} modifiée avec succès`,
      data: weight
    });
  } catch (error) {
    console.error("Erreur update poids:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur interne.",
      data: null
    });
  }
};

exports.deleteWeight = async (req, res) => {
  const id = parseId(req.params);
  if (!id) return res.status(400).json({ message: "id invalide." });

  try {
    const weight = await Weight.findByPk(id);
    if (!weight) return res.status(404).json({ message: "Mesure non trouvée." });

    // Vérifier que l'user peut supprimer cette mesure
    if (req.user.role !== "admin" && weight.user_id !== req.user.sub) {
      return res.status(403).json({ message: "Accès interdit." });
    }

    await weight.destroy();

    return res.json({ message: "Mesure supprimée." });
  } catch (error) {
    console.error("Erreur suppression poids:", error);
    return res.status(500).json({ message: "Erreur interne." });
  }
};


