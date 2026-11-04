import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-36a606d5/health", (c) => {
  return c.json({ status: "ok" });
});

// KV Store endpoints for Learning Context
app.post("/make-server-36a606d5/kv", async (c) => {
  try {
    const { action, key, value } = await c.req.json();
    if (action === 'get') {
      const data = await kv.get(key);
      return c.json({ value: data ? JSON.parse(data) : null });
    } else if (action === 'set') {
      await kv.set(key, JSON.stringify(value));
      return c.json({ success: true });
    } else if (action === 'del') {
      await kv.del(key);
      return c.json({ success: true });
    }
    return c.json({ error: "Invalid action" }, 400);
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// SOS endpoints
app.post("/make-server-36a606d5/sos/trigger", async (c) => {
  try {
    const body = await c.req.json();
    await kv.set('sos_active', JSON.stringify({
      active: true,
      timestamp: new Date().toISOString(),
      ...body,
    }));
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// Signup endpoint
app.post("/make-server-36a606d5/signup", async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();
    
    if (!email || !password || !role) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.error("Signup error:", error);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.error("Server error during signup:", error);
    return c.json({ error: String(error) }, 500);
  }
});

app.post("/make-server-36a606d5/sos/resolve", async (c) => {
  try {
    await kv.del('sos_active');
    return c.json({ success: true });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// Notifications Push endpoint
app.post("/make-server-36a606d5/notifications/push", async (c) => {
  try {
    const { childId, notification } = await c.req.json();
    if (!childId || !notification) {
      return c.json({ error: "Missing childId or notification" }, 400);
    }
    
    const key = `notifications_${childId}`;
    const existingStr = await kv.get(key);
    const existing = existingStr ? JSON.parse(existingStr) : [];
    
    const newNotification = {
      id: Date.now(),
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      read: false,
      ...notification
    };
    
    const updated = [newNotification, ...existing].slice(0, 50); // keep last 50
    await kv.set(key, JSON.stringify(updated));
    
    return c.json({ success: true, notification: newNotification });
  } catch (error) {
    console.error("Error pushing notification:", error);
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-36a606d5/sos/status", async (c) => {
  try {
    const statusStr = await kv.get('sos_active');
    if (statusStr) {
      return c.json(JSON.parse(statusStr));
    }
    return c.json({ active: false });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);
