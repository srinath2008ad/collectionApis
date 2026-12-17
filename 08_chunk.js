const chunk = function (items, size) {
    const resultArr = [];

    for (let index = 0; index < items.length; index++) {
        if (index % size === 0) {
            resultArr.push(items.slice(index, index + size));
        }
    }

    return resultArr
}

module.exports = {
    chunk
}