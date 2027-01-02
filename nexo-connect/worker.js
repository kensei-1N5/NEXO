export default { async fetch(request, env) {
 const url = new URL(request.url);
 if (request.method !== 'GET' || url.pathname !== '/') return new Response('Not found', {status:404});
 try {
 const result = await env.NEXO_DB.prepare('SELECT 1 AS ready').first();
 return Response.json({app:'NEXO Connect',version:'0.1.0',database:result?.ready===1},{headers:{'Cache-Control':'no-store'}});
 } catch { return Response.json({app:'NEXO Connect',database:false},{status:503}); }
} };


// Verify automatic Cloudflare deployment.
