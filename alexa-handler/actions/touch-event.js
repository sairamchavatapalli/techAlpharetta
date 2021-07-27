const GC = require('../constants.json')
const intents = require('./intents');
const { GoBackHandler } = require('./go-back');

const TouchHandler = (handlerInput) => {

    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    const { request } = handlerInput.requestEnvelope;
    let arguments = request.arguments;
    let argument = arguments[0];
    let speechText = `Sorry, Unable to process you input`

    // Test Simulator is sending JSON while device will send String
    try { argument = JSON.parse(argument); } catch (e) {}

    console.log('Touch event arguments: ' + JSON.stringify(argument));

    if(argument === "goBack") return GoBackHandler(handlerInput, arguments)
    else if(contexts.length > 0){
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.MENU_ITEM){
            if(argument === "aboutUs") return intents.AboutUsHandler(handlerInput)
            else if(argument === "events") return intents.EventsInfo(handlerInput)
            else if(argument === "sponsorship") return intents.SponsorshipIntentHandler(handlerInput)
            else if(argument === "contactInfo") return intents.ContactInfoHandler(handlerInput)
            else if(argument === "blogs") return intents.BlogsHandler(handlerInput)
            else if(argument === "startUpIncubator") return intents.FaqsListHandler(handlerInput)
        }
        else if( curContext === GC.CONTEXTS.ABOUT_US){
            if(argument === "leadership") return intents.LeadershipHandler(handlerInput);
            else if(argument === "members") return intents.MembersHandler(handlerInput)
            else if(argument === "mentors") return intents.MentorsHandler(handlerInput)
            else if(argument === "history") return intents.HistoryHandler(handlerInput)
        }
        else if(curContext === GC.CONTEXTS.LEADERSHIP){
            return intents.displayLeaderInfo(handlerInput, argument)
        }
        else if( curContext === GC.CONTEXTS.SPONSORS_LIST){
            if(argument === "currentSponsors") return intents.CurrentSponsorsHandler(handlerInput);
            else if(argument === "sponsorshipOptions") return intents.SponsorshipOptionsHandler(handlerInput)
            else if(argument === "becomeSponsorship") return intents.BecomeSponsorHandler(handlerInput)
        }
        else if( curContext === GC.CONTEXTS.FAQ_LIST){
            return intents.displayFaqAnswersHandler(handlerInput, argument)
        }
    }

    return responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
}

module.exports = {
    TouchHandler
}