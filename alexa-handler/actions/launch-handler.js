const GC = require('../constants.json')
const aplResponse = require('../apl-response')


const LaunchHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let text = `Hi, Welcome to Tech Alpharetta. Tech Alpharetta is a 501(c)(6) nonprofit organization located in Alpharetta, GA.
    Its mission is to help grow technology and innovation in the City of Alpharetta. 
    Tech Alpharetta is excited to announce its First Annual Tech
    Alpharetta Golf Classic, coming September 20, 2021. For details, registration, and sponsorship options, go to: https://www.techalpharetta.com/events/ .Would you like to hear the menu option?`

    let speechText = `Hi, Welcome to Tech Alpharetta. Tech Alpharetta is a <say-as interpret-as="digits">501</say-as>(c)(6) nonprofit organization located in Alpharetta, GA.
    Its mission is to help grow technology and innovation in the City of Alpharetta. 
    Tech Alpharetta is excited to announce its First Annual Tech
    Alpharetta Golf Classic, coming September 20, 2021. For details, registration, and sponsorship options, go to: <sub alias="tech alpharetta.com slash events">https://www.techalpharetta.com/events</sub> .Would you like to hear the menu option?`

    let repromptText = "Would you like to hear the menu option?";

    if (handlerInput.hasAplSupport) {
        let data = {
            backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/Tech-Alpharetta-Blue-BG.jpg",
            title: "TECH ALPHARETTA",
            image: "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            primaryText: text,
            ssmlText: speechText,
            hintText: `"open main menu" to see the menu`
        }
        aplResponse.buildBodyRes(responseBuilder, data)
        speechText = ''
    }

    contexts.unshift(GC.CONTEXTS.SHOW_MENU);

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    LaunchHandler
}