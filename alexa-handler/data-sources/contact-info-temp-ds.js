const generateContactInfoDs = ( data ) => {
    let dataSources = {
        "contactInfoData": {
            "type": "object",
            "objectId": "detailImageRightSample",
            "backgroundImage": data.backgroundImage,
            "title": data.title,
            "headerBackButton": true,
            "subtitle": "" ,
            "call": {
                "text": "Call Us",
                "number": "678-664-7958"
            },
            "contactUs": {
                "text": "Contact Us",
                "urlText": "<u>https://techalpharetta.com/contact/</u>"
            },
            "website": {
                "text": "Website",
                "urlText": "<u>https://techalpharetta.com/</u>"
            },
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            "hintText": "Try, go back" 
        }
    }
    return dataSources
}

module.exports = { 
    generateContactInfoDs
}