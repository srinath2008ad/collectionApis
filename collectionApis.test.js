const assert = require("node:assert");
const { describe, it } = require("node:test");
const { partitionBy } = require("./01_split_Array");
const { orderBy } = require("./02_sort");
const { difference } = require("./03_difference");
const { intersection } = require("./04_intersection");
const { drop } = require("./05_skip");
const { take } = require("./06_take");
const { pick } = require("./07_pick");
const { chunk } = require("./08_chunk");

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

describe("test difference", () => {
    it("should return array with two 1's", () => {
        assert.deepStrictEqual(difference([3, 1, 2, 1], [2, 3]), [1, 1]);
    })
    it("should return empty array", () => {
        assert.deepStrictEqual(difference([3, 1, 2, 1], [2, 3, 1]), []);
    })
})

describe("test intersection", () => {
    it("should return array with 3 and 2", () => {
        assert.deepStrictEqual(intersection([3, 1, 2, 1], [2, 3, 4]), [3, 2]);
    })
    it("should return empty array", () => {
        assert.deepStrictEqual(intersection([3, 1, 2, 1], [5, 6, 7]), []);
    })
})

describe("test drop", () => {
    it("should return array by skipping first two values", () => {
        assert.deepStrictEqual(drop([3, 1, 2, 1], 2), [2, 1]);
    })
    it("should return empty array", () => {
        assert.deepStrictEqual(drop([3, 1, 2, 1], 10), []);
    })
})

describe("test take", () => {
    it("should return array by of first two values", () => {
        assert.deepStrictEqual(take([3, 1, 2, 1], 2), [3, 1]);
    })
    it("should return array with all elements", () => {
        assert.deepStrictEqual(take([3, 1, 2, 1], 10), [3, 1, 2, 1]);
    })
    it("should return array with all elements", () => {
        assert.deepStrictEqual(take([3, 1, 2, 1], 4), [3, 1, 2, 1]);
    })
})

describe("test pick", () => {
    it("should return object of name and score", () => {
        assert.deepStrictEqual(pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]), { name: "Asha", score: 0 });
    })
    it("should return empty Object", () => {
        assert.deepStrictEqual(pick({ name: "Asha", score: 0, team: "Blue" }, ["city"]), {});
    })
})

describe("test chunk", () => {
    it("should return with chunks of 2", () => {
        assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
    })
    it("should return with chunks of 3", () => {
        assert.deepStrictEqual(chunk([1, 2, 3, 4, 5, 6], 3), [[1, 2, 3], [4, 5, 6]]);
    })
})