const originalFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input), location.href);
  if (!url.hostname.endsWith(".supabase.co")) return originalFetch(input, init);
  if (url.pathname.endsWith("/kv")) {
    const {action,key,value} = JSON.parse(String(init?.body || "{}"));
    const k = "kinzo-local-kv:"+key;
    if (action === "get") return Response.json({value:JSON.parse(localStorage.getItem(k) || "null")});
    if (action === "set") localStorage.setItem(k, JSON.stringify(value));
    else if (action === "del") localStorage.removeItem(k);
    else return Response.json({error:"Unsupported local action"},{status:400});
    return Response.json({success:true});
  }
  return Response.json({error:"This service is unavailable in the local demo."},{status:503});
};
