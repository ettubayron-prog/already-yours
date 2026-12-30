// Build or run as if it were another day. Used to prove that no date can break a deploy:
//   FAKE_NOW=2027-02-02T12:00:00-05:00 NODE_OPTIONS="--require $PWD/scripts/fake-date.cjs" npm run build
const at = process.env.FAKE_NOW;
if (at) {
  const Real = Date;
  const offset = Real.parse(at) - Real.now();
  if (Number.isNaN(offset)) throw new Error(`FAKE_NOW is not a date: ${at}`);
  const Fake = class Date extends Real {
    constructor(...args) {
      if (args.length) super(...args);
      else super(Real.now() + offset);
    }
    static now() {
      return Real.now() + offset;
    }
  };
  // Own properties: Next copies these when it wraps Date.
  Fake.parse = Real.parse;
  Fake.UTC = Real.UTC;
  globalThis.Date = Fake;
}
