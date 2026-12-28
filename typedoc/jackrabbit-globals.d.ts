// The global types of Jackrabbit that the declarations in dist use. TypeDoc runs the standard
// TypeScript, whose library doesn't have them. If the public modules come to use another one, add
// it here, as in the lib.es2020.d.ts of Jackrabbit.

interface Bits {
  _bits: true;
}

interface UInt<W extends number> extends Bits {
  signed: false;
  data: W;
}

interface Int<W extends number> extends Bits {
  signed: true;
  data: W;
}

type bit = UInt<1>;
type uint8 = UInt<8>;
type uint16 = UInt<16>;
type uint24 = UInt<24>;
type uint32 = UInt<32>;
