const { isSorted, cleanOpts } = require("../utils/SortUtils");

/**
 * Bozosort swaps two random elements until the array is sorted
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 */
module.exports = function bozoSort (array, opts = {}) {
  opts = cleanOpts(opts)

  while (!isSorted(array, opts.compareFn)) {
    const randIndex1 = Math.floor(opts.random() * array.length)
    const randIndex2 = Math.floor(opts.random() * array.length)
    ;[array[randIndex1], array[randIndex2]] = [array[randIndex2], array[randIndex1]]
  }
}