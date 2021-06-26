const intents = require('./intents');
const GC = require('../constants.json')

const YesHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Sorry, I didn't get that can you repharse that!`;

    if(contexts.length > 0){
        let curContext = contexts[0];
    }

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    YesHandler
}