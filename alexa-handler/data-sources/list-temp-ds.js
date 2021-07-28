const generateListDs = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "listTemplate1Metadata": {
            "type": "object",
            "objectId": "lt1Metadata",
            "backgroundImage": {
                "contentDescription": null,
                "smallSourceUrl": null,
                "largeSourceUrl": null,
                "sources": [
                    {
                        "url": data.backgroundImage,
                        "size": "small",
                        "widthPixels": 0,
                        "heightPixels": 0
                    },
                    {
                        "url": data.backgroundImage,
                        "size": "large",
                        "widthPixels": 0,
                        "heightPixels": 0
                    }
                ]
            },
            "title": data.title,
            "hintText": hintText,
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/infosmart-logo.jpeg",
            "headerBackButton": data.headerBackButton || ""
        },
        "listTemplate1ListData": {
            "type": "list",
            "listId": "lt1Sample",
            "properties": {
                "count": data.count,
                "listTitle": data.listTitle,
                "listItems": data.listItems
            },
            "transformers": [
                {
                    "transformer": "textToSpeech",
                    "inputPath": "listTitle",
                    "outputName": "listTitleSpeech"
                },
                {
                    "transformer": "ssmlToSpeech",
                    "inputPath": "listItems[*].primaryText",
                    "outputName": "textSpeech"
                }
            ]
        }
    }
    return dataSources;
}

module.exports = {
    generateListDs
}