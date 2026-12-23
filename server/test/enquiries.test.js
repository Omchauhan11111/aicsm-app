import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.js';
import { openDatabase } from '../src/db.js';

const valid = {
  organizationType: 'Trust', centerName: 'Test Center', directorName: 'Test Person', mobileNo: '9876543210',
  phoneNo: '', emailId: 'test@example.com', spaceSqFt: '800', centerAddress: '1 Test Road', state: 'Rajasthan',
  district: 'Kota', tehsil: '', pincode: '324007', currentStudents: '', establishmentYear: '2020',
};
let db, server, url;

before(async () => {
  // Set TEST_DATABASE_URL to run the same tests on a real PostgreSQL server.
  db = await openDatabase({ url: process.env.TEST_DATABASE_URL ?? '', dataDir: 'memory://' });
  server = createApp(db).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://localhost:${server.address().port}/api/franchise-enquiries`;
});
after(async () => { server.close(); await db.close(); });

const send = (body) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });

test('saves a valid enquiry', async () => {
  const response = await send(valid);
  assert.equal(response.status, 201);
  const { reference } = await response.json();
  assert.match(reference, /^AICSM-\d{6}$/);
  const { rows } = await db.query('SELECT * FROM franchise_enquiries WHERE id = $1', [Number(reference.slice(6))]);
  assert.equal(rows[0].center_name, 'Test Center');
  assert.equal(rows[0].space_sq_ft, 800);
  assert.equal(rows[0].establishment_year, 2020);
  assert.equal(rows[0].current_students, null);
  assert.equal(rows[0].tehsil, null);
});

test('rejects wrong values with a message for each field', async () => {
  const response = await send({ ...valid, mobileNo: '123', pincode: '', spaceSqFt: '', emailId: 'x', state: '   ' });
  assert.equal(response.status, 400);
  const { errors } = await response.json();
  assert.deepEqual(Object.keys(errors).sort(), ['emailId', 'mobileNo', 'pincode', 'spaceSqFt', 'state']);
});

test('saves a student enquiry and checks its fields', async () => {
  const studentUrl = url.replace('franchise', 'student');
  const post = (body) => fetch(studentUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const student = { studentName: 'Test Student', mobileNo: '9876543210', emailId: '', course: 'Diploma in Yoga', state: 'Rajasthan', district: 'Kota', message: '' };
  const response = await post(student);
  assert.equal(response.status, 201);
  assert.match((await response.json()).reference, /^STU-\d{6}$/);
  const { rows } = await db.query('SELECT * FROM student_enquiries ORDER BY id DESC LIMIT 1');
  assert.equal(rows[0].course, 'Diploma in Yoga');
  assert.equal(rows[0].email_id, null);
  const wrong = await post({ ...student, mobileNo: '12', emailId: 'x', district: '' });
  assert.deepEqual(Object.keys((await wrong.json()).errors).sort(), ['district', 'emailId', 'mobileNo']);
});

test('rejects broken JSON and an empty body', async () => {
  assert.equal((await send('{bad')).status, 400);
  assert.equal((await send({})).status, 400);
});

test('blocks too many attempts', async () => {
  let last;
  for (let i = 0; i < 11; i += 1) last = await send({});
  assert.equal(last.status, 429);
});
