const GC = require('../constants.json')

const HelpHandler = (handlerInput) => {

    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `The GMSDC Alexa skill gives you the latest update and the events happening with GMSDC.
    Here you can register for events, know about MBE, you can see calendar events and more. Please say "Alexa open main menu"
    to see available menu list`

    if(contexts.length > 0){
        
    }

    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(speechText)
        .getResponse()

}

module.exports = {
    HelpHandler
}
// else if(token == 'monthsToken'){
//     speakOutput = 'Select a Month from the menu to view the events happening on that month. For Example \
//     you can say "January" to view the events on January'
// }
// else if(token == 'eventsToken'){
//     speakOutput = 'These are the events scheduled for the selected Month.To know more about an event \
//                     you can say the event name. For example - say "New MBE Orientation" or to view the events on a particular day \
//                     say "whats on the 7th" or just say "go back" to go to the previous menu'
// }else if(token == 'eventsDescriptionToken'){
//     speakOutput = 'You are at the Event Information page. You can say "go back" to go to the previous menu'
// }else if(token == 'videoToken'){
//     speakOutput = 'You can watch any of the GMSDC videos from the menu, To play a video Just say \
//                     "Play Crystal King"'
// }else if(token == 'questionListToken'){
//     speakOutput='These are the Frequently asked questions for the certification. You can ask any question from the menu to know more \
//                     For example just say "How long does the certification process take" or say "Go back" to go to previous menu';
// }else if(token == 'answerToken'){
//     speakOutput='you are at the Certification Information Screen, You can say read again or go back';
