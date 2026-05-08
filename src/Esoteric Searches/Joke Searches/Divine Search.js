const { cleanOpts } = require('../../utils/SearchUtils')

/**
 * DivineSearch knows where you actually want to go, and it's where you
 *   already are.
 * @type {import('../../utils/SearchUtils').Search}
 */
module.exports = function desireSearch (opts = {}) {
  opts = cleanOpts(opts)
  return { vertex: opts.start, parent: null}
}