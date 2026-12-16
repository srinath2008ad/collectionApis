const assert = require("node:assert");
const { describe, it } = require("node:test");
const { partitionBy } = require("./01_split_Array");
const { orderBy } = require("./02_sort");

describe("test partitionBy", () => {
    it("should split array based on selector result", () => {
        assert.deepStrictEqual(partitionBy([1, 3, 2, 4, 5], n => n % 2), [[1, 3], [2, 4], [5]]);
    })
    it("should return one nested array when all elements are same", () => {
        assert.deepStrictEqual(partitionBy([3, 3, 3, 3], n => n % 3), [[3, 3, 3, 3]]);
    })
})

describe("test orderBy", () => {
    it("should sort elements in ascending", () => {
        assert.deepStrictEqual(orderBy(["ant", "elephant", "cat"], word => word.length, "desc"), ["elephant", "ant", "cat"]);
    })
    it("should sort elements in descending", () => {
        assert.deepStrictEqual(orderBy(["ant", "elephant", "cat"], word => word.length, "asc"), ['ant', 'cat', 'elephant']);
    })
})