const badSort = require("./Bad");
const { cleanOpts } = require("../utils/SortUtils")

/**
 * Worst Sort is Bad Sort with a custom function that derives the
 *   recursion depth from `n`.
 * @template T
 * @type {import('../utils/SortUtils').Sort<T>}
 * @see https://arxiv.org/abs/1406.1077 (paper by Miguel A. Lerma)
 * @see https://web.archive.org/web/20130129060636/http://home.tiac.net/~cri_d/cri/2001/badsort.html
 */
module.exports = function worstSort (array, opts = {}) {
  opts = cleanOpts({f: n => n ** 2 }, opts)
  return badSort(array, cleanOpts({ k: opts.f(array.length) }, opts))
}

