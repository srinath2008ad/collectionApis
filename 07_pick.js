const pick = function (object, keys) {
    const resultObj = {};

    for (const key in object) {
        if (keys.includes(key)) {
            resultObj[key] = object[key]
        }
    }

    return resultObj;
}

module.exports = {
    pick
}