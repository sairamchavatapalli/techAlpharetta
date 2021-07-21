const generateSponOptionsDs = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources ={
        "sponOptionsData": {
            "type": "object",
            "objectId": "sponOptionsSample",
            "backgroundImage": data.backgroundImage,
            "title": data.title,
            "headerBackButton": true,
            "listItems": data.listItems,
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            "hintText": hintText
        }
    }
    return dataSources;
}

module.exports = {
    generateSponOptionsDs
}