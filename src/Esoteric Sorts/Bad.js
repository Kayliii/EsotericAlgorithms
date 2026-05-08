const { fallbackSort, cleanOpts, getPermutations } = require('../utils/SortUtils')

/**
 * Bad Sort creates permutations of an array, orders the permutations, and
 *   returns the first permutation.
 * Also known as Multi-Level Sort
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 */
module.exports = function badSort (array, opts = {}) {
  opts = cleanOpts({ fallbackSort, k: 1 }, opts)
  if (opts.k === 0) return opts.fallbackSort(array, { compareFn: opts.compareFn })

  return badSort(getPermutations(array), { k: opts.k - 1, compareFn: (a, b) => {
    let i = 0
    let result
    do {
      result = opts.compareFn(a[i], b[i])
      i++
    } while (result === 0 && i < a.length)
    return result
  } })[0]
}