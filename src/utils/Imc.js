
function imcCalculate(weightKg, heightCm) {
if(!weightKg || !heightCm || heightCm <= 0 ) {
 throw new Error('Poids et taille valides requis pour calcul IMC');
}

const heightConvertMeters = heightCm /100;
const imc = weightKg/ (heightConvertMeters * heightConvertMeters);

return +imc.toFixed(1); // arrondissement de l'imc à une décimale
}


function imcCat(imc) {
    if (imc < 18.5) return 'sous-poids';
    if (imc < 25) return 'normal';
    if (imc < 30) return 'surpoids';
    return 'obésité';
}

module.exports = {
    imcCalculate,
    imcCat,
};
