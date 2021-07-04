const generateGridDs = (data) => {
    return {
        "gridListData": {
            "type": "object",
            "objectId": "gridListSample",
            "title": data.title,
            "headerBackButton": true,
            "listItems": data.listItems,
            "previousPage": {
                "display": data.pageData.displayPreviousBtn ? "": "invisible",
                "disabled": data.pageData.displayPreviousBtn ? "" : true,
                "text": "previousPage",
                "primaryAction": [
                    {
                        "type": "SendEvent",
                        "arguments": ["previousPage", data.pageData.curPage]
                    }
                ]
            },
            "nextPage": {
                "display": data.pageData.displayNextBtn ? "": "invisible",
                "disabled": data.pageData.displayNextBtn ? "" : false,
                "text": "nextPage",
                "primaryAction": [
                    {
                        "type": "SendEvent",
                        "arguments": ["nextPage", data.pageData.curPage]
                    }
                ]
            },
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png"
        }
    }
}

module.exports = {
    generateGridDs
}