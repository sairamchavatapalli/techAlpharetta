const aplResponse = require('../apl-response');
const GC = require('../constants.json');
const { getValueBySlot } = require('../commonFun')

const LeadershipHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `Ok, Here is our leaders <break time = '0.15s'/>`;
    let repromptText = ' Which one would you like to know?'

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

    speechText += repromptText

    if(handlerInput.hasAplSupport){

        let data = {
            title: leaderShipData.title,
            hintText: 'Select one',
            backgroundImage : "https://d25vdjj6kk718x.cloudfront.net/bishop/bg_shopping_01.jpg",
            listItems,
            headerBackButton: true
        }
        aplResponse.buildListImgHorRes(responseBuilder, data)
    }

    contexts.unshift(GC.CONTEXTS.LEADERSHIP);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}

const LeaderInfoHandler = (handlerInput) => {
    const { requestEnvelope, Alexa, responseBuilder } = handlerInput;
    let speechText = `Sorry, I didn't get that. Can you repeat that?`

    let leaderSlot = Alexa.getSlot(requestEnvelope, 'leaderName');
    let leaderName = getValueBySlot(leaderSlot);
    if(leaderName) return displayLeaderInfo(handlerInput, leaderName)
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()

}

const displayLeaderInfo = (handlerInput, leaderName) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = ``;
    let repromptText = ' What would like to do next?'
    let leaderData = GC.DATA.LEADERSHIP.list

    let leaderFound = leaderData.find( data => data.id === leaderName);
    if(!leaderFound) speechText = `Sorry, ${leaderName} is not found. Please try say leaders to see the leaders.` + repromptText
    else {
        if (handlerInput.hasAplSupport) {
            let data = {
                backgroundImage: "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/Tech-Alpharetta-Blue-BG.jpg",
                title: leaderFound.name,
                image: leaderFound.imageUrl,
                headerBackButton: true,
                primaryText: leaderFound.htmlText,
                ssmlText: leaderFound.ssmlText + repromptText,
                hintText: "go back"
            }
            aplResponse.buildBodyRes(responseBuilder, data)
        }
        else speechText = leaderFound.ssmlText + repromptText
        contexts.unshift(GC.CONTEXTS.LEADER_INFO);

    }
    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText
    
    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
}

module.exports = { 
    LeadershipHandler,
    LeaderInfoHandler,
    displayLeaderInfo
}