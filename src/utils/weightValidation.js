

function validateCreateWeight(payload) {
    const errors = [];

    if (!payload || typeof payload !== "object") {
        errors.push("Le corps de la requête doit être un objet JSON !");
        return errors;
    }

    const { weight_kg } = payload;

    // Vérification du poids
    if (typeof weight_kg !== "number" || weight_kg <= 0) {
        errors.push("Le poids (weight_kg) doit être un nombre positif.");
    }

    // Ne plus valider user_id ici, car on le prend du token côté serveur

    return errors;
}

function validateUpdateWeight(payload) {
    const errors = [];

    if (!payload || typeof payload !== "object") {
        errors.push("Le corps de la requête doit être un objet JSON !");
        return errors;
    }

    if (
        typeof payload.weight_kg === "undefined" &&
        typeof payload.measured_at === "undefined"
    ) {
        errors.push("Au moins un champ doit être fourni pour mettre à jour.");
        return errors;
    }

    if (typeof payload.weight_kg !== "undefined") {
        if (typeof payload.weight_kg !== "number" || payload.weight_kg <= 0) {
            errors.push("Le poids (weight_kg) doit être un nombre positif.");
        }
    }

    return errors;
}

module.exports = { validateCreateWeight, validateUpdateWeight };


