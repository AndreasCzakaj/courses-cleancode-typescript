export interface Fibonacci {
  calculate(index: number): number
}

abstract class FibonacciBase implements Fibonacci {
  calculate(index: number): number {
    this.checkInput(index)

    if (index < 2) {
      return index
    }
    return this.calculateImpl(index)
  }

  abstract calculateImpl(index: number): number

  checkInput(index: number) {
    if (index === undefined) {
      throw new Error('index must not be undefined')
    }
    if (index === null) {
      throw new Error('index must not be null')
    }
    if (isNaN(index)) {
      throw new Error('index must not be NaN')
    }
    if (index < 0) {
      throw new Error('index must not be negative')
    }
    if (index > 46) {
      throw new Error('index must not be larger than 46')
    }
  }
}

export class FibonacciRecursiveImpl extends FibonacciBase implements Fibonacci {
  calculateImpl(index: number): number {
    return this.calculate(index - 1) + this.calculate(index - 2)
  }
}

export class FibonacciLoopImpl extends FibonacciBase implements Fibonacci {
  calculateImpl(index: number): number {
    let out = 1
    for (let i = 2, n2 = 0, n1 = 1; i <= index; i++) {
      out = n1 + n2
      n2 = n1
      n1 = out
    }
    return out
  }
}
