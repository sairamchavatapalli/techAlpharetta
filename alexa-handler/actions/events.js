const moment = require('moment-timezone')

const aplResponse = require('../apl-response');
const GC = require('../constants.json');
const { getEventsFromBucket, getValueBySlot, getEventFromLocal } = require('../commonFun');
const { text } = require('express');

let monthsList = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const displayEvents = (handlerInput, list, page) => {
    const { responseBuilder, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();
    let contexts = sessionAttributes.contexts || []

    let speechText;
    if(page === 0) speechText = `Here is the events.`;
    else speechText = `Here are more events.`;
    let repromptText = ` Say show more to see the more events`
    let text = ''
    let listItems = [];

    list.forEach( (item, i) => {
        let eventStr = `${item.Name}, on ${item.StartDate} ${item.StartMonth} `
        if(i === list.length - 1) {
            if(list.length > 1) text += `and <break time = '0.7s'/> ${eventStr}`;
            else text += ` <break time = '0.7s'/> ${eventStr}`;
        }
        else text += `<break time = '0.5s'/> ${eventStr}`;
        let dateTimeStr;
        if(item.EndMonth) dateTimeStr = `${item.StartMonth} ${item.StartDate} @ ${item.StartMonthTime} - ${item.EndMonth} ${item.EndDate} @ ${item.EndMonthTime}`
        else dateTimeStr = `${item.StartMonth} ${item.StartDate} @ ${item.StartMonthTime}`
        listItems.push(
            {
                name: item.Name,
                dateTime: dateTimeStr,
                location: item.Location,
                description: item.Description
            }
        )
    })
    if(handlerInput.hasAplSupport){
        let data = {
            title: "EVENTS",
            count: list.length,
            listItems: listItems
        }
        aplResponse.buildEventsRes(responseBuilder, data)
        speechText += repromptText
    }
    else {
        speechText = `To see Tech Alpharetta’s upcoming Events, you can review our calendar at <sub alias="tech alpharetta.com slash events">https://www.techalpharetta.com/events</sub>.`
        repromptText = " What would you like to do next?";
        speechText += repromptText
    }
    contexts.unshift(GC.CONTEXTS.EVENT_LIST);
    sessionAttributes.contexts = contexts;
    sessionAttributes.repeatSpeech = speechText
    sessionAttributes.curPage = page

    attributesManager.setSessionAttributes(sessionAttributes)
    return responseBuilder
        .speak(speechText)
        .reprompt(repromptText)
        .getResponse();

}

const filterData = (list) => {
    if(!list) return [];
    else {
        let filteredList = []
        let curDate = moment().date();
        let curMonthNo = moment().month();
        let curMonth = monthsList[curMonthNo];
        console.log('curMonth', curMonth);
        list.filter( (item, i) => {
            let checkMonth, checkDate;
            if(item.EndMonth){
                checkMonth = item.EndMonth;
                checkDate = item.EndDate
            }
            else{
                checkMonth = item.StartMonth;
                checkDate = item.StartDate
            }
            let eventMonthNo = monthsList.indexOf(checkMonth)
            if(curMonthNo <= eventMonthNo){ //SKIP previous months
                if(!(curMonth === checkMonth && checkDate < curDate)) { //SKIP current month past dates
                    filteredList.push(item)
                }
            }
        })
        return filteredList
    }
}

const EventsInfo = async (handlerInput, page = 0) => {
    const { responseBuilder } = handlerInput;

    let itemsPerPage = 8;
    let speechText = '';
    let repromptText = ' What would you like to do next?'

    let eventsList = await getEventsFromBucket();
    let filterEventList = filterData(eventsList);
    if(filterEventList.length > 0){
       let startIndex = page * itemsPerPage;
       let endIndex = startIndex + itemsPerPage;
       let slicedItems = filterEventList.slice(startIndex, endIndex);
       if(slicedItems.length > 0){
           return displayEvents(handlerInput, slicedItems, page)
       }
       else {
           speechText =  `You have reached end of the list.`
       }

    }
    else {
        speechText = 'Sorry, There is no active events currently. Please visit our website for updates.';
    }
    speechText += repromptText
    return responseBuilder
        .speak(speechText)
        .reprompt(handlerInput.t('REPROMPT_MSG'))
        .getResponse();
    
}

const EventsHandler = ( handlerInput ) => {
    const { requestEnvelope, Alexa, attributesManager } = handlerInput;

    let sessionAttributes = attributesManager.getSessionAttributes();

    let pageTypeSlot = Alexa.getSlot(requestEnvelope, 'pageType');
    let pageType = getValueBySlot(pageTypeSlot);
    let curPage = sessionAttributes.curPage || 0
    let pageNo = 0
    if(pageType === "nextPage"){
        pageNo = curPage + 1
    }
    else if(pageType === "previousPage"){
        pageNo = curPage - 1
    }
    return EventsInfo(handlerInput, pageNo)  
}

module.exports = {
    EventsHandler,
    EventsInfo
}