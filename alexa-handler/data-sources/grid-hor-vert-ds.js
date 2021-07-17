const generateGridHorVerDs = ( data ) => {
    let hintText = '';
    if(data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources = {
        "templateData": {
            "type": "object",
            "objectId": "detailImageRightSample",
            "backgroundImage": data.backgroundImage,
            "title": data.title,
            "headerBackButton": data.headerBackButton,
            "subtitle": "",
            "logoUrl": data.logoUrl ,
            "hintText": hintText,
            "properties":  { 
                categories: data.listItems
            }
        }
    }
    return dataSources
}

module.exports = { 
    generateGridHorVerDs
}