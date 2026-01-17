import { AddIntegers, MultiplyIntegers } from "./exponentTypeArithmetic";
import { And } from "type-fest";
import { Equal, Expect } from "../../test/utils";

export type Unit<Basis> = Readonly<Record<keyof Basis, number>>;

export type DimensionlessUnit<Basis> = Record<keyof Basis, 0>;

export type DimensionUnit<Basis, Dim extends keyof Basis> = Identity<{
    [Dimension in keyof Basis]: Dim extends Dimension ? 1 : 0;
}>;

export type SimpleMultiplyUnits<Basis, Left extends Unit<Basis>, Right extends Unit<Basis>> = Identity<{
    [Dimension in keyof Basis]: AddIntegers<Left[Dimension], Right[Dimension]>;
}>;

export type MultiplyUnits<Basis, Left extends Unit<Basis>, Right extends Unit<Basis>> = [Left] extends [Right]
    ? [Right] extends [Left]
        ? PowerUnits<Basis, Left, 2>
        : SimpleMultiplyUnits<Basis, Left, Right>
    : SimpleMultiplyUnits<Basis, Left, Right>;

type thing<Basis, U1 extends Unit<Basis>> = Expect<
    And<
        Equal<MultiplyUnits<Basis, U1, U1>, PowerUnits<Basis, U1, 2>>,
        Equal<MultiplyUnits<Basis, U1, U1>, PowerUnits<Basis, U1, 2>>
    >
>;
// noinspection JSUnusedLocalSymbols
const test: thing<{ m: "meters"; k: "kays" }, { m: 2; k: 98 }> = true;
// noinspection JSUnusedLocalSymbols
type Thing2<Basis extends Record<string, unknown>, U extends Unit<Basis>> = Equal<
    MultiplyUnits<Basis, U, U>,
    SquareUnit<Basis, U>
>;

let test2: Thing2<{ m: string; k: string }, { m: number; k: number }>;
let test2: Expect<>;
function n<Basis, U extends Unit<Basis>>(unit: U) {
    const k = undefined as unknown as MultiplyUnits<Basis, U, U> satisfies SquareUnit<Basis, U>;
}

export type PowerUnits<Basis, Base extends Unit<Basis>, Power extends number> = Power extends 0 | 1
    ? Power extends 0
        ? Readonly<DimensionlessUnit<Basis>>
        : Base
    : Identity<{
          [Dimension in keyof Basis]: MultiplyIntegers<Base[Dimension], Power>;
      }>;

export type SquareUnit<Basis, U extends Unit<Basis>> = PowerUnits<Basis, U, 2>;

export type CubeUnit<Basis, U extends Unit<Basis>> = PowerUnits<Basis, U, 3>;

export type DivideUnits<Basis, Left extends Unit<Basis>, Right extends Unit<Basis>> = MultiplyUnits<
    Basis,
    Left,
    ReciprocalUnit<Basis, Right>
>;

export type ReciprocalUnit<Basis, U extends Unit<Basis>> = PowerUnits<Basis, U, -1>;

type Identity<U extends Unit<any>> = Readonly<{
    [K in keyof U]: U[K];
}>;
