/**
 * @typedef {{
 *  graph: Graph,
 *  start: Graph.Vertex,
 *  end: Graph.Vertex,
 *  [key: string]: any
 * }} SearchOpts
 */

/**
 * @typedef {{
 *  vertex: Graph.Vertex,
 *  parent: PathNode | null
 * }} PathNode
 */

/**
 * @typedef {(opts: SearchOpts) => PathNode | null} Search
 */


class Graph {
  constructor () {
    this.vertices = new Set()
  }

  getVertices () { return this.vertices }
  newVertex (value = null) { 
    const vertex = new Graph.Vertex(value)
    this.vertices.add(vertex)
    return vertex
  }

  removeVertex (vertex) { this.vertices.delete(vertex) }
  getVertexValue (vertex) { return vertex.getValue() }
  setVertexValue (vertex, value) { vertex.setValue(value) }

  getNeighbors (vertex) { return vertex.getNeighbors() }

  hasEdge (a, b) { return a.hasNeighbor(b) }
  getEdge (a, b) { return vertex.getEdge(a, b)}
  setEdge (a, b, value = null, directed = false) {
    a.setNeighbor(b, value)
    if (!directed) b.setNeighbor(a, value)
  }
  removeEdge (a, b, directed = false) {
    a.removeNeighbor(b)
    if (!directed) b.removeNeighbor(a)
  }

  static Vertex = class {
    constructor (value) {
      this.value = value
      this.neighbors = new Map()
    }

    setNeighbor (neighbor, value) { this.neighbors.set(neighbor, value) }
    getEdge (neighbor) { return this.neighbors.get(neighbor) }
    hasNeighbor (neighbor) { return this.neighbors.has(neighbor) }
    removeNeighbor (neighbor) { this.neighbors.delete(neighbor) }
    setValue (value) { this.value = value }
    getValue () { return this.value }
    getNeighbors () { return Array.from(this.neighbors.keys()) }
  }
}

const defaultGraph = (function (rand = 0x3a452f, costLimit = 20) {
  const graph = new Graph()
  const vertices = Array.from({length: 5}).map((_, i) => Array.from({length: 5}).map((_, j) => graph.newVertex([i, j])))
  for (let i = 0; i < vertices.length; ++i) {
    for (let j = 0; j < vertices[i].length; ++j) {
      rand ^= rand << 13
      rand ^= rand >> 17
      rand ^= rand << 5
      if (i > 0) graph.setEdge(vertices[i][j], vertices[i - 1][j], Math.abs(rand) % costLimit)
      rand ^= rand << 13
      rand ^= rand >> 17
      rand ^= rand << 5
      if (j > 0) graph.setEdge(vertices[i][j], vertices[i][j - 1], Math.abs(rand) % costLimit)
    }
  }
  return graph
})()


/**
 * @type {SearchOpts<number>}
 */
const defaultOpts = {
  graph: defaultGraph,
  start: Array.from(defaultGraph.getVertices())[0],
  end: Array.from(defaultGraph.getVertices())[defaultGraph.getVertices().size - 1],
  random: Math.random
}

/**
 * @template T
 * @param  {...SearchOpts<T>} opts 
 * @returns {SearchOpts<T>}
 */
function cleanOpts (...opts) {
  return Object.assign({}, defaultOpts, ...opts)
}



module.exports = { defaultOpts, cleanOpts }