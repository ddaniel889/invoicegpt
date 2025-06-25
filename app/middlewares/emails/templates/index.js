const dataSupportForm = require("./support-form");
const dataPromoEmail = require("./promo-email");
const dataConfirmEmail = require("./confirm-email");
const dataRecoverPassword = require("./recover-password");
const dataConfirmAccess = require("./confirm-access");
const dataEndedPremium = require("./ended-premium");
// const dataInviteFriends = require("./invite-friends");
const dataPremiumConfirm = require("./premium-confirm");
const dataStartPremium = require("./start-premium");
// const dataShareForm = require("./share-form");
const dataApiStatusError = require("./api-status-error"); 




const getData = (input, lan = 'es') => {
  const words = input
    .split("-")
    .map((word, index) =>
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    );

  // Concatena las palabras para formar camelCase
  const camelCaseString = words.join("");

  // Agrega "data" al principio
  const camelCaseResult =
    "data" + camelCaseString.charAt(0).toUpperCase() + camelCaseString.slice(1);

  // Verificar si la variable existe
  if (typeof eval(camelCaseResult) !== "undefined") {
    // La variable existe, puedes usarla
    const data = eval(camelCaseResult)
    return data[lan];
  } else {
    // La variable no existe
    // return dataConfirmEmail; // Devolver dataConfirmEmail en caso de error
    return null
  }
};

module.exports = { getData };
