/** Random Forest inference. File format: see scripts/export-crop-model.py. */
export class Forest {
  private threshold: Float32Array
  private right: Uint16Array
  private feature: Int8Array
  private sizes: number[]

  constructor(buffer: ArrayBuffer, sizes: number[]) {
    const nodes = sizes.reduce((sum, size) => sum + size, 0)
    if (buffer.byteLength !== nodes * 7) throw new Error('Unexpected model file size')
    this.threshold = new Float32Array(buffer, 0, nodes)
    this.right = new Uint16Array(buffer, nodes * 4, nodes)
    this.feature = new Int8Array(buffer, nodes * 6, nodes)
    this.sizes = sizes
  }

  /** The class index each tree votes for. */
  votes(input: number[]): number[] {
    const x = Float32Array.from(input)
    let root = 0
    return this.sizes.map((size) => {
      let node = 0
      let feature = this.feature[root]
      while (feature >= 0) {
        node = x[feature] <= this.threshold[root + node] ? node + 1 : this.right[root + node]
        feature = this.feature[root + node]
      }
      root += size
      return -1 - feature
    })
  }
}
