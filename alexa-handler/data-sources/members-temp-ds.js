const generateMemberDs = (data) => {
    let dataSources = {
        "membersData": {
            "type": "object",
            "objectId": "memMetadata",
            "logoUrl": data.logoUrl ,
            "title": data.title,
            "headerBackButton": true,
            "count": data.totalCount,
            "listItems": data.listItems
        }
    }
    return dataSources;
}

module.exports = {
    generateMemberDs
}

