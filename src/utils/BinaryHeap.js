/**
 * A binary heap, ordered by the given compare function.
 * @template T
 */
module.exports = class BinaryHeap {
  /**
   * @param {import('./SortUtils').CompareFunc<T>} compareFn 
   */
  constructor (compareFn) {
    this.compareFn = compareFn
    this.heap = []
  }

  get size () {
    return this.heap.length
  }

  /**
   * @returns {T|undefined}
   */
  pop () {
    if (this.heap.length <= 1) return this.heap.pop()

    const root = this.heap[0]
    this.heap[0] = this.heap.pop()
    this.siftDown(0)
    return root
  }

  /**
   * @returns {T|undefined}
   */
  peek () {
    return this.heap[0]
  }

  /**
   * @param {T} value 
   */
  push (value) {
    this.heap.push(value)
    this.siftUp(this.heap.length - 1)
  }

  /**
   * @private
   * @param {number} index 
   */
  siftUp (index) {
    while (index > 0) {
      const parent = (index - 1) >> 1
      if (this.compareFn(this.heap[index], this.heap[parent]) >= 0) break
      ;[this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]]
      index = parent
    }
  }

  /**
   * @private
   * @param {number} index 
   */
  siftDown (index) {
    while (true) {
      const left = index * 2 + 1
      const right = index * 2 + 2
      let smallest = index

      if (left < this.heap.length && this.compareFn(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left
      }

      if (right < this.heap.length && this.compareFn(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right
      }

      if (smallest === index) break

      ;[this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]]
      index = smallest
    }
  }
}