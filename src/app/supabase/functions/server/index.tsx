// The local authenticated server replaces the legacy service-role endpoints.
Deno.serve(() => Response.json({error: "Legacy API retired"}, {status: 410}));
