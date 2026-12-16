const drop = function (items, count) {
    const resultArray = [];

    for (let index = count; index < items.length; index++) {
        resultArray.push(items[index]);
    }

    return resultArray
}

module.exports = {
    drop
}