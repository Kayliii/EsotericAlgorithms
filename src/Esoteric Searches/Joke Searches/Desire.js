const { cleanOpts } = require('../../utils/SearchUtils')

/**
 * DesireSearch creates an edge between the start and end node.
 * @type {import('../../utils/SearchUtils').Search}
 */
module.exports = function desireSearch (opts = {}) {
  opts = cleanOpts(opts)
  if (!opts.start.hasNeighbor(opts.end)) opts.graph.setEdge(opts.start, opts.end, 0)
  return { vertex: opts.end, parent: { vertex: opts.start, parent: null}}
}