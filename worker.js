  export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" ||
        url.pathname === "/index.html") {
      return env.ASSETS.fetch(request);
    }

    const auth = request.headers.get("Authorization");
    let password = "";

    try {
      password = atob(auth?.split(" ")[1] || "")
        .split(":").slice(1).join(":");
    } catch {}

    if (!env.ADMIN_PASSWORD ||
        password !== env.ADMIN_PASSWORD) {
      return new Response("Admin login required", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Kisa One Admin"',
          "Cache-Control": "no-store"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
