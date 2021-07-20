const GC = require('../constants.json');
const aplResponse = require('../apl-response');

const MembersHandler = (handlerInput) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText = ``
    let repromptText = " What else i can do now?";
    if(handlerInput.hasAplSupport) {
        speechText = `Here is our members.`;
        let listItems = [];
        let subItems = [];
        let membersList = GC.DATA.MEMBERS.list;
        let length = membersList.length;
        membersList.forEach( (item, i) => {
            subItems.push({
                "name": item.name,
                "image": item.imageUrl,
                "description": item.description,
                "button": {
                    "text": "Visit Website",
                    "OpenURL": item.websiteUrl
                }
            })
            if(subItems.length % 3 === 0){
                listItems.push({ subItems });
                subItems = []
            }
            
        });
        listItems.push({ subItems });
    
        let data = {
            logoUrl:  "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/mainImages/infosmart-logo.jpeg",
            title: "",
            totalCount: Math.ceil(length/3),
            listItems: listItems
        }
        aplResponse.buildMembersRes(responseBuilder, data)
        speechText += ' Click on Visit Website button to know more about the member or, say "go back" return back.'
        repromptText = ' What do you want to do next?'
        contexts.unshift(GC.CONTEXTS.MEMBERS);
    }
    else  speechText = 'To see our list of incubator members, go to tech alpharetta.com/members/';

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText
    
    speechText += repromptText
    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()
}

module.exports = {
    MembersHandler
}