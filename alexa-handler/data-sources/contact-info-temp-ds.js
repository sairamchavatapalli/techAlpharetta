const generateContactInfoDs = ( data ) => {
    let dataSources = {
        "contactInfoData": {
            "type": "object",
            "objectId": "detailImageRightSample",
            "backgroundImage": "https://tech-alpha-sai.s3.amazonaws.com/images/bgImages/Tech-Alpharetta-Blue-BG.jpg",
            "title": "CONTACT US",
            "headerBackButton": true,
            "subtitle": "" ,
            "call": {
                "text": "Call Us",
                "number": "678.664.7958"
            },
            "contactUs": {
                "text": "Contact Us",
                "urlText": "<u>https://techalpharetta.com/contact/</u>",
                "openUrl": "https://techalpharetta.com/contact/"
            },
            "website": {
                "text": "Website",
                "urlText": "<u>https://techalpharetta.com/</u>",
                "openUrl": "https://techalpharetta.com/"
            },
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            "hintText": "Try, Click on 'Contact us' for contacting us" 
        }
    }
    return dataSources
}

module.exports = { 
    generateContactInfoDs
}