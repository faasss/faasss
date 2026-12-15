export default async () => {
  const html = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Activate Free Freelancer Tools</title></head><body><h1>Activate Free Freelancer Tools</h1><p>Your license is ready. Open the tools to get started:</p><p><a href=\"https://faasss.github.io/faasss/tools/\">https://faasss.github.io/faasss/tools/</a></p></body></html>";
  return new Response(html, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
};

export const config = { path: "/oauth" };
