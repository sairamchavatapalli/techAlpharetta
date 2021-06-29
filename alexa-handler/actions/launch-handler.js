const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const LaunchHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = `Hi, Welcome to Tech Alpharetta. Tech Alpharetta is a 501(c)(6) nonprofit organization located in Alpharetta, GA.
    Its mission is to help grow technology and innovation in the City of Alpharetta. Would you like to hear the menu option?`
    let repromptText = `"open main menu" to see the menu`;

    if (handlerInput.hasAplSupport) {
        let data = {
            backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/Tech-Alpharetta-Blue-BG.jpg",
            title: "TECH ALPHARETTA",
            image: "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            primaryText: speechText,
            hintText: repromptText
        }
        aplResponse.buildBodyRes(responseBuilder, data)
    }
    else{
        responseBuilder
            .speak(speechText)
    } 

    contexts.unshift(GC.CONTEXTS.SHOW_MENU);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    LaunchHandler
}