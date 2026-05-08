const { cleanOpts } = require('../utils/SearchUtils')

/**
 * Wander Search does a random walk until it reaches the goal. May fail to find
 *   a path on directed graphs.
 * @type {import('../utils/SearchUtils').Search}
 */
module.exports = function wanderSearch (opts = {}) {
  opts = cleanOpts(opts)

  let node = { vertex: opts.start, parent: null }
  while (node.vertex !== opts.end) {
    const neighbors = node.vertex.getNeighbors()
    if (neighbors.length === 0) return null
    node = { vertex: neighbors[Math.floor(opts.random() * neighbors.length)], parent: node }
  }
  return node
}