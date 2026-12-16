const take = function (items, count) {
    if (count >= items.length) {
        return items
    }

    const result = [];

    for (let index = 0; index < count; index++) {
        result.push(items[index])
    }

    return result
}

module.exports = {
    take
}