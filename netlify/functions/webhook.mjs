export default async () => {
  return new Response(JSON.stringify({ ok: true, success: true }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
};

export const config = { path: "/webhook" };
