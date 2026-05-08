const { cleanOpts } = require("../utils/SortUtils")

/**
 * Bogobogosort shuffles the entire array until it's sorted, but worse
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 */
module.exports = function bogobogoSort (array, opts = {}) {
  opts = cleanOpts(opts)

  function isSorted () {
    if (array.length === 1) return true
    const copy = [...bogobogoSort(array.slice(0, -1)), ...array.slice(-1)]
    if (opts.compareFn(copy[copy.length - 1], copy[copy.length - 1]) > 0) return false
    for (let i = 0; i < array.length; ++i) {
      if (array[i] !== copy[i]) return false
    }
    return true
  }

  while (!isSorted()) {
    for (let i = 0; i < array.length; ++i) {
      const randIndex = Math.floor(opts.random() * array.length)
      ;[array[i], array[randIndex]] = [array[randIndex], array[i]]
    }
  }

  return array
}