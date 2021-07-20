const GC = require('../constants.json');
const aplResponse = require('../apl-response');

const MentorsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = ``
    let repromptText = " What else i can do now?";
    if(handlerInput.hasAplSupport) {
        speechText = `Here is our mentors.`;
        let listItems = [];
        let mentorsData = GC.DATA.MENTORS;
        mentorsData.list.forEach( (item, i) => {
            listItems.push({
                "name": item.name,
                "image": item.imageUrl,
                "description": item.description,
                "profession": item.profession,
            })
        });
    
        let data = {
            title: mentorsData.title,
            hintText: '"go back"',
            backgroundImage : "https://i.pinimg.com/originals/36/f0/94/36f0949c623b61a235fd6645fa507236.jpg",
            listItems,
        }
        aplResponse.buildMentorRes(responseBuilder, data)
        repromptText = ' What do you want to do next?'
        contexts.unshift(GC.CONTEXTS.MENTORS);
    }
    else  speechText = 'To see our list of incubator mentors, go to tech alpharetta.com/startup/mentors';

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText
    speechText += repromptText
    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}

module.exports = {
    MentorsHandler
}