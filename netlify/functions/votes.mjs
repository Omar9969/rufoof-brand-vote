import { getStore } from "@netlify/blobs";

const STORE_NAME = "rufoof-votes";
const KEY = "all-votes";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: CORS_HEADERS });
}

function toIntInRange(val, min, max) {
  const n = Number(val);
  if (!Number.isInteger(n) || n < min || n > max) return null;
  return n;
}

async function readVotes(store) {
  const data = await store.get(KEY, { type: "json" });
  return Array.isArray(data) ? data : [];
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  let store;
  try {
    store = getStore(STORE_NAME);
  } catch (err) {
    return json({ error: "Blobs store unavailable", detail: String(err) }, 500);
  }

  if (req.method === "GET") {
    const votes = await readVotes(store);
    return json({ votes, storage: "netlify-blobs" });
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid JSON body" }, 400);
    }

    const voterName = typeof body.voterName === "string" ? body.voterName.trim() : "";
    if (voterName.length < 2) {
      return json({ error: "يرجى إدخال الاسم الكريم (حرفين على الأقل)" }, 400);
    }

    const paletteId = toIntInRange(body.paletteId, 1, 3);
    const fontId = toIntInRange(body.fontId, 1, 3);
    const logoId = toIntInRange(body.logoId, 1, 3);
    const taglineId = body.taglineId !== undefined && body.taglineId !== null && body.taglineId !== ""
      ? toIntInRange(body.taglineId, 1, 3)
      : 1;

    if (!paletteId || !fontId || !logoId || !taglineId) {
      return json({ error: "خيارات التصويت غير صالحة" }, 400);
    }

    const voterRole = typeof body.voterRole === "string" ? body.voterRole.trim().slice(0, 80) : "";
    const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 1200) : "";
    const normalizedName = voterName.toLowerCase();
    const now = new Date().toISOString();

    const votes = await readVotes(store);
    const existingIdx = votes.findIndex(
      (v) => typeof v.voterName === "string" && v.voterName.trim().toLowerCase() === normalizedName
    );

    const vote = {
      id: existingIdx >= 0 ? votes[existingIdx].id : `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      voterName: voterName.slice(0, 80),
      voterRole,
      paletteId,
      fontId,
      logoId,
      taglineId,
      notes,
      submittedAt: now,
      updated: existingIdx >= 0,
    };

    if (existingIdx >= 0) {
      votes.splice(existingIdx, 1);
    }
    votes.unshift(vote);

    await store.setJSON(KEY, votes);
    return json({ ok: true, vote, totalVotes: votes.length, storage: "netlify-blobs" });
  }

  if (req.method === "DELETE") {
    const url = new URL(req.url);
    const deleteAll = url.searchParams.get("all") === "true";
    const id = url.searchParams.get("id");

    let votes = await readVotes(store);
    if (deleteAll) {
      votes = [];
    } else if (id) {
      votes = votes.filter((v) => v.id !== id);
    } else {
      return json({ error: "Missing id or all=true parameter" }, 400);
    }

    await store.setJSON(KEY, votes);
    return json({ ok: true, totalVotes: votes.length, storage: "netlify-blobs" });
  }

  return json({ error: "Method not allowed" }, 405);
};
