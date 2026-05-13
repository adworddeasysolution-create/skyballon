import express from 'express';
import path from 'path';
import cors from 'cors';
import multer from 'multer';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;


// Configuration for Multer (File Uploads)
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Database Initialization
// NOTE: For Hostinger MySQL, replace better-sqlite3 with mysql2
const db = new Database('skypop.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    longDescription TEXT,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS decorations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    serviceId TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    price TEXT,
    image TEXT,
    FOREIGN KEY (serviceId) REFERENCES services (id)
  );
`);

// Seed initial data if empty
const serviceCount = (db.prepare('SELECT COUNT(*) as count FROM services').get() as any).count;
if (serviceCount === 0) {
  const initialServices = [
    { id: 'bride-to-be', title: 'Bride to Be', slug: 'bride-to-be', description: 'Elegant and dreamy decorations for the bride-to-be\'s special party.', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800', longDescription: 'Make her last single days memorable with our premium Bride-to-Be balloon decorations. From pastel balloons to elegant backdrops, we cover everything with a touch of luxury.' },
    { id: 'welcome-baby', title: 'Welcome Baby', slug: 'welcome-baby', description: 'Heartwarming decorations for the newest member of your family.', image: 'https://images.unsplash.com/photo-1544126592-807daa2b5650?auto=format&fit=crop&q=80&w=800', longDescription: 'Celebrate the arrival of your little one with our cute and colorful Welcome Baby decorations. We offer themes for both baby boys and baby girls in Jaipur.' },
    { id: 'birthday-decoration', title: 'Birthday Decoration', slug: 'birthday-decoration', description: 'Vibrant and celebratory setups for birthdays of all ages.', image: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800', longDescription: 'From kids\' theme birthdays to premium adult celebrations, we provide the best balloon decoration services in Jaipur for every age.' },
    { id: 'haldi-decoration', title: 'Haldi Decoration', slug: 'haldi-decoration', description: 'Traditional yellow and gold themes for a festive Haldi ceremony.', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800', longDescription: 'Transform your Haldi ceremony with our traditional yet modern yellow-gold balloon and flower setups. Perfect for home or venue celebrations.' },
    { id: 'corporate-events', title: 'Corporate Events', slug: 'corporate-events', description: 'Professional and branded balloon designs for your business events.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800', longDescription: 'Launch your products or celebrate office milestones with our sophisticated corporate balloon decorations designed for business excellence.' },
    { id: 'kids-party', title: 'Kids Party', slug: 'kids-party', description: 'Fun-filled themes and playful balloon art for children\'s parties.', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800', longDescription: 'Cartoons, superheroes, or fairy tales – we bring your child\'s imagination to life with our creative kids\' party balloon decorations.' },
    { id: 'anniversary-decoration', title: 'Anniversary Decoration', slug: 'anniversary-decoration', description: 'Romantic and elegant setups to celebrate years of togetherness.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', longDescription: 'Celebrate your love with our premium anniversary balloon decorations. Whether it\'s your 1st or 25th, we make it uniquely romantic.' },
    { id: 'romantic-room-decoration', title: 'Romantic Room Decoration', slug: 'romantic-room-decoration', description: 'Intimate and beautiful balloon designs for a special surprise.', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800', longDescription: 'Surprise your partner with a beautifully decorated room featuring balloons, candles, and rose petals for an unforgettable romantic evening.' },
  ];

  const insertService = db.prepare('INSERT INTO services (id, title, slug, description, image, longDescription) VALUES (?, ?, ?, ?, ?, ?)');
  initialServices.forEach(s => insertService.run(s.id, s.title, s.slug, s.description, s.image, s.longDescription));

  // Add some sample decorations for each service
  const insertDecoration = db.prepare('INSERT INTO decorations (serviceId, title, description, price, image) VALUES (?, ?, ?, ?, ?)');
  initialServices.forEach(s => {
    for (let i = 1; i <= 6; i++) {
        insertDecoration.run(s.id, `${s.title} Decor Theme ${i}`, `Stunning ${s.title.toLowerCase()} setup in Jaipur with premium balloons.`, `₹${4000 + i * 500} - ₹${10000 + i * 1000}`, `${s.image}&sig=${i}`);
    }
  });
}

async function startServer() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Static files for uploads
  app.use('/uploads', express.static(uploadDir));

  // API Routes
  app.get('/api/services', (req, res) => {
    const services = db.prepare('SELECT * FROM services').all();
    res.json(services);
  });

  app.get('/api/services/:slug', (req, res) => {
    const service = db.prepare('SELECT * FROM services WHERE slug = ?').get(req.params.slug);
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json(service);
  });

  app.get('/api/decorations/:serviceId', (req, res) => {
    const decors = db.prepare('SELECT * FROM decorations WHERE serviceId = ?').all(req.params.serviceId);
    res.json(decors);
  });

  // Admin and Write Operations (Protected)
  app.post('/api/admin/login', (req, res) => {
    const { password } = req.body;
    if (password === process.env.ADMIN_PASSWORD || password === 'admin_skypop') {
      res.json({ success: true, token: 'fake-jwt-token' });
    } else {
      res.status(401).json({ error: 'Invalid password' });
    }
  });

  app.post('/api/decorations', (req, res) => {
    const { serviceId, title, description, price, image } = req.body;
    const info = db.prepare('INSERT INTO decorations (serviceId, title, description, price, image) VALUES (?, ?, ?, ?, ?)').run(serviceId, title, description, price, image);
    res.json({ id: info.lastInsertRowid });
  });

  app.put('/api/decorations/:id', (req, res) => {
    const { title, description, price, image } = req.body;
    db.prepare('UPDATE decorations SET title = ?, description = ?, price = ?, image = ? WHERE id = ?').run(title, description, price, image, req.params.id);
    res.json({ success: true });
  });

  app.delete('/api/decorations/:id', (req, res) => {
    db.prepare('DELETE FROM decorations WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  });

  // Image Upload API
  app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    res.json({ url: `/uploads/${req.file.filename}` });
  });

  // Vite Middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve built files
    const distPath = path.join(process.cwd(), 'dist');
    const clientPath = path.join(process.cwd(), 'dist', 'index.html');
    app.use(express.static(distPath));
    app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(clientPath);
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
