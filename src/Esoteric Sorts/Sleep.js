/**
 * Sleep Sort is a non-comparison sort that only sorts positive integers.
 *   It does so by scheduling values with themselves as the duration and adding
 *   them back in order.
 * @type {import('../utils/SortUtils').Sort<number>}
 */
module.exports = async function sleepSort (array, opts = {}) {
  const newArray = []
  await Promise.all(array.map(item => 
    new Promise(resolve => setTimeout(() => {
      newArray.push(item)
      resolve()
    }, item))
  ))
  return newArray
}