const intents = require('./intents');
const GC = require('../constants.json')

const GoBackHandler = (handlerInput, arguments) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []
    let repromptText = ' What do you want to do';
    let speechText = `Sorry, The command not available for this screen. Please try some other or say "help" for help!.`;

    if(contexts.length > 0){
        let curContext = contexts[0];
        if(curContext === GC.CONTEXTS.ABOUT_US || curContext === GC.CONTEXTS.CONTACT_INFO || curContext === GC.CONTEXTS.SPONSORS_LIST || curContext === GC.CONTEXTS.BLOGS || curContext === GC.CONTEXTS.FAQ_LIST || curContext === GC.CONTEXTS.EVENT_LIST) return intents.MainMenuHandler(handlerInput);
        else if(curContext === GC.CONTEXTS.LEADERSHIP || curContext === GC.CONTEXTS.MEMBERS || curContext === GC.CONTEXTS.MENTORS || curContext === GC.CONTEXTS.HISTORY) return intents.AboutUsHandler(handlerInput);
        else if(curContext === GC.CONTEXTS.LEADER_INFO) return intents.LeadershipHandler(handlerInput)
        else if(curContext === GC.CONTEXTS.FAQ_QUESTION) return intents.FaqsListHandler(handlerInput)
       // else if(curContext === GC.CONTEXTS.CURRENT_SPONSORS || curContext === GC.CONTEXTS.SPONSORSHIP_OPTIONS || curContext === GC.CONTEXTS.BECOME_SPONSOR) return intents.SponsorshipIntentHandler(handlerInput)
    }
    
    speechText += repromptText

    return responseBuilder
            .speak(speechText)
            .reprompt(handlerInput.t('REPROMPT_MSG'))
            .getResponse()
}

module.exports = { 
    GoBackHandler 
}