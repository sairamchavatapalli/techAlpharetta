const GC = require('../constants.json');
const aplResponse = require('../apl-response');

const previousNextPage = (handlerInput, type, page = 0) => {
    const { responseBuilder } = handlerInput

    let membersList = GC.DATA.MEMBERS.list;
    let speechText;
    let displayPreviousBtn = true, displayNextBtn = true;
    let itemsPerPage = 12;
    let totalPages = Math.ceil((membersList.length/itemsPerPage))
    if(type === 'nextPage'){
        if(page > totalPages-1) speechText = 'You have reached end of the page. What else can I do now?'
        else{
            page = page + 1
            if(page === totalPages-1) displayNextBtn = false
        }
    }
    else if(type === 'previousPage'){
        if(page < 0) speechText = 'You have reached the start of the playlist. What can I do now?'
        else{
            page = page - 1
            if(page === 0) displayPreviousBtn = false
        }
    }
    else displayPreviousBtn = false

    if(!speechText){
        let startIndex = page * itemsPerPage
        let endIndex = startIndex + itemsPerPage;
        let memData = membersList.slice(startIndex, endIndex);
        if(memData.length < 1) speechText = `Sorry, there is no members to display. Please visiy techalpharetta`;
        else {
            let pageData = {
                displayPreviousBtn,
                displayNextBtn,
                curPage: page
            }
            return displayMembers(handlerInput, memData, pageData)
        }
    }
    return responseBuilder
            .speak(speechText)
            .reprompt(speechText)
            .getResponse()
}

const createData = (memData, pageData) => {
    let speechText = `Ok, Here are more <break time = '0.15s'/>.`
    if(pageData.curPage === 0) speechText = `Here is our members <break time = '0.15s'/>`;
    let listItems = [];
    let length = memData.length;
    memData.forEach( (item, i) => {
        if(i === length - 1) speechText += `and ${item.name}.`;
        else speechText += `${item.name}, `;

        listItems.push({
            "name": item.name,
            "imageUrl": item.imageUrl,
            "description": item.description,
            "button": {
                "text": "Visit Website",
                "OpenURL": item.websiteUrl
            }
        })
    })
    speechText += ' Click on Visit Website button to redirect to website or say "go back" return back to about us'
    return {
        speechText, listItems
    }
}

const displayMembers = (handlerInput, memData, pageData) => {
    const { responseBuilder, attributesManager } = handlerInput;
    let repromptText = 'What else i can do?'

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let { speechText, listItems } = createData(memData, pageData)

    if(handlerInput.hasAplSupport){
        let data = {
            title: "OUR MEMBERS",
            listItems,
            pageData
        }
        aplResponse.buildGridRes(responseBuilder, data)
    }

    contexts.unshift(GC.CONTEXTS.MEMBERS)

    sessionAttributes.contexts = contexts
    sessionAttributes.repeatSpeech = speechText

    attributesManager.setSessionAttributes(sessionAttributes)

    return responseBuilder
            .speak(speechText)
            .reprompt(repromptText)
            .getResponse()

    
}

const MembersHandler = (handlerInput) => {
    if(handlerInput.hasAplSupport) return previousNextPage(handlerInput);
    else {
        let speechText = 'To see our list of incubator members, go to tech alpharetta.com/members/';
        let repromptText = " What else i can do now?";
        speechText += repromptText
        return handlerInput.responseBuilder
                .speak(speechText)
                .reprompt(repromptText)
                .getResponse()
    }
}

module.exports = {
    MembersHandler,
    previousNextPage
}