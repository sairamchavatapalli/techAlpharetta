const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const AboutUsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Well, we have <break time = '0.15s'/>`;

    let aboutUsData = GC.DATA.ABOUT_US

    let length = aboutUsData.list.length

    let listItems = []

    aboutUsData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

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

    speechText += ' Which one would you like know?'

    if(handlerInput.hasAplSupport){

        let data = {
            title: aboutUsData.title,
            hintText: '"Select one',
            backgroundImage : "https://d25vdjj6kk718x.cloudfront.net/bishop/bg_shopping_01.jpg",
            listItems,
            headerBackButton: true,
            count: listItems.length,
            listTitle: `Please find list. Select one to know more about us.`
        }
        aplResponse.buildListRes(responseBuilder, data)
    }
    else {
        responseBuilder
            .speak(speechText)
    }

    contexts.unshift(GC.CONTEXTS.ABOUT_US);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .reprompt(speechText)
            .getResponse()
}

module.exports = { 
    AboutUsHandler 
}