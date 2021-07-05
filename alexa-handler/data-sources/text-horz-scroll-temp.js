const generateTextHorScrollDs = (data) => {
    let hintText = '';
    let ssmlText = data.ssmlText || data.primaryText
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "textHorScrollTemp": {
            "type": "object",
            "objectId": "bt2Sample",
            "headerBackButton": data.headerBackButton,
            "backgroundImage": "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/Tech-Alpharetta-Blue-BG.jpg",
            "listItems": data.listItems,
            "title": data.title,           
            "properties": {
                "text": data.text,
                "ssmlText": "<speak>"+ data.ssmlText + "</speak>"
            },
            "transformers": [
                {
                    "inputPath": "ssmlText",
                    "outputName": "textSpeech",
                    "transformer": "ssmlToSpeech"
                }
            ],
            "hintText": hintText,
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
        }
    }
    return dataSources
}

module.exports = {
    generateTextHorScrollDs
}