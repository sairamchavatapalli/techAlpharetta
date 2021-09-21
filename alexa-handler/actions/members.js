const GC = require('../constants.json');
const aplResponse = require('../apl-response');

const MembersHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = ``
    let repromptText = ' What would you like to do next?'
    if(handlerInput.hasAplSupport) {
        speechText = `Here is our members.`;
        let listItems = [];
        let subItems = [];
        let membersData = GC.DATA.MEMBERS;
        let length = membersData.list.length;
        membersData.list.forEach( (item, i) => {
            subItems.push({
                "name": item.name,
                "image": item.imageUrl,
                "description": item.description
            })
            if(subItems.length % 3 === 0){
                listItems.push({ subItems });
                subItems = []
            }
            
        });
        listItems.push({ subItems });
    
        let data = {
            logoUrl:  "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            title: membersData.title,
            totalCount: Math.ceil(length/3),
            listItems: listItems
        }
        aplResponse.buildMembersRes(responseBuilder, data)
        speechText += ' Please visit our webiste to know more about the members or, say "go back" return back.'
        contexts.unshift(GC.CONTEXTS.MEMBERS);
    }
    else speechText = 'To see our list of incubator members, go to tech alpharetta.com/members/.';

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText
    speechText += repromptText
    
    return responseBuilder
            .speak(speechText)
            .reprompt(handlerInput.t('REPROMPT_MSG'))
            .getResponse()
}

module.exports = {
    MembersHandler
}