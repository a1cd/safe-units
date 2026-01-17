import {
    Digit,
    DigitNumber,
    FromDigitNumber,
    MakeDigitNumber,
    Num,
    ToDigitNumber,
} from "hotscript/dist/internals/numbers/impl/utils";
import { N, S, Call } from "hotscript";
import { Divide } from "ts-arithmetic";
import {} from "type-fest";
import { CompareDigitNumbers } from "hotscript/dist/internals/numbers/impl/compare";
import { DivDigitNumbers, ModDigitNumbers } from "hotscript/dist/internals/numbers/impl/division";
import { MulDigitNumbers } from "hotscript/dist/internals/numbers/impl/multiply";
import { Unit } from "./unitTypeArithmetic";
import * as test from "node:test";
import {Equal, Expect} from "../../test/utils";

interface Fraction {
    numerator: DigitNumber;
    denominator: DigitNumber;
}

export type GetNumeratorDigits<Frac extends Fraction> = Frac["numerator"];
export type GetDenominatorDigits<Frac extends Fraction> = Frac["denominator"];

export type GetNumerator<Frac extends Fraction> =
    Call<S.ToNumber, FromDigitNumber<GetNumeratorDigits<Frac>>> extends number
        ? Call<S.ToNumber, FromDigitNumber<GetNumeratorDigits<Frac>>>
        : never;
export type GetDenominator<Frac extends Fraction> =
    Call<S.ToNumber, FromDigitNumber<Frac["denominator"]>> extends number
        ? Call<S.ToNumber, FromDigitNumber<Frac["denominator"]>>
        : never;

export type PrivateMakeFractionFromDigitNumbers<
    Numerator extends DigitNumber,
    Denominator extends DigitNumber,
> = Readonly<{
    numerator: Numerator;
    denominator: Denominator;
}>;
export type MakeFractionFromDigitNumbers<
    Numerator extends DigitNumber,
    Denominator extends DigitNumber,
> = SimplifyFraction<PrivateMakeFractionFromDigitNumbers<Numerator, Denominator>>;

export type NewDigitNumber<Num extends number> = ToDigitNumber<Call<S.ToString, Num>>;

export type MakeFraction<Numerator extends number, Denominator extends number> = MakeFractionFromDigitNumbers<
    NewDigitNumber<Numerator>,
    NewDigitNumber<Denominator>
>;
type GCD<A extends DigitNumber, B extends DigitNumber> =
    CompareDigitNumbers<A, ToDigitNumber<"0">> extends 0 ? A : GCD<B, ModDigitNumbers<A, B>>;

export type NegateDigitNumbers<Num extends DigitNumber> = MulDigitNumbers<Num, NewDigitNumber<-1>>;

type SimplifyFractionStep3<Numerator extends DigitNumber, Denomerator extends DigitNumber> =
    CompareDigitNumbers<Denomerator, NewDigitNumber<0>> extends -1
        ? PrivateMakeFractionFromDigitNumbers<NegateDigitNumbers<Numerator>, NegateDigitNumbers<Denomerator>>
        : PrivateMakeFractionFromDigitNumbers<Numerator, Denomerator>;
type SimplifyFractionStep2<Frac extends Fraction, CommonDenom extends DigitNumber> = SimplifyFractionStep3<
    DivDigitNumbers<GetNumeratorDigits<Frac>, CommonDenom>,
    DivDigitNumbers<GetDenominatorDigits<Frac>, CommonDenom>
>;
export type SimplifyFraction<Frac extends Fraction> =
    CompareDigitNumbers<
        MulDigitNumbers<GetNumeratorDigits<Frac>, GetDenominatorDigits<Frac>>,
        NewDigitNumber<0>
    > extends 0
        ? never
        : SimplifyFractionStep2<Frac, GCD<GetNumeratorDigits<Frac>, GetDenominatorDigits<Frac>>>;

export type ToNumber<Frac extends Fraction> = Divide<GetNumerator<Frac>, GetDenominator<Frac>>;

type Expand<T> = T extends infer O ? { [K in keyof O]: O[K] } : never;
type ExpandRecursively<T, Depth extends number = 100> = Depth extends 0 ? T : T extends object
    ? T extends infer O
        ? { [K in keyof O]: ExpandRecursively<O[K], Call<N.Sub<Depth, 1>>> }
        : never
    : T;

let k: Expand<NewDigitNumber<-14>>;
interface TestCase<A, B> {
    expects: A;
    actual: B;
}
type Case<A, B> = Readonly<Expand<{
    expects: A;
    actual: B;
}>>
type Tests = {
    Digit: [
        Case<NewDigitNumber<-14>, { sign: '-', num: [1, 4] }>,
        Case<NewDigitNumber<14>, { sign: '', num: [1, 4] }>
    ],
    Fraction: [
        Case<
            PrivateMakeFractionFromDigitNumbers<NewDigitNumber<3>, NewDigitNumber<8>>,
            {
                numerator: { sign: '', num: [3]},
                denominator: { sign: '', num: [8]}
            }
        >
    ]
}
type AssertTests<>

type Repeat<Count extends number, Value> = Count extends 0 ? [] : [...Repeat<Call<N.Sub<Count, 1>>, Value>, Value]
let k: Tests = undefined as unknown as { [k in keyof Tests] : Repeat<Tests[k]['length'], true> };
type test185 = PrivateMakeFractionFromDigitNumbers<NewDigitNumber<3>, NewDigitNumber<8>>;
type test184 = SimplifyFraction<test185>;
type test186 = NewDigitNumber<3>;
type test187 = Call<S.ToString, 3>;

let testFraction1: Expand<test184>['numerator'] = undefined;
let testFraction2: test185 = undefined;
let testFraction3: test186;
let testFraction4: test187;
let testToNum: ToNumber<typeof testFraction>;
let test2: Call<S.ToNumber, FromDigitNumber<ToDigitNumber<Call<S.ToString, 3>>>>;
let test3: Call<S.ToString, 0>;

type Identity<U> = Readonly<{
    [K in keyof U]: U[K];
}>;

type out = Readonly<{ numerator: DivDigitNumbers<{ sign: ""; num: [3]; }, ModDigitNumbers<ModDigitNumbers<{ sign: ""; num: [8]; }, ModDigitNumbers<{ sign: ""; num: [3]; }, { sign: ""; num: [8]; }>>, ModDigitNumbers<ModDigitNumbers<{ sign: ""; num: [...]; }, { ...; }>, ModDigitNumbers<...>>>>; denominator: DivDigitNumbers<...>;...
