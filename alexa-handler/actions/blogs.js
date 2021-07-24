const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const BlogsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `To view Tech Alpharetta’s blogs, Executive Spotlight Series videos, and program recordings, go to <sub alias="tech alpharetta.com slash category slash blogs">https://techalpharetta.com/category/blogs</sub>.`;
    let repromptText = ' What else i can do now?'

    if(handlerInput.hasAplSupport){

        let data = {
            title: "BLOGS SECTION",
            hintText: '"Click on url to know more about blogs or say go back"',
            backgroundImage : "https://d25vdjj6kk718x.cloudfront.net/bishop/bg_shopping_01.jpg",
            answer: `To view Tech Alpharetta’s blogs, Executive Spotlight Series videos, and program recordings, go to `,
            url: "https://techalpharetta.com/category/blogs/",
            headerBackButton: true,
            
        }
        aplResponse.buildQuestionAnswerRes(responseBuilder, data)
    }

    contexts.unshift(GC.CONTEXTS.BLOGS);

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}

module.exports = { 
    BlogsHandler 
}