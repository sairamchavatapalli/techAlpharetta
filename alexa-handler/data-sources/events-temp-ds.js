const generateEventsDs = (data) => {
    let dataSources = {
        "eventListMetaData": {
            "type": "object",
            "objectId": "lt1Metadata",
            "title": data.title,
            "logoUrl": "https://tech-alpha-sai.s3.amazonaws.com/images/mainImages/tech-alpha-logo.png",
            "headerBackButton": true
        },
        "eventListData": {
            "type": "list",
            "listId": "lt1Sample",
            "properties": {
                "count": data.count,
                "listItems": data.listItems
            }
        }
    }
    return dataSources;
}

module.exports = {
    generateEventsDs
}