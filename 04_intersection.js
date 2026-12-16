const intersection = function (firstItems, secondItems) {
    const resultArray = [];

    for (const element of firstItems) {
        if (secondItems.includes(element) && !resultArray.includes(element)) {
            resultArray.push(element);
        }
    }

    return resultArray;
}

module.exports = {
    intersection
}