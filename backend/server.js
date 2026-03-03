const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') }); // explicitly load backend/.env
const { MongoClient } = require('mongodb');
const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: false }));

// fall back to localhost if the env var wasn't set
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/?directConnection=true';
const client = new MongoClient(uri);
let usersColl;

async function main() {
  await client.connect();
  const db = client.db('myapp');
  usersColl = db.collection('users');
  app.listen(3000);
}
main().catch(console.error);

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await usersColl.findOne({ email });
  if (!user) return res.status(401).send('invalid');
  // compare password/hash etc.
  res.redirect('/index.html');
});
// backend/server.js
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).send('missing');
  const exists = await usersColl.findOne({ email });
  if (exists) return res.status(400).send('email taken');
  const hash = await bcrypt.hash(password, 10);          // or plain text for test
  await usersColl.insertOne({ name, email, password: hash });
  res.redirect('/login.html');
});
// ...existing requires & setup...

// middleware to require admin
function requireAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.isAdmin) {
    return next();
  }
  res.status(403).send('forbidden');
}

// admin login endpoint
app.post('/admin-login', async (req, res) => {
  const { email, password } = req.body;
  const user = await usersColl.findOne({ email });
  if (!user) return res.status(401).send('invalid');
  if (!user.isAdmin) return res.status(401).send('not admin');
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).send('invalid');
  req.session.user = { id: user._id, isAdmin: true };  // store admin in session
  res.redirect('/admin/dashboard.html');               // admin-only page
});

// example protected route
app.get('/admin/dashboard.html', requireAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'admin', 'dashboard.html'));
});
const session = require('express-session');
app.use(session({
  secret: 'a long random string',
  resave: false,
  saveUninitialized: false
}));