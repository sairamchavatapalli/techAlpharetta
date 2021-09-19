const intents = require('./intents');
const GC = require('../constants.json');

const menuOrdinal = (handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`
    if(number === 0) return intents.EventsHandler(handlerInput)
    //else if(number === 1) return intents.SponsorshipIntentHandler(handlerInput)
    else if(number === 1) return intents.BlogsHandler(handlerInput)
    else if(number === 2) return intents.FaqsListHandler(handlerInput)
    else if(number === 3) return intents.AboutUsHandler(handlerInput);
    else if(number === 4) return intents.ContactInfoHandler(handlerInput);

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();   
}

const aboutUsOrdinal = (handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`
    if(number === 0) return intents.MembersHandler(handlerInput)
    else if(number === 1) return intents.LeadershipHandler(handlerInput)
    else if(number === 2) return intents.MentorsHandler(handlerInput)
    else if(number === 3) return intents.HistoryHandler(handlerInput)

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();  
}

const leaderShipOrdinal = (handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;
    let leaderList = GC.DATA.LEADERSHIP.list
    
    let leader = leaderList[number];
    if(leader) return intents.displayLeaderInfo(handlerInput, leader.id)

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();  
}

const faqOrdinal = (handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;
    let faqList = GC.DATA.FAQ.list
    
    let answerFound = faqList[number];
    if(answerFound) return intents.displayFaqAnswersHandler(handlerInput, answerFound.id)

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();  
}

const sponsorShipOrdinal = (handlerInput, number) => {
    const { responseBuilder } = handlerInput;
    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;
    if(number === 0) return intents.CurrentSponsorsHandler(handlerInput)
    else if(number === 1) return intents.SponsorshipOptionsHandler(handlerInput)
    else if(number === 2) return intents.BecomeSponsorHandler(handlerInput)

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();  
}

const OrdinalHandler = (handlerInput) => {
    const { requestEnvelope, responseBuilder, attributesManager, Alexa } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || [];
    let number = Alexa.getSlotValue(requestEnvelope, 'number') ;

    let speechText = `Sorry, invalid option. Please choose valid option or say "help" for help`;

    if(contexts.length > 0 && number){
        let indexVal =  Number(number) - 1;
        let curContext = contexts[0];
        if( curContext === GC.CONTEXTS.MENU_ITEM) return menuOrdinal(handlerInput, indexVal);
        else if(curContext === GC.CONTEXTS.ABOUT_US) return aboutUsOrdinal(handlerInput, indexVal);
        else if(curContext === GC.CONTEXTS.LEADERSHIP) return leaderShipOrdinal(handlerInput, indexVal);
        else if(curContext === GC.CONTEXTS.SPONSORS_LIST) return sponsorShipOrdinal(handlerInput, indexVal)
        else if(curContext === GC.CONTEXTS.FAQ_LIST) return faqOrdinal(handlerInput, indexVal)
    }

    return responseBuilder
      .speak(speechText)
      .reprompt(speechText)
      .getResponse();   

}

module.exports = { 
    OrdinalHandler
}