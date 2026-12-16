const swap = (array, index) => {
    [array[index], array[index + 1]] = [array[index + 1], array[index]]
}

const insertionSort = (items, compareFn) => {
    const copyArr = [...items];

    for (let key = 0; key < copyArr.length - 1; key++) {
        let succ = key + 1;
        let comparingElement = succ - 1;

        while (succ > 0 && compareFn(copyArr[comparingElement], copyArr[succ])) {
            swap(copyArr, comparingElement);

            succ = comparingElement;
            comparingElement = succ - 1;
        }
    }

    return copyArr;
}

const getCompareFn = (direction, selectValue) => {
    if (direction === "desc") {
        return (left, right) => selectValue(right) > selectValue(left)
    }
    else if (direction === "asc") {
        return (left, right) => selectValue(left) > selectValue(right)
    }
}

const orderBy = function (items, selectValue, direction) {
    const compareFn = getCompareFn(direction, selectValue)

    return insertionSort(items, compareFn)

}

// console.log(orderBy(["ant", "elephant", "cat"], word => word.length, "desc"));

module.exports = {
    orderBy
}