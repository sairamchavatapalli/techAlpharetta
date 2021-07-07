const intents = require('./intents');
const GC = require('../constants.json')

const GoBackHandler = (handlerInput, arguments) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let speechText = `Sorry, The command not available for this screen. Please try some other or say "help" for help!`;

    if(contexts.length > 0){
        let curContext = contexts[0];
        if(curContext === GC.CONTEXTS.ABOUT_US || curContext === GC.CONTEXTS.CONTACT_INFO) return intents.MainMenuHandler(handlerInput);
        else if(curContext === GC.CONTEXTS.LEADERSHIP || curContext === GC.CONTEXTS.MEMBERS || curContext === GC.CONTEXTS.HISTORY) return intents.AboutUsHandler(handlerInput);
        else if(curContext === GC.CONTEXTS.LEADER_INFO) return intents.LeadershipHandler(handlerInput)
    }

    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

module.exports = { 
    GoBackHandler 
}