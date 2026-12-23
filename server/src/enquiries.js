import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';

const text = (max) => z.string().trim().min(1, 'This field is required').max(max, `Use at most ${max} characters`);
const optional = (schema) => z.preprocess((value) => (typeof value === 'string' && value.trim() === '' ? undefined : value), schema.optional());
const whole = (min, max) =>
  z.preprocess(
    (value) => (value === '' || value == null ? undefined : Number(value)),
    z.number('Enter a number').int('Enter a whole number').min(min, `Enter ${min} or more`).max(max, `Enter ${max} or less`),
  );

const mobile = z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number');
const email = z.string().trim().max(150).pipe(z.email('Enter a valid email address'));

const franchiseSchema = z.object({
  organizationType: z.enum(['Proprietorship', 'Partnership', 'Society', 'Trust', 'Company', 'Other'], 'Select an organization type'),
  centerName: text(150),
  directorName: text(100),
  mobileNo: mobile,
  phoneNo: optional(z.string().trim().regex(/^[0-9 +-]{6,15}$/, 'Enter a valid phone number')),
  emailId: email,
  spaceSqFt: whole(1, 1000000),
  centerAddress: text(300),
  state: text(60),
  district: text(60),
  tehsil: optional(text(60)),
  pincode: z.string().trim().regex(/^[1-9]\d{5}$/, 'Enter a valid 6-digit pincode'),
  currentStudents: optional(whole(0, 100000)),
  establishmentYear: optional(whole(1900, 2099)),
});

const studentSchema = z.object({
  studentName: text(100),
  mobileNo: mobile,
  emailId: optional(email),
  course: optional(text(150)),
  state: text(60),
  district: text(60),
  city: optional(text(60)),
  address: optional(text(300)),
  message: optional(text(1000)),
});

// Each kind of enquiry: its checks, its table and the start of its reference number.
export const enquiryKinds = {
  franchise: { schema: franchiseSchema, table: 'franchise_enquiries', prefix: 'AICSM' },
  student: { schema: studentSchema, table: 'student_enquiries', prefix: 'STU' },
};

export const referenceFor = (prefix, id) => `${prefix}-${String(id).padStart(6, '0')}`;

const columnFor = (field) => field.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

export function enquiryRoutes(db, { schema, table, prefix }) {
  const fields = Object.keys(schema.shape);
  const insert = `
    INSERT INTO ${table} (${fields.map(columnFor).join(', ')})
    VALUES (${fields.map((_, index) => `$${index + 1}`).join(', ')})
    RETURNING id
  `;

  const router = Router();
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many attempts. Please try again after 15 minutes, or call 0744-2392007.' },
  });

  router.post('/', limiter, async (req, res) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = {};
      for (const issue of result.error.issues) errors[issue.path[0] ?? 'form'] ??= issue.message;
      return res.status(400).json({ message: 'Please correct the marked fields.', errors });
    }
    const { rows } = await db.query(insert, fields.map((field) => result.data[field] ?? null));
    return res.status(201).json({ reference: referenceFor(prefix, rows[0].id) });
  });

  return router;
}
