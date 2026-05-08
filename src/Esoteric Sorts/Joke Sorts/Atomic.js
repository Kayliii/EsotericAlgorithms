/**
 * Atomic Sort sorts an array by setting all elements to be equal to the first element.
 * @template T
 * @type {import('../../utils/SortUtils').Sort<T>}
 */
module.exports = function atomicSort (array, opts = {}) {
  for (let i = 1; i < array.length; ++i) {
    array[i] = array[0]
  }
  return array
}