const listTemplate = require('./templates/list-template.json');
const listImgHorTemplate = require('./templates/list-img-horizontal.json')
const contactInfoTemplate = require('./templates/contact-info-template.json');
const textHorScrollTemplate = require('./templates/text-horz-scroll.json');
const gridHorVertTemplate = require('./templates/grid-tem-hor-ver.json');
const bodyTemplate = require('./templates/body-template.json');
const membersTemplate = require('./templates/members-template.json');
const mentorTemplate = require('./templates/mentor-template.json');
const sponOptionsTemplate = require('./templates/spon-options-template.json');
const questionAnswersTemplate = require('./templates/question-answer-template.json');
const eventsTemplate = require('./templates/events-template.json');
const gridTemplate = require('./templates/grid-template.json');
const videoTemplate = require('./templates/video-template.json');
const pageTemplate = require('./templates/page-template.json');
const textTemplate = require('./templates/text-template.json');

const { generateTextHorScrollDs } = require('./data-sources/text-horz-scroll-temp');
const { generateContactInfoDs } =  require('./data-sources/contact-info-temp-ds')
const { generateBodyDs } = require('./data-sources/body-temp-ds');
const { generateListDs } = require('./data-sources/list-temp-ds');
const { generateListImgHoriDs } = require('./data-sources/list-img-hor-temp-ds');
const { generateGridHorVerDs } = require('./data-sources/grid-hor-vert-ds')
const { generateMemberDs } = require('./data-sources/members-temp-ds');
const { generateMentorDs } = require('./data-sources/mentor-temp-ds');
const { generateSponOptionsDs } = require('./data-sources/spon-options-temp-ds');
const { generateQuestinAnswerDs } = require('./data-sources/question-template-ds');
const { generateEventsDs } = require('./data-sources/events-temp-ds');
const { generateVideoDs } = require('./data-sources/video-temp-ds');
const { generateGridDs } = require('./data-sources/grid-temp-ds');
const { generatePageDs } = require('./data-sources/page-temp-ds');
const { generateTextDs } = require('./data-sources/text-temp-ds');


const buildTextHorScrollRes = (responseBuilder, data, token = "historyToken") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.0',
        token: token,
        document: textHorScrollTemplate,
        datasources:  generateTextHorScrollDs(data)
    }).addDirective({
        type: 'Alexa.Presentation.APL.ExecuteCommands',
        token: token,
        commands: [
            {
                type: 'SpeakItem',
                componentId: 'Narrative',
                highlightMode: 'line',
                align: 'last'
            }
        ]
    })
}

const buildListRes = (responseBuilder, data, token = "launchToken") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.0',
        token: token,
        document: listTemplate,
        datasources:  generateListDs(data)
    }).addDirective({
        type: 'Alexa.Presentation.APL.ExecuteCommands',
          token: token,
          commands: [
            {
                "type": "SpeakItem",
                "componentId": "listTitleId",
                "highlightMode": "line"
            },
            {
                "type": "SpeakList",
                "componentId": "speakableSequence",
                "align": "center",
                "count": "${payload.listTemplate1ListData.properties.count}",
                "start": 0
            }
          ]
    }) 
}

const buildBodyRes = (responseBuilder, data, token = "launchToken") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.0',
        token: token,
        document: bodyTemplate,
        datasources:  generateBodyDs(data)
    }).addDirective({
        type: 'Alexa.Presentation.APL.ExecuteCommands',
        token: token,
        commands: [
            {
                type: 'SpeakItem',
                componentId: 'Narrative',
                highlightMode: 'line',
                align: 'last'
            }
        ]
    })
}

const buildMembersRes = (responseBuilder, data, token = "membersToken") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.0',
        token: token,
        document: membersTemplate,
        datasources: generateMemberDs(data)
    })
}

const buildMentorRes = (responseBuilder, data, token = "mentorToken") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.0',
        token: token,
        document: mentorTemplate,
        datasources: generateMentorDs(data)
    })
}

const buildContactInfoRes = (responseBuilder, data, token = "launchToken") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.0',
        token: token,
        document: contactInfoTemplate,
        datasources: generateContactInfoDs(data)
    })
}

const buildListImgHorRes = (responseBuilder, data, token = "listImg") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.6',
        token: token,
        document: listImgHorTemplate,
        datasources: generateListImgHoriDs(data)
    })
}

const buildGridHorVerRes = (responseBuilder, data, token = "gridHorVer") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.6',
        token: token,
        document: gridHorVertTemplate,
        datasources: generateGridHorVerDs(data)
    })
}
const buildSponOptionsRes = (responseBuilder, data, token = "sponOptions") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.6',
        token: token,
        document: sponOptionsTemplate,
        datasources: generateSponOptionsDs(data)
    })
}

const buildQuestionAnswerRes = (responseBuilder, data, token = "questionAnswer") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.6',
        token: token,
        document: questionAnswersTemplate,
        datasources: generateQuestinAnswerDs(data)
    })
}

const buildEventsRes = (responseBuilder, data, token = "eventAnswer") => {
    responseBuilder.addDirective({
        type: 'Alexa.Presentation.APL.RenderDocument',
        version: '1.6',
        token: token,
        document: eventsTemplate,
        datasources: generateEventsDs(data)
    })
}

// const buildVideoRes = (responseBuilder, data, token = "videoplayer") => {
//     responseBuilder.addDirective({
//         type: 'Alexa.Presentation.APL.RenderDocument',
//         version: '1.6',
//         token: token,
//         document: videoTemplate,
//         datasources: generateVideoDs(data)
//     })
// }

// const buildPageRes = (responseBuilder, data,  token = "launchToken") => {
//     responseBuilder.addDirective({
//         type: 'Alexa.Presentation.APL.RenderDocument',
//         version: '1.0',
//         token: token,
//         document: pageTemplate,
//         datasources: generatePageDs(data)
//     })
// }

// const buildTextRes = (responseBuilder, data, token = "launchToken") => {
//     responseBuilder.addDirective({
//         type: 'Alexa.Presentation.APL.RenderDocument',
//         version: '1.0',
//         token: token,
//         document: textTemplate,
//         datasources:  generateTextDs(data)
//     })
// }

// const buildGridRes = (responseBuilder, data, token = "launchToken") => {
//     responseBuilder.addDirective({
//         type: 'Alexa.Presentation.APL.RenderDocument',
//         version: '1.0',
//         token: token,
//         document: gridTemplate,
//         datasources: generateGridDs(data)
//     })
// }



module.exports = {
    buildBodyRes, buildListRes, buildGridHorVerRes, buildEventsRes,
    buildMembersRes, buildMentorRes, buildSponOptionsRes, buildQuestionAnswerRes,
    buildTextHorScrollRes, buildListImgHorRes, buildContactInfoRes
}