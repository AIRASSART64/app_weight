const MAX_LENGTH = 155;

// simple regex pour valider un email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCreateProfile(payload) {
    const errors = [];

    // vérification qu'on a bien reçu un objet JSON
    if (!payload || typeof payload !== "object") {
        errors.push("Le corps de la requête doit être un objet JSON !");
        return errors;
    }

    //  données attendues
    const { email, password, pseudo, size_cm, date_of_birth, sex } = payload;

    // validation email : obligatoire, format email, chaîne non vide
    if (typeof email !== "string" || email.trim().length === 0) {
        errors.push("L'email est obligatoire et ne doit pas être vide.");
    } else if (!emailRegex.test(email.trim())) {
        errors.push("L'email n'est pas dans un format valide.");
    }

    // validation password : obligatoire, au moins 7 caractères
    if (typeof password !== "string" || password.trim().length < 7) {
        errors.push("Le mot de passe est obligatoire et doit contenir au moins 7 caractères.");
    }

    // validation pseudo : obligatoire, chaîne non vide, max length
    if (typeof pseudo !== "string" || pseudo.trim().length === 0) {
        errors.push("Le pseudo est obligatoire et ne doit pas être vide.");
    } else if (pseudo.trim().length > MAX_LENGTH) {
        errors.push(`Le pseudo doit contenir au maximum ${MAX_LENGTH} caractères.`);
    }

    // validation size_cm : obligatoire, entier positif (en cm)
    if (typeof size_cm !== "number" || !Number.isInteger(size_cm) || size_cm <= 0) {
        errors.push("La taille doit être un nombre entier positif (en cm).");
    }

    // validation date_of_birth : obligatoire, format ISO date (YYYY-MM-DD)
    if (typeof date_of_birth !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date_of_birth)) {
        errors.push("La date de naissance doit être une chaîne au format YYYY-MM-DD.");
    } else {
        // vérifier que c'est une date valide
        const date = new Date(date_of_birth);
        if (isNaN(date.getTime())) {
            errors.push("La date de naissance n'est pas une date valide.");
        }
    }

    // validation sex : obligatoire, doit être "M", "F" ou "O" (par exemple)
    if (typeof sex !== "string" || !["M", "F"].includes(sex.trim().toUpperCase())) {
        errors.push('Le sexe doit être renseigné et être "M", "F".');
    }

    return errors;
}

function validateUpdateProfile(payload) {
    const errors = [];

    // vérification qu'on a bien reçu un objet JSON
    if (!payload || typeof payload !== "object") {
        errors.push("Le corps de la requête doit être un objet JSON !");
        return errors;
    }

    // au moins un champ doit être fourni pour la mise à jour
    if (
        typeof payload.password === "undefined" &&
        typeof payload.pseudo === "undefined" &&
        typeof payload.date_of_birth === "undefined" &&
        typeof payload.size_cm === "undefined" &&
        typeof payload.sex === "undefined"
    ) {
        errors.push("Au moins un champ doit être fourni pour une modification.");
        return errors;
    }

    // donc on va vérifier uniquement les champs présents

    if (payload.email !== undefined) {
        if (typeof payload.email !== "string" || payload.email.trim().length === 0) {
            errors.push("L'email ne doit pas être vide.");
        } else if (!emailRegex.test(payload.email.trim())) {
            errors.push("L'email n'est pas dans un format valide.");
        }
    }

    if (payload.password !== undefined) {
        if (typeof payload.password !== "string" || payload.password.trim().length < 7) {
            errors.push("Le mot de passe doit contenir au moins 7 caractères.");
        }
    }

    if (payload.pseudo !== undefined) {
        if (typeof payload.pseudo !== "string" || payload.pseudo.trim().length === 0) {
            errors.push("Le pseudo ne doit pas être vide.");
        } else if (payload.pseudo.trim().length > MAX_LENGTH) {
            errors.push(`Le pseudo doit contenir au maximum ${MAX_LENGTH} caractères.`);
        }
    }

    if (payload.size_cm !== undefined) {
        if (typeof payload.size_cm !== "number" || !Number.isInteger(payload.size_cm) || payload.size_cm <= 0) {
            errors.push("La taille doit être un nombre entier positif (en cm).");
        }
    }

    if (payload.date_of_birth !== undefined) {
        if (typeof payload.date_of_birth !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(payload.date_of_birth)) {
            errors.push("La date de naissance doit être une chaîne au format YYYY-MM-DD.");
        } else {
            const date = new Date(payload.date_of_birth);
            if (isNaN(date.getTime())) {
                errors.push("La date de naissance n'est pas une date valide.");
            }
        }
    }

    if (payload.sex !== undefined) {
        if (typeof payload.sex !== "string" || !["M", "F"].includes(payload.sex.trim().toUpperCase())) {
            errors.push('Le sexe doit être "M", "F".');
        }
    }

    return errors;
}

module.exports = {
    validateCreateProfile,
    validateUpdateProfile
};
