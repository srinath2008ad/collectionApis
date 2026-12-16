const partitionBy = function (items, selectKey) {
    const result = [[items[0]]];
    let previousResult = selectKey(items[0]);

    for (let index = 1; index < items.length; index++) {
        const lastArray = result.at(-1);
        const currentResult = selectKey(items[index]);

        if (currentResult === previousResult) {
            lastArray.push(items[index])
        }
        else {
            result.push([items[index]])
        }

        previousResult = currentResult;
    }

    return result
}

console.log(partitionBy([1, 3, 2, 4, 5], n => n % 2))