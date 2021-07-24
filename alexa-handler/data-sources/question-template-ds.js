const generateQuestinAnswerDs = ( data ) => {
    let hintText = '';
    let urlText = ''
    if(data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`;
    if(data.url) urlText = `<u>${data.url}</u>`
    let dataSources = {
        "questionAnswerData": {
            "type": "object",
            "objectId": "questionAnswer",
            "backgroundImage": data.backgroundImage,
            "title": data.title,
            "headerBackButton": data.headerBackButton,
            "subtitle": "" ,
            "question": data.question || "",
            "answer": data.answer || "",
            "urlText": urlText,
            "openUrl": data.url || "",
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            "hintText": hintText
        }
    }
    return dataSources
}

module.exports = { 
    generateQuestinAnswerDs
}