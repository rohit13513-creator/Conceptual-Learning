// What other students receive in place of an e-mail address: it must not contain the address, must be the same each
// time for the same student, must open again on the server, and must not be forgeable or usable with another key.
import assert from "node:assert/strict";
import { makeStudentRefs } from "../studentRef.js";

const refs = makeStudentRefs("test-secret-one");
const email = "someone.long.name@example.test";
const ref = refs.refOf(email);

assert.ok(!ref.toLowerCase().includes("someone") && !ref.includes("@") && !ref.includes("example"), "no part of the address is readable");
assert.match(ref, /^[A-Za-z0-9_-]+$/, "safe to put in a web address");
assert.equal(refs.refOf(email), ref, "same student, same reference");
assert.equal(refs.refOf("  Someone.Long.Name@Example.test "), ref, "capital letters and spaces do not matter");
assert.notEqual(refs.refOf("other@example.test"), ref);
assert.equal(refs.emailOf(ref), email, "the server can open it");

assert.equal(makeStudentRefs("another-secret").emailOf(ref), null, "another key cannot open it");
assert.equal(refs.emailOf(ref.slice(0, -2) + (ref.endsWith("AA") ? "BB" : "AA")), null, "a changed reference is refused");
assert.equal(refs.emailOf(email), null, "an e-mail address is not a reference");
assert.equal(refs.emailOf(""), null);
assert.equal(refs.emailOf("!!!"), null);
assert.equal(refs.emailOf("A".repeat(5000)), null);

console.log("student reference checks passed");
