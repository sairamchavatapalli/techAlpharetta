const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const LeadershipHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Ok, Here is our leaders <break time = '0.15s'/>`;

    let leaderShipData = GC.DATA.LEADERSHIP

    let length = leaderShipData.list.length

    let listItems = []

    leaderShipData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            primaryText: item.name,
            secondaryText: item.type,
            imageUrl: item.imageUrl,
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
            title: leaderShipData.title,
            hintText: '"Select one',
            backgroundImage : "https://d25vdjj6kk718x.cloudfront.net/bishop/bg_shopping_01.jpg",
            listItems,
            headerBackButton: true
        }
        aplResponse.buildListImgHorRes(responseBuilder, data)
    }
    else {
        responseBuilder
            .speak(speechText)
    }

    contexts.unshift(GC.CONTEXTS.LEADERSHIP);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .reprompt(speechText)
            .getResponse()
}

module.exports = { 
    LeadershipHandler 
}