/**
 * @template T
 * @typedef {(a: T, b: T) => number} CompareFunc<T>
 */

/**
 * @template T
 * @typedef {{
 *  compareFn: CompareFunc<T>,
 *  random: () => number,
 *  dom: HTMLElement|undefined,
 *  [key: string]: any
 * }} SortOpts<T>
 */



/**
 * @template T
 * @typedef {(array: T[], opts: SortOpts<T>) => T[]} Sort<T>
 */

/**
 * @template T
 * @param {T[]} array 
 * @param {CompareFunc<T>} compareFn 
 * @returns {boolean} whether the array is sorted
 */
function isSorted (array, compareFn = (a, b) => a - b) {
  for (let i = 1; i < array.length; ++i) {
    if (compareFn(array[i - 1], array[i]) > 0) {
      return false
    }
  }

  return true
}

/**
 * @template T
 * @param {T[]} array 
 * @returns {T[][]} all the permutations of the provided array
 */
function getPermutations (array) {
  if (array.length === 0) return [[]];

  const result = [];
  for (let i = 0; i < array.length; i++) {
    const current = array[i];
    for (const subPermutation of getPermutations(array.slice(0, i).concat(array.slice(i + 1)))) {
      result.push([current, ...subPermutation]);
    }
  }
  return result;
}

/**
 * @type {Sort<any>}
 */
function fallbackSort (array, opts = {}) {
  return array.sort(cleanOpts(opts).compareFn)
}

/**
 * @type {SortOpts<number>}
 */
const defaultOpts = {
  compareFn: (a, b) => a - b,
  random: Math.random
}

/**
 * @template T
 * @param  {...SortOpts<T>} opts 
 * @returns {SortOpts<T>}
 */
function cleanOpts (...opts) {
  return Object.assign({}, defaultOpts, ...opts)
}

/**
 * @template T
 * @param {T[]} array 
 * @param {SortOpts} opts 
 * @param {Map<number, string>} colorMap - HTML/CSS colors for indices, or
 *  blank for white.
 */
/*async function visualize (array, opts, colorMap) {

}*/





module.exports = { isSorted, getPermutations, fallbackSort, defaultOpts, cleanOpts }