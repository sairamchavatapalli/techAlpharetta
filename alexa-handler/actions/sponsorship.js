const GC = require('../constants.json');
const aplResponse = require('../apl-response')

const SponsorshipIntentHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Choose one of the following categories to know about us.`;
    let repromptText = ' Please choose one of the list go further.'

    let sponsorsData = GC.DATA.SPONSORS_MENU

    let length = sponsorsData.list.length

    let listItems = []

    sponsorsData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
        else speechText += ` ${item.name}, `;

        listItems.push({
            ordinalNumber: i+1,
            primaryText: "<speak>"+item.name+"</speak>",
            primaryAction: [
                {
                    "type": "SendEvent",
                    "arguments": [item.id]
                }
            ]
        })
    })

    if(handlerInput.hasAplSupport){

        let data = {
            title: sponsorsData.title,
            hintText: 'show current sponsors',
            backgroundImage : "https://i.pinimg.com/originals/36/f0/94/36f0949c623b61a235fd6645fa507236.jpg",
            listItems,
            headerBackButton: true,
            count: listItems.length,
            listTitle: `Select one of the categories to know about us.`
        }
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ''
    }
    else speechText += repromptText

    contexts.unshift(GC.CONTEXTS.SPONSORS_LIST);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()

}

const CurrentSponsorsHandler = ( handlerInput ) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText;
    let repromptText = 'Please say go back to return back to sponsors menu'

    let currentSponsorsData = GC.DATA.CURRENT_SPONSORS

    if(handlerInput.hasAplSupport){

        let data = {
            title: currentSponsorsData.title,
            hintText: 'go back',
            backgroundImage : "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/black-wall.jpg",
            listItems : currentSponsorsData.list,
            headerBackButton: true,
            logoUrl: "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
        }
        aplResponse.buildGridHorVerRes(responseBuilder, data);
        speechText = `Here is our sponsors. For more details please visit <sub alias="tech alpharetta.com slash current sponsors">https://techalpharetta.com/current-sponsors/</sub>`
    }
    else speechText = `please visit <sub alias="tech alpharetta.com slash current sponsors">https://techalpharetta.com/current-sponsors/</sub> to know about our current sponsors.`

    contexts.unshift(GC.CONTEXTS.CURRENT_SPONSORS);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()


}

const SponsorshipOptionsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = ``
    repromptText = ' What would you like to do next?'
    if(handlerInput.hasAplSupport) {
        speechText = `Here is sponsorship options. For more details Please visit <sub alias="tech alpharetta.com slash become a sponsor ">https://techalpharetta.com/contact/become-a-sponsor</sub>.`;
        let sponsorshipOptionsData = GC.DATA.SPONSORSHIP_OPTIONS;
    
        let data = {
            title: sponsorshipOptionsData.title,
            hintText: 'go back',
            backgroundImage : "https://i.pinimg.com/originals/36/f0/94/36f0949c623b61a235fd6645fa507236.jpg",
            listItems: sponsorshipOptionsData.list
        }
        aplResponse.buildSponOptionsRes(responseBuilder, data)
        contexts.unshift(GC.CONTEXTS.SPONSORSHIP_OPTIONS);
    }
    else  speechText = 'to see our sponsorship options please visit <sub alias="tech alpharetta.com slash become a sponsor ">https://techalpharetta.com/contact/become-a-sponsor</sub>';

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}
const BecomeSponsorHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `You can become a sponsor by calling us at <say-as interpret-as="telephone">6786647958</say-as>, or Contact Us on our page, <sub alias="tech alpharetta.com slash contact">https://techalpharetta.com/contact</sub>, Or You can reach us on <sub alias="tech alpharetta.com">https://techalpharetta.com</sub>.`;
    let repromptText = ' What would you like to do next?'

    let data = {
        title: "BECOME SPONSOR",
        backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/become-sponsor.png"
    }

    if(handlerInput.hasAplSupport)  aplResponse.buildContactInfoRes(responseBuilder, data)

    contexts.unshift(GC.CONTEXTS.BECOME_SPONSOR);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}


module.exports = {
    SponsorshipIntentHandler,
    CurrentSponsorsHandler,
    SponsorshipOptionsHandler,
    BecomeSponsorHandler
}