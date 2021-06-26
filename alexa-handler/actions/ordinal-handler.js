const intents = require('./intents');
const GC = require('../constants.json');

const OrdinalHandler = (handlerInput) => {
    const { requestEnvelope, responseBuilder, attributesManager, Alexa } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];
    let number = Alexa.getSlotValue(requestEnvelope, 'number') ;

    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;

    if(contexts.length > 0 && number){
        let indexVal =  Number(number) - 1;
        let curContext = contexts[0];
    }

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();   

}

module.exports = { 
    OrdinalHandler
}