const aplResponse = require('../apl-response');
const GC = require('../constants.json');

const BlogsHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = `To view Tech Alpharetta’s blogs, Executive Spotlight Series videos, and program recordings, go to <sub alias="tech alpharetta.com slash category slash blogs">https://techalpharetta.com/category/blogs</sub>.`;
    let repromptText = ' What would you like to do next?'

    if(handlerInput.hasAplSupport){

        let data = {
            title: "BLOGS SECTION",
            hintText: 'go back',
            backgroundImage : "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/blogs.png",
            answer: `To view Tech Alpharetta’s blogs, Executive Spotlight Series videos, and program recordings, go to `,
            url: "https://techalpharetta.com/category/blogs/",
            headerBackButton: true,
            
        }
        aplResponse.buildQuestionAnswerRes(responseBuilder, data)
    }

    contexts.unshift(GC.CONTEXTS.BLOGS);
    speechText += repromptText

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(handlerInput.t('REPROMPT_MSG'))
            .getResponse()
}

module.exports = { 
    BlogsHandler 
}