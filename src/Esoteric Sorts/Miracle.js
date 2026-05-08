const { isSorted, cleanOpts } = require("../utils/SortUtils")

/**
 * Miracle Sort sorts the array by checking it until it's sorted.
 * It straddles the line between an esoteric sort and a joke sort.
 * Also known as Single-Event Upset Sort.
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 */
module.exports = function miracleSort (array, opts = {}) {
  opts = cleanOpts(opts)
  while (true) {
    if (isSorted(array, opts.compareFn)) return array
  }
}