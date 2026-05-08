const { cleanOpts } = require("../utils/SortUtils")

/**
 * I Can't Believe It Can Sort appears to do everything wrong yet somehow
 *   gets it right.
 * Time complexity is `O(n^2)` in all cases.
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 * @see https://arxiv.org/abs/2110.01111 (paper by Stanley P. Y. Fung)
 * 
 */
module.exports = function iCantBelieveItCanSort (array, opts = {}) {
  opts = cleanOpts(opts)

  for (let i = 0; i < array.length; ++i) {
    for (let j = 0; j < array.length; ++j) {
      if (opts.compareFn(array[i], array[j]) < 0) {
        [array[i], array[j]] = [array[j], array[i]]
      }
    }
  }

  return array
}