const difference = function (items, excludedItems) {
    const resultArray = [];

    for (const element of items) {
        if (!excludedItems.includes(element)) {
            resultArray.push(element)
        }
    }

    return resultArray;
}

module.exports = {
    difference
}