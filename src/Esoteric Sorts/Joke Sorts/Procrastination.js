const { cleanOpts } = require('../../utils/SortUtils')
const { BinaryHeap } = require('../../utils/BinaryHeap')

/**
 * Procrastination Sort defers sorting until the item is needed, and then
 *   sorts that item (and that item only) into its proper place, accidentally
 *   undoing previous work along the way.
 * @template T
 * @type {import('../../utils/SortUtils').Sort<T>}
 */
module.exports = function procrastinationSort (array, opts) {
  opts = cleanOpts(opts)

  return new Proxy(array, {
    get(target, i, receiver) {
      if (i && i < target.length && i >= 0) {
        //Select correct element
        const heap = new BinaryHeap((a, b) => opts.compareFn(a, b) < 0)

        for (let index in target) {
          const element = target[index]
          if (heap.size < target.length - i) {
            target[index] = heap
            heap.push(element)
          } else if (opts.compareFn(element, heap.peek()) >= 0) {
            target[index] = heap.pop()
            heap.push(element)
          }
        }

        while (heap.size > 0) {
          target[heap.size - 1] = heap.pop()
        }
        
        ;[target[i], target[target.length - i - 1]] = [target[target.length - i - 1], target[i]]
      }
      return target[i]
    }
  })
}
