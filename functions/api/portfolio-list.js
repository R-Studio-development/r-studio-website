export async function onRequestGet(context) {
    const { env, request } = context;

    try {
        const url = new URL(request.url);
        const requestedLimit = Number.parseInt(url.searchParams.get("limit") || "", 10);
        const limit = Number.isFinite(requestedLimit)
            ? Math.min(100, Math.max(1, requestedLimit))
            : null;

        const columns = "title, description, image_url, tags, live_url, challenge, solution, result, created_at";
        const statement = env.DB.prepare(
            `SELECT ${columns} FROM portfolio ORDER BY created_at DESC${limit ? " LIMIT ?" : ""}`
        );
        const { results } = limit
            ? await statement.bind(limit).all()
            : await statement.all();

        return new Response(JSON.stringify({ portfolio: results }), {
            status: 200,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
                "CDN-Cache-Control": "public, max-age=300"
            }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message, portfolio: [] }), {
            status: 500,
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "no-store"
            }
        });
    }
}
