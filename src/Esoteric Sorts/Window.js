const { isSorted, fallbackSort, cleanOpts } = require('../utils/SortUtils')

/**
 * Windowsort rotates the array until a randomly chosen window becomes sorted,
 *   and then undoes the last rotation while freezing the window in place.
 * Time complexity is empirically around `O(2.5^n)`, but I don't know how to
 *   analyze the actual time complexity because of the randomness involved.
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 */
module.exports = function windowSort (array, opts = {}) {
  opts = cleanOpts(opts)

  // Arrays of a length smaller than 2 are already sorted.
  if (array.length < 2) return array

  // This sort can get stuck on arrays of length 3 indefinitely, so it needs a fallback.
  if (array.length === 3) return fallbackSort(array)

  while (!isSorted(array, opts.compareFn)) {
    const [windowStart, windowEnd] = pickWindow(array, opts)
    let rotations = 0
    while (rotations < array.length) {
      if (isSorted(array.slice(windowStart, windowEnd), opts.compareFn)) {
        // Rotate backwards, excluding the window
        array
          .map((v, i, a) => {
            const result = {v, i_next: i}
            if (i >= windowStart && i < windowEnd) return result
            result.i_next--
            if (result.i_next < 0) result.i_next += a.length
            if (result.i_next >= windowStart && result.i_next < windowEnd) result.i_next -= (windowEnd - windowStart)
            if (result.i_next < 0) result.i_next += a.length
            return result
          })
          .forEach(({v, i_next}) => {
            array[i_next] = v
          })
        break
      } else {
        // Rotate forwards
        rotations++
        array.unshift(array.pop())
      }
    }
  }
  return array
}

function pickWindow (array, opts) {
  let indexStart = 0
  let indexEnd = 1
  while (isSorted(array.slice(indexStart, indexEnd), opts.compareFn)) {
    const indexA = Math.floor(opts.random() * (array.length + 1))
    const indexB = Math.floor(opts.random() * (array.length + 1))
    indexStart = Math.min(indexA, indexB)
    indexEnd = Math.max(indexA, indexB)
  }
  return [indexStart, indexEnd]
}