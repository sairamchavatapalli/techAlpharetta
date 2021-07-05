const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const HistoryHandler = (handlerInput) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []
    let repromptText = ' What else i can do for you?';
    let speechText = ''
    let historyData = GC.DATA.HISTORY
    if (handlerInput.hasAplSupport) {
        let data = {
            title: historyData.title,
            headerBackButton: true,
            listItems: historyData.list,
            text: historyData.text,
            ssmlText: historyData.ssmlText,
            hintText: "go back to return back"
        }
        aplResponse.buildTextHorScrollRes(responseBuilder, data)
    }
    else speechText = historyData.ssmlText + repromptText

    contexts.unshift(GC.CONTEXTS.HISTORY)

    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText
    
    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();
}

module.exports = {
    HistoryHandler
}