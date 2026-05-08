const { isSorted, cleanOpts } = require('../utils/SortUtils')

/**
 * Bogosort shuffles the entire array until it's sorted
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 */
module.exports = function bogoSort (array, opts = {}) {
  opts = cleanOpts(opts)

  while (!isSorted(array, opts.compareFn)) {
    for (let i = 0; i < array.length; ++i) {
      const randIndex = Math.floor(opts.random() * array.length)
      ;[array[i], array[randIndex]] = [array[randIndex], array[i]]
    }
  }
}