import {
  Fibonacci,
  FibonacciLoopImpl,
  FibonacciRecursiveImpl,
} from '@src/examples/tests/fibonacci'

export const fibonacciTest = (name: string, fibonacci: Fibonacci) =>
  describe(`fibonacci test using implementation ${name}"`, () => {
    it('should yield 0 for index 0', () => {
      // given
      const index = 0

      // when
      const actual = fibonacci.calculate(index)

      // then
      expect(actual).toBe(0)
    })

    test.each`
      input        | expected
      ${null}      | ${'index must not be null'}
      ${undefined} | ${'index must not be undefined'}
      ${-1}        | ${'index must not be negative'}
      ${47}        | ${'index must not be larger than 46'}
      ${NaN}       | ${'index must not be NaN'}
    `(
      'should throw error with message $expected for input $input',
      ({input, expected}) => {
        const action = () => fibonacci.calculate(input)
        expect(action).toThrow(new Error(expected))
      },
    )

    test.each`
      index | expected   | reason
      ${0}  | ${0}       | ${''}
      ${1}  | ${1}       | ${'Black'}
      ${2}  | ${1}       | ${'Then'}
      ${3}  | ${2}       | ${'White are'}
      ${4}  | ${3}       | ${'All I see'}
      ${5}  | ${5}       | ${'In my infancy'}
      ${6}  | ${8}       | ${'Red and yellow then came to be'}
      ${7}  | ${13}      | ${'As below so above and beyond I imagine'}
      ${19} | ${4_181}   | ${''}
      ${30} | ${832_040} | ${''}
    `('should yield $expected for index $index', ({index, expected}) => {
      const actual = fibonacci.calculate(index)
      expect(actual).toBe(expected)
    })
    //https://de.wikipedia.org/wiki/Lateralus_(Lied)#Mathematischer_Aufbau

    it.skip('should show which impl is slow af', () => {
      expect(fibonacci.calculate(46)).toBe(1_836_311_903)
    })

    it.each([
      {index: 0, expected: 0},
      {index: 1, expected: 1},
      {index: 2, expected: 1},
    ])('should yield $expected for index $index', ({index, expected}) => {
      const actual = fibonacci.calculate(index)
      expect(actual).toBe(expected)
    })

    const passParams = [
      {index: 0, expected: 0},
      {index: 1, expected: 1},
      {index: 2, expected: 1},
    ]

    it.each(passParams)(
      'should yield $expected for index $index (version 2)',
      ({index, expected}) => {
        const actual = fibonacci.calculate(index)
        expect(actual).toBe(expected)
      },
    )

    const getPassParams = () => [
      {index: 0, expected: 0},
      {index: 1, expected: 1},
      {index: 2, expected: 1},
    ]

    it.each(getPassParams())(
      'should yield $expected for index $index (version 3)',
      ({index, expected}) => {
        const actual = fibonacci.calculate(index)
        expect(actual).toBe(expected)
      },
    )
  })

describe('Fibonacci', () => {
  fibonacciTest('1st impl', new FibonacciRecursiveImpl())
  fibonacciTest('2nd impl', new FibonacciLoopImpl())
})
