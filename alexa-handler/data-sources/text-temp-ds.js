const generateTextDs = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "normalText": {
            "type": "object",
            "objectId": "lt1Metadata",
            "bgImg": data.bgImg,
            "logoUrl": "https://gmsdcsai.s3.amazonaws.com/gmsdcImages/mainImages/infosmart-logo.jpeg",
            "title": data.title,
            "text": data.text,
            "hintText": data.hintText,
            "headerBackButtonCommand": data.headerBackButtonCommand,
        }
    }
    return dataSources;
}

module.exports = {
    generateTextDs
}