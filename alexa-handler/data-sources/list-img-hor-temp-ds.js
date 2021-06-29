const generateListImgHoriDs = (data) => {
    let hintText = ''
    if (data.hintText) hintText = `Try, "Alexa, ${data.hintText}"`
    let dataSources ={
        "imageListData": {
            "type": "object",
            "objectId": "imageListSample",
            "backgroundImage": data.backgroundImage,
            "title": data.title,
            "headerBackButton": data.headerBackButton,
            "listItems": data.listItems,
            "logoUrl": "https://d2o906d8ln7ui1.cloudfront.net/images/templates_v3/logo/logo-modern-botanical-black.png",
            "hintText": hintText
        }
    }
    return dataSources;
}

module.exports = {
    generateListImgHoriDs
}