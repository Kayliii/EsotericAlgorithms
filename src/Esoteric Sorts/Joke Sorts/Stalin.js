const { cleanOpts } = require('../../utils/SortUtils')

/**
 * Stalin Sort sorts an array by removing any nonconforming elements.
 * @template T
 * @type {import('../../utils/SortUtils').Sort<T>}
 */
module.exports = function stalinSort (array, opts = {}) {
  opts = cleanOpts(opts)

  let i = 0
  while (i < array.length) {
    if (i !== 0 && opts.compareFn(array[i - 1], array[i]) > 0) {
      array.splice(i, 1)
    } else {
      i += 1;
    }
  }
  return array
}