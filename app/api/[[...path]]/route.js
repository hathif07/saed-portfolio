import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'portfolio'

let cached = global._mongo
if (!cached) cached = global._mongo = { client: null, promise: null }

async function getDb() {
  if (cached.client) return cached.client.db(dbName)
  if (!cached.promise) {
    cached.promise = new MongoClient(uri).connect().then((c) => {
      cached.client = c
      return c
    })
  }
  await cached.promise
  return cached.client.db(dbName)
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS })
}

function json(data, init = {}) {
  return NextResponse.json(data, { ...init, headers: { ...CORS, ...(init.headers || {}) } })
}

export async function GET(request, { params }) {
  const p = await params
  const path = (p?.path || []).join('/')

  if (!path || path === '') {
    return json({ status: 'ok', service: 'saed-hathif-portfolio-api' })
  }

  if (path === 'messages') {
    try {
      const db = await getDb()
      const items = await db
        .collection('messages')
        .find({}, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray()
      return json({ items })
    } catch (e) {
      return json({ error: e.message }, { status: 500 })
    }
  }

  return json({ error: 'Not Found' }, { status: 404 })
}

export async function POST(request, { params }) {
  const p = await params
  const path = (p?.path || []).join('/')

  if (path === 'contact') {
    try {
      const body = await request.json()
      const { name, email, message } = body || {}
      if (!name || !email || !message) {
        return json({ error: 'name, email and message are required' }, { status: 400 })
      }
      const doc = {
        id: uuidv4(),
        name: String(name).slice(0, 120),
        email: String(email).slice(0, 200),
        message: String(message).slice(0, 4000),
        createdAt: new Date().toISOString(),
      }
      const db = await getDb()
      await db.collection('messages').insertOne(doc)
      return json({ ok: true, id: doc.id })
    } catch (e) {
      return json({ error: e.message }, { status: 500 })
    }
  }

  return json({ error: 'Not Found' }, { status: 404 })
}
