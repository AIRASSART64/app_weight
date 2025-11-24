const { Weight, User } = require('../models');
const { imcCalculate, imcCat } = require('../utils/Imc')

exports.getStats = async (req, res) => {
    console.log('req.user:', req.user);
    try {
        //verification du user qui doit correspondre au propriétaire du compte
        const user_id = req.user.sub || req.user.id;

        if (!user_id || typeof user_id !== 'number' || user_id <= 0) {
            return res.status(400).json({
                success: false,
                message: "id utilisateur invalide.",
            });
        }

        // recuparation de tous les données du profil du user
        const user = await User.findByPk(user_id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Utilisateur non trouvé.",
                data: null
            });
        }
        // dans le profil on récupére la donnée taille aprés l'avoir vérifiée
        if (!user.size_cm || typeof user.size_cm !== 'number' || user.size_cm <= 0) {
            return res.status(400).json({
                success: false,
                message: "La taille de l'utilisateur est invalide ou manquante pour le calcul de l'IMC.",
                data: null
            });
        }

        // Récupération de  toutes les mesures de poids pour le
        const measures = await Weight.findAll({
            where: { user_id },
            order: [['measured_at', 'ASC']],
        });

        if (!measures.length) {
            return res.status(200).json({
                success: true,
                message: "Aucune mesure disponible.",
                data: null,
            });
        }

        //Récupération de tous les mesures de poids avec la date
        const weightEvolution = measures
            .map(m => ({
                weight: parseFloat(m.weight_kg),
                measured_at: m.measured_at
            }))
            .filter(w => !isNaN(w.weight) && w.weight > 0); // ne pas tenir compte des mesures <=0 0 et les not a number 

        if (weightEvolution.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Aucune mesure de poids valide trouvée.",
            });
        }

        const firstMeasure = measures[0];
        const lastMeasure = measures[measures.length - 1];

        // Vérification de la validité des dates
        const firstDate = new Date(firstMeasure.measured_at);
        if (isNaN(firstDate)) {
            return res.status(400).json({
                success: false,
                message: "Date de la première mesure invalide.",
            });
        }

        const today = new Date();
        const diffTime = today - firstDate;
        const daysSinceFirst = Math.floor(diffTime / (1000 * 3600 * 24));


        const weights = weightEvolution.map(w => w.weight)
        const minWeight = Math.min(...weights);
        const maxWeight = Math.max(...weights);
        const currentWeight = parseFloat(lastMeasure.weight_kg);

        const imc = imcCalculate(currentWeight, user.size_cm);
        const category = imcCat(imc);


        return res.status(200).json({
            success: true,
            stats: {
                weight_evolution: weightEvolution,
                first_date: firstMeasure.measured_at,
                days_since_first: daysSinceFirst,
                total_measures: measures.length,
                min_weight: minWeight,
                max_weight: maxWeight,
                current_weight: currentWeight,
                imc_indice: imc,
                imc_category: category,
            }
        });

    } catch (error) {
        console.error("Erreur stats:", error);
        return res.status(500).json({
            success: false,
            message: "Erreur interne du serveur.",
        });
    }
};
