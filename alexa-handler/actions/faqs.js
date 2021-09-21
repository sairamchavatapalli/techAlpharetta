const aplResponse = require('../apl-response');
const GC = require('../constants.json');
const { getValueBySlot } = require('../commonFun')

const FaqsListHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let text = `Ok, Here is the list of frequently asked questions.`;
    let repromptText = ' Which one would you like to know?'
    let faqData = GC.DATA.FAQ

    let length = faqData.list.length

    let listItems = []
    let speechText = text + `<break time = '0.15s'/>`

    faqData.list.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.question}.`;
        else speechText += `${item.question}, `;

        listItems.push({
            ordinalNumber: i+1,
            primaryText: "<speak>"+item.question+"</speak>",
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
            title: faqData.title,
            hintText: 'Select one',
            backgroundImage : "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/faq-list.jfif",
            listItems,
            headerBackButton: true,
            count: listItems.length,
            listTitle: text
        }
        aplResponse.buildListRes(responseBuilder, data)
        speechText = ''
    }
    else speechText += repromptText

    contexts.unshift(GC.CONTEXTS.FAQ_LIST);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}

const FaqAnswersHandler = (handlerInput) => {
    const { requestEnvelope, Alexa, responseBuilder } = handlerInput;
    let speechText = `Sorry, I didn't get that. Can you repeat that?`

    let questionSlot = Alexa.getSlot(requestEnvelope, 'question');
    let question = getValueBySlot(questionSlot);
    if(question) return displayFaqAnswersHandler(handlerInput, question)
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const displayFaqAnswersHandler = (handlerInput, question) => {
    let { responseBuilder, attributesManager } = handlerInput;
    const sessionAttributes = attributesManager.getSessionAttributes();

    let contexts = sessionAttributes.contexts || []

    let speechText = ``;
    let repromptText = ' What would like to do now?'
    let faqData = GC.DATA.FAQ.list

    let answerFound = faqData.find( data => data.id === question);
    if(!answerFound) speechText = `Sorry, ${question} is not available in list. Please try say startup incubator to see the list of faqs.`
    else {
        speechText = answerFound.answer + `<break time = '0.15s'/> For more information please visit <sub alias="tech alpharetta.com">https://techalpharetta.com</sub>.`
        if(handlerInput.hasAplSupport){
            let data = {
                title: "FAQs",
                hintText: 'go back',
                backgroundImage : "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/faq-answer.png",
                question: answerFound.question,
                answer: answerFound.answer,
                url: answerFound.url,
                headerBackButton: true,
                
            }
            aplResponse.buildQuestionAnswerRes(responseBuilder, data)
            contexts.unshift(GC.CONTEXTS.FAQ_QUESTION);
        }
    }
    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText;

    speechText += repromptText
    
    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
}
module.exports = { 
    FaqsListHandler,
    FaqAnswersHandler,
    displayFaqAnswersHandler
}