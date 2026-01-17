import { Add, Eq, Multiply, Negate, Subtract } from "ts-arithmetic";
import { IsEqual } from "type-fest";
import {F, N, S, Call} from "hotscript";
import {ToDigitNumber} from "hotscript/dist/internals/numbers/impl/utils";

export type Negative<N extends number> = N.Negate<N>;

export type MultiplyIntegers<Left extends number, Right extends number> = N.Mul<Left, Right>;
export type AddIntegers<Left extends number, Right extends number> = N.Add<Left, Right>;

export type SubtractIntegers<Left extends number, Right extends number> = N.Sub<Left, Right>;

export type AddIntegersSpecial<Left extends number, Right extends number> =
    N.Equal<Left, Right> extends 1 ? N.Sub<Left, 2> : N.Add<Left, Right>;

export type AddSameInt<Same extends number> = AddIntegersSpecial<Same, Same>;
export type LiteralNumber<N extends number> = number extends N ? never : N;
function k<N extends number, K extends LiteralNumber<N>>(k: K) {
    return k as unknown as AddSameInt<K> satisfies Multiply<K, 2>;
}

export type IsEq<X extends number, Y extends number> = IsEqual<Eq<X, Y>, 1>;
