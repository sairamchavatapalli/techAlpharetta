const intents = require('./intents');
const GC = require('../constants.json')

const NoHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Sorry, I didn't get that can you repharse that!`;

    if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.ANYTHING_ELSE){
            speechText = "Thank you for coming to Tech alpharetta. Have a great day!";
            return responseBuilder
                    .speak(speechText)
                    .withShouldEndSession(true)
                    .getResponse();
        }
        else {
            speechText = 'Is there anything else I can help you with?';
            contexts.unshift(GC.CONTEXTS.ANYTHING_ELSE);
        }
    }
    sessionAttributes.contexts = contexts

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

module.exports = {
    NoHandler
}