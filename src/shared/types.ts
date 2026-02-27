import z from "zod";

export const CountySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
});

export const UserSchema = z.object({
  id: z.string(),
  county_id: z.string(),
  name: z.string(),
  email: z.string().email().optional(),
  role: z.enum(["admin", "officer", "citizen"]),
  trust_points: z.number().int().default(0),
});

export const PermitSchema = z.object({
  id: z.string(),
  county_id: z.string(),
  business_name: z.string(),
  owner_name: z.string(),
  owner_phone: z.string(),
  type: z.enum(["yearly", "monthly", "weekly", "daily"]),
  status: z.enum(["active", "expired", "pending"]).default("pending"),
  expiry_date: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const VehicleSchema = z.object({
  id: z.string(),
  county_id: z.string(),
  plate_number: z.string(),
  sacco_name: z.string(),
  owner_phone: z.string(),
  levy_type: z.enum(["daily", "monthly", "seasonal"]),
  last_payment_date: z.string().optional(),
  expiry_date: z.string().optional(),
});

export const WasteReportSchema = z.object({
  id: z.string(),
  county_id: z.string(),
  reporter_id: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  description: z.string().optional(),
  image_url: z.string().optional(),
  status: z.enum(["pending", "assigned", "cleared"]).default("pending"),
  assigned_to: z.string().optional(),
});

export const EnforcementActionSchema = z.object({
  id: z.string(),
  county_id: z.string(),
  officer_id: z.string(),
  type: z.string(),
  description: z.string().optional(),
  fine_amount: z.number(),
  status: z.enum(["unpaid", "paid", "disputed"]).default("unpaid"),
  evidence_url: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type County = z.infer<typeof CountySchema>;
export type User = z.infer<typeof UserSchema>;
export type Permit = z.infer<typeof PermitSchema>;
export type Vehicle = z.infer<typeof VehicleSchema>;
export type WasteReport = z.infer<typeof WasteReportSchema>;
export type EnforcementAction = z.infer<typeof EnforcementActionSchema>;
