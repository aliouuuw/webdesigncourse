const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    let filePath = url.pathname === '/' ? '/index.html' : url.pathname;
    
    const file = Bun.file(import.meta.dir + filePath);
    
    if (!(await file.exists())) {
      return new Response('Not found', { status: 404 });
    }
    
    return new Response(file);
  },
});

console.log(`🎓 Cours des Bases du Frontend en cours d'exécution sur http://localhost:${server.port}`);
