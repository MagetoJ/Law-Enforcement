import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { PermitSchema, VehicleSchema, WasteReportSchema, EnforcementActionSchema } from "../shared/types";

type Env = {
  DB: D1Database;
};

type Variables = {
  countyId: string;
};

const app = new Hono<{ Bindings: Env; Variables: Variables }>();

app.use("*", cors());

// Multitenant Middleware
app.use("*", async (c, next) => {
  const countyId = c.req.header("x-county-id");
  if (!countyId && c.req.path !== "/counties") {
    return c.json({ error: "Missing x-county-id header" }, 401);
  }
  if (countyId) {
    c.set("countyId", countyId);
  }
  await next();
});

// Counties API
app.get("/counties", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT * FROM counties").all();
  return c.json(results);
});

// Permits API (including Micro-permits)
app.get("/permits", async (c) => {
  const countyId = c.get("countyId");
  const { results } = await c.env.DB.prepare("SELECT * FROM permits WHERE county_id = ?")
    .bind(countyId)
    .all();
  return c.json(results);
});

app.post("/permits", zValidator("json", PermitSchema.omit({ id: true, county_id: true })), async (c) => {
  const countyId = c.get("countyId");
  const data = c.req.valid("json");
  const id = crypto.randomUUID();
  
  await c.env.DB.prepare(
    "INSERT INTO permits (id, county_id, business_name, owner_name, owner_phone, type, status, expiry_date, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(id, countyId, data.business_name, data.owner_name, data.owner_phone, data.type, data.status, data.expiry_date, data.latitude, data.longitude)
    .run();
    
  return c.json({ id, ...data, county_id: countyId }, 201);
});

// Matatu Management API
app.get("/vehicles", async (c) => {
  const countyId = c.get("countyId");
  const { results } = await c.env.DB.prepare("SELECT * FROM vehicles WHERE county_id = ?")
    .bind(countyId)
    .all();
  return c.json(results);
});

app.post("/vehicles", zValidator("json", VehicleSchema.omit({ id: true, county_id: true })), async (c) => {
  const countyId = c.get("countyId");
  const data = c.req.valid("json");
  const id = crypto.randomUUID();
  
  await c.env.DB.prepare(
    "INSERT INTO vehicles (id, county_id, plate_number, sacco_name, owner_phone, levy_type, last_payment_date, expiry_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(id, countyId, data.plate_number, data.sacco_name, data.owner_phone, data.levy_type, data.last_payment_date, data.expiry_date)
    .run();
    
  return c.json({ id, ...data, county_id: countyId }, 201);
});

// Waste Management API
app.get("/waste-reports", async (c) => {
  const countyId = c.get("countyId");
  const { results } = await c.env.DB.prepare("SELECT * FROM waste_reports WHERE county_id = ?")
    .bind(countyId)
    .all();
  return c.json(results);
});

app.post("/waste-reports", zValidator("json", WasteReportSchema.omit({ id: true, county_id: true })), async (c) => {
  const countyId = c.get("countyId");
  const data = c.req.valid("json");
  const id = crypto.randomUUID();
  
  await c.env.DB.prepare(
    "INSERT INTO waste_reports (id, county_id, reporter_id, latitude, longitude, description, image_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(id, countyId, data.reporter_id, data.latitude, data.longitude, data.description, data.image_url, data.status)
    .run();
    
  return c.json({ id, ...data, county_id: countyId }, 201);
});

// Enforcement API
app.get("/enforcement", async (c) => {
  const countyId = c.get("countyId");
  const { results } = await c.env.DB.prepare("SELECT * FROM enforcement_actions WHERE county_id = ?")
    .bind(countyId)
    .all();
  return c.json(results);
});

app.post("/enforcement", zValidator("json", EnforcementActionSchema.omit({ id: true, county_id: true })), async (c) => {
  const countyId = c.get("countyId");
  const data = c.req.valid("json");
  const id = crypto.randomUUID();
  
  // Logic for Gamification: Increase officer trust points
  await c.env.DB.prepare("UPDATE users SET trust_points = trust_points + 10 WHERE id = ?")
    .bind(data.officer_id)
    .run();

  await c.env.DB.prepare(
    "INSERT INTO enforcement_actions (id, county_id, officer_id, type, description, fine_amount, status, evidence_url, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(id, countyId, data.officer_id, data.type, data.description, data.fine_amount, data.status, data.evidence_url, data.latitude, data.longitude)
    .run();
    
  return c.json({ id, ...data, county_id: countyId }, 201);
});

// Performance/Gamification API
app.get("/leaderboard", async (c) => {
  const countyId = c.get("countyId");
  const { results } = await c.env.DB.prepare("SELECT id, name, trust_points FROM users WHERE county_id = ? AND role = 'officer' ORDER BY trust_points DESC")
    .bind(countyId)
    .all();
  return c.json(results);
});

// Dynamic Patrolling (Heatmaps)
app.get("/heatmap", async (c) => {
  const countyId = c.get("countyId");
  // Simple bucketing by rounding lat/lng to 3 decimal places (~110m accuracy)
  const { results } = await c.env.DB.prepare(`
    SELECT 
      ROUND(latitude, 3) as lat, 
      ROUND(longitude, 3) as lng, 
      COUNT(*) as intensity 
    FROM enforcement_actions 
    WHERE county_id = ? 
    GROUP BY lat, lng
  `)
    .bind(countyId)
    .all();
  return c.json(results);
});

export default app;
