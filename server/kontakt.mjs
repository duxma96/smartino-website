// Prima upit sa kontakt forme i šalje ga mejlom. Primalac je fiksan (MAIL_TO), posetilac ga ne može promeniti.
// FORM_DRY_RUN=1: ništa se ne šalje, poruka se samo ispiše (za lokalni rad).
import http from 'node:http'
import nodemailer from 'nodemailer'

const env = process.env
const PORT = Number(env.PORT ?? 4020)
const TO = env.MAIL_TO ?? 'office@smartino.rs'
const FROM = env.MAIL_FROM ?? env.SMTP_USER ?? TO
const DRY = env.FORM_DRY_RUN === '1'
const MAX_BODY = 32 * 1024
const WINDOW = 10 * 60 * 1000
const PER_IP = 5
const TOTAL = 60

// Samo ova polja prolaze u mejl: [naziv, najveća dužina, obavezno]
const FORMS = {
  prostor: {
    subject: 'Upit sa sajta: kuća, biznis i kamere',
    fields: [['Ime i prezime', 120, true], ['Email', 200, true], ['Objekat', 60, true], ['Tip objekta', 80, true], ['Projekat', 5000, true], ['Izabrano na sajtu', 60, false]],
  },
  platforma: {
    subject: 'Upit sa sajta: Smartino platforma',
    fields: [['Ime i prezime', 120, true], ['Email', 200, true], ['Tema', 120, true], ['Korisnik', 60, true], ['Poruka', 5000, true], ['Izabrano na sajtu', 60, false]],
  },
}
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/

const mailer = DRY
  ? nodemailer.createTransport({ jsonTransport: true })
  : nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT ?? 465),
      secure: Number(env.SMTP_PORT ?? 465) === 465,
      requireTLS: true,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      connectionTimeout: 15000,
      socketTimeout: 20000,
    })

let hits = []
function allowed(ip) {
  const now = Date.now()
  hits = hits.filter((h) => now - h.at < WINDOW)
  if (hits.length >= TOTAL || hits.filter((h) => h.ip === ip).length >= PER_IP) return false
  hits.push({ ip, at: now })
  return true
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const c of req) {
    size += c.length
    if (size > MAX_BODY) throw Object.assign(new Error('Poruka je predugačka.'), { status: 413 })
    chunks.push(c)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw Object.assign(new Error('Neispravan zahtev.'), { status: 400 })
  }
}

async function handle(req) {
  if (req.method === 'GET' && req.url === '/health') {
    if (!DRY) await mailer.verify()
    return [200, { ok: true }]
  }
  if (req.url !== '/api/kontakt') return [404, { error: 'Nije pronađeno.' }]
  if (req.method !== 'POST') return [405, { error: 'Nije dozvoljeno.' }]
  // JSON zahtev sa tuđeg sajta pregledač blokira (nema CORS dozvole), pa forma radi samo sa naše strane.
  if (!(req.headers['content-type'] ?? '').startsWith('application/json')) return [415, { error: 'Neispravan zahtev.' }]

  const body = await readJson(req)
  if (body?.website) return [200, { ok: true }] // skriveno polje popunjavaju samo botovi
  const form = Object.hasOwn(FORMS, body?.form) ? FORMS[body.form] : null
  if (!form) return [400, { error: 'Neispravan zahtev.' }]

  const values = {}
  for (const [name, max, required] of form.fields) {
    const raw = body.fields?.[name]
    const v = typeof raw === 'string' ? raw.trim() : ''
    if (required && !v) return [400, { error: `Popunite polje „${name}“.` }]
    if (v.length > max) return [400, { error: `Polje „${name}“ je predugačko.` }]
    values[name] = v
  }
  if (!EMAIL.test(values.Email)) return [400, { error: 'Proverite email adresu.' }]
  if (!allowed(String(req.headers['x-real-ip'] ?? req.socket.remoteAddress))) {
    return [429, { error: 'Previše upita za kratko vreme. Pokušajte ponovo za desetak minuta.' }]
  }

  const name = values['Ime i prezime'].replace(/\s+/g, ' ')
  const info = await mailer.sendMail({
    from: { name: 'Smartino sajt', address: FROM },
    to: TO,
    replyTo: { name, address: values.Email },
    subject: `${form.subject} (${name})`,
    text: form.fields.filter(([n]) => values[n]).map(([n]) => `${n}:\n${values[n]}`).join('\n\n') + '\n\n--\nPoslato sa kontakt forme na smartino.rs. Odgovor na ovaj mejl ide pravo pošiljaocu.',
  })
  console.log(DRY ? `PROBA: ${info.message}` : `poslato: ${body.form} ${info.messageId}`)
  return [200, { ok: true }]
}

http
  .createServer(async (req, res) => {
    let out
    try {
      out = await handle(req)
    } catch (e) {
      if (!e.status) console.error('greška:', e.message)
      out = [e.status ?? 502, { error: e.status ? e.message : 'Poruka trenutno ne može da se pošalje.' }]
    }
    res.writeHead(out[0], { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(out[1]))
  })
  .listen(PORT, () => console.log(`kontakt forma na portu ${PORT}${DRY ? ' (proba)' : ''}`))
