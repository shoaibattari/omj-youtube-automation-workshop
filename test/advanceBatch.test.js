import assert from "assert";
import { advanceBatchData } from "../src/app/data/advanceBatchData.js";

console.log("=== RUNNING ADVANCE BATCH 2 TESTS ===");

// Test 1: Count and ID range
assert.strictEqual(advanceBatchData.length, 108, "Should have 108 advance students (107 registered + 1 dummy)");
assert.strictEqual(advanceBatchData[0].studentId, "b2-adv-2001", "First student ID must be b2-adv-2001");
assert.strictEqual(advanceBatchData[63].studentId, "b2-adv-2064", "64th student ID must be b2-adv-2064");
assert.strictEqual(advanceBatchData[64].studentId, "b2-adv-2065", "65th student ID must be b2-adv-2065");
assert.strictEqual(advanceBatchData[80].studentId, "b2-adv-2081", "81st student ID must be b2-adv-2081");
assert.strictEqual(advanceBatchData[81].studentId, "b2-adv-2082", "82nd student ID must be b2-adv-2082");
assert.strictEqual(advanceBatchData[88].studentId, "b2-adv-2089", "89th student ID must be b2-adv-2089");
assert.strictEqual(advanceBatchData[89].studentId, "b2-adv-2090", "90th student ID must be b2-adv-2090");
assert.strictEqual(advanceBatchData[90].studentId, "b2-adv-2091", "91st student ID must be b2-adv-2091");
assert.strictEqual(advanceBatchData[91].studentId, "b2-adv-2092", "92nd student ID must be b2-adv-2092");
assert.strictEqual(advanceBatchData[92].studentId, "b2-adv-2093", "93rd student ID must be b2-adv-2093");
assert.strictEqual(advanceBatchData[93].studentId, "b2-adv-2094", "94th student ID must be b2-adv-2094");
assert.strictEqual(advanceBatchData[94].studentId, "b2-adv-2095", "95th student ID must be b2-adv-2095");
assert.strictEqual(advanceBatchData[95].studentId, "b2-adv-2096", "96th student ID must be b2-adv-2096");
assert.strictEqual(advanceBatchData[96].studentId, "b2-adv-2097", "97th student ID must be b2-adv-2097");
assert.strictEqual(advanceBatchData[97].studentId, "b2-adv-2098", "98th student ID must be b2-adv-2098");
assert.strictEqual(advanceBatchData[98].studentId, "b2-adv-2099", "99th student ID must be b2-adv-2099");
assert.strictEqual(advanceBatchData[99].studentId, "b2-adv-2100", "100th student ID must be b2-adv-2100");
assert.strictEqual(advanceBatchData[100].studentId, "b2-adv-2101", "101st student ID must be b2-adv-2101");
assert.strictEqual(advanceBatchData[101].studentId, "b2-adv-2102", "102nd student ID must be b2-adv-2102");
assert.strictEqual(advanceBatchData[102].studentId, "b2-adv-2103", "103rd student ID must be b2-adv-2103");
assert.strictEqual(advanceBatchData[103].studentId, "b2-adv-2104", "104th student ID must be b2-adv-2104");
assert.strictEqual(advanceBatchData[104].studentId, "b2-adv-2105", "105th student ID must be b2-adv-2105");
assert.strictEqual(advanceBatchData[105].studentId, "b2-adv-2106", "106th student ID must be b2-adv-2106");
assert.strictEqual(advanceBatchData[106].studentId, "b2-adv-2107", "107th student ID must be b2-adv-2107");
assert.strictEqual(advanceBatchData[107].studentId, "b2-adv-2999", "Dummy student ID must be b2-adv-2999");
console.log("✓ Test 1: Student count (108) and sequential IDs passed");

// Test 2: Field integrity
advanceBatchData.forEach((student, idx) => {
  assert.ok(student.studentId, `Student ${idx} must have studentId`);
  assert.ok(student.fullName, `Student ${idx} must have fullName`);
  assert.ok(student.fatherName, `Student ${idx} must have fatherName`);
  assert.ok(student.mode, `Student ${idx} must have mode`);
  assert.strictEqual(student.course, "Advance Tactics of YouTube Automation");
  assert.strictEqual(student.batch, "Batch 2 Advance");
});
console.log("✓ Test 2: All 108 students have full names, father names, study mode, course & batch passed");

// Test 3: Phone search normalization
function normalizePhone(phone) {
  if (!phone) return "";
  let cleaned = phone.toString().replace(/\D/g, "");
  if (cleaned.startsWith("92")) cleaned = cleaned.slice(2);
  if (cleaned.startsWith("0")) cleaned = cleaned.slice(1);
  return cleaned;
}

const testPhones = [
  { input: "03222499278", expectedId: "b2-adv-2001", expectedName: "Muhammad Huzaifa Ali" },
  { input: "+92 322 2294897", expectedId: "b2-adv-2002", expectedName: "M.Hanzala vayani" },
  { input: "0319-8644606", expectedId: "b2-adv-2003", expectedName: "AHMED SHAHID" },
  { input: "03222644606", expectedId: "b2-adv-2004", expectedName: "HAMNA SHAHID" },
  { input: "03080296299", expectedId: "b2-adv-2057", expectedName: "Hanifa Sajjad" },
  { input: "03313652530", expectedId: "b2-adv-2064", expectedName: "Sidra Ghaziani" },
  { input: "03012060457", expectedId: "b2-adv-2065", expectedName: "Irfan Nisar Gaba" },
  { input: "03232523258", expectedId: "b2-adv-2066", expectedName: "M. Bilal Panjwani" },
  { input: "03333737586", expectedId: "b2-adv-2067", expectedName: "Misbah Ahmed" },
  { input: "03422002587", expectedId: "b2-adv-2081", expectedName: "Ammara Dawood" },
  { input: "03302883555", expectedId: "b2-adv-2082", expectedName: "Uroosa Naz" },
  { input: "03162826995", expectedId: "b2-adv-2083", expectedName: "Shumama M. Hussain" },
  { input: "03092046052", expectedId: "b2-adv-2084", expectedName: "Ismail Vayani" },
  { input: "03242183323", expectedId: "b2-adv-2085", expectedName: "Muhammad Bin Furqan" },
  { input: "03121242131", expectedId: "b2-adv-2086", expectedName: "Anas Farooq" },
  { input: "03118303843", expectedId: "b2-adv-2087", expectedName: "Abdul Rauf" },
  { input: "03292183050", expectedId: "b2-adv-2088", expectedName: "Musfira Shahid" },
  { input: "03150249839", expectedId: "b2-adv-2089", expectedName: "Hina Arshad" },
  { input: "03018224754", expectedId: "b2-adv-2090", expectedName: "Muhammad Ayaz Vayani" },
  { input: "03131101830", expectedId: "b2-adv-2091", expectedName: "MUHAMMAD DANIYAL" },
  { input: "03442302331", expectedId: "b2-adv-2092", expectedName: "ishaq afridi" },
  { input: "03328264045", expectedId: "b2-adv-2093", expectedName: "Misbah" },
  { input: "03131033917", expectedId: "b2-adv-2094", expectedName: "Ameen Ghaziani" },
  { input: "03212585950", expectedId: "b2-adv-2095", expectedName: "Faisal Gauba" },
  { input: "03242299975", expectedId: "b2-adv-2096", expectedName: "Shumail" },
  { input: "03302020241", expectedId: "b2-adv-2097", expectedName: "Shumaila noman lakhani" },
  { input: "03181213870", expectedId: "b2-adv-2098", expectedName: "Mantasha Rizwan" },
  { input: "03122722358", expectedId: "b2-adv-2099", expectedName: "Muhammad Moosa" },
  { input: "03337242412", expectedId: "b2-adv-2100", expectedName: "Bushra Arif" },
  { input: "03002602244", expectedId: "b2-adv-2101", expectedName: "Samina Punjwani" },
  { input: "03072526281", expectedId: "b2-adv-2102", expectedName: "Asif Raza" },
  { input: "03108825092", expectedId: "b2-adv-2103", expectedName: "Sehar Atif" },
  { input: "03701947014", expectedId: "b2-adv-2104", expectedName: "Muskan" },
  { input: "03142080708", expectedId: "b2-adv-2105", expectedName: "Mrs.Sadaf Siddique" },
  { input: "03212074771", expectedId: "b2-adv-2106", expectedName: "Alvina Adnan" },
  { input: "03392074771", expectedId: "b2-adv-2107", expectedName: "Ayesha Adnan" },
  { input: "03313416850", expectedId: "b2-adv-2999", expectedName: "Shoaib Memon" },
];

testPhones.forEach(({ input, expectedId, expectedName }) => {
  const norm = normalizePhone(input);
  const found = advanceBatchData.find(s => normalizePhone(s.whatsaapNumber || s.normalizedPhone) === norm);
  assert.ok(found, `Phone ${input} should be found`);
  assert.strictEqual(found.studentId, expectedId);
  assert.strictEqual(found.fullName, expectedName);
});
console.log("✓ Test 3: WhatsApp phone normalization and lookups passed");

// Test 4: ID and name lookup
const huzaifaById = advanceBatchData.find(s => s.studentId === "b2-adv-2001");
assert.ok(huzaifaById);
assert.strictEqual(huzaifaById.fullName, "Muhammad Huzaifa Ali");

const alvina = advanceBatchData.find(s => s.studentId === "b2-adv-2106");
assert.ok(alvina);
assert.strictEqual(alvina.fullName, "Alvina Adnan");

const ayesha = advanceBatchData.find(s => s.studentId === "b2-adv-2107");
assert.ok(ayesha);
assert.strictEqual(ayesha.fullName, "Ayesha Adnan");

const lastStudent = advanceBatchData.find(s => s.studentId === "b2-adv-2999");
assert.ok(lastStudent);
assert.strictEqual(lastStudent.fullName, "Shoaib Memon");
console.log("✓ Test 4: Student ID lookups passed");

console.log("\n=========================================");
console.log("ALL ADVANCE BATCH 2 TESTS PASSED!");
console.log("=========================================");
