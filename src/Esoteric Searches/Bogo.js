const { cleanOpts } = require('../utils/SearchUtils')

/**
 * Bogosearch shuffles vertices until a valid path from start to end can be
 *   found within the list.
 * @type {import('../utils/SearchUtils').Search}
 */
module.exports = function bogoSearch (opts = {}) {
  opts = cleanOpts(opts)

  let vertexList = Array.from(opts.graph.getVertices())
  while (true) {
    let node = null 

    for (let i = 0; i < vertexList.length; ++i) {
      if (node === null && vertexList[i] !== opts.start) {
        continue
      } else if (node !== null && !node.vertex.hasNeighbor(vertexList[i])) {
        break
      }

      node = { vertex: vertexList[i], parent: node }
      if (vertexList[i] === opts.end) return node
    }

    for (let i = 0; i < vertexList.length; ++i) {
      const randIndex = Math.floor(opts.random() * vertexList.length)
      ;[vertexList[i], vertexList[randIndex]] = [vertexList[randIndex], vertexList[i]]
    }
  }
}