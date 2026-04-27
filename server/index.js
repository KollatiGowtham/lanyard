import cors from 'cors';
import express from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { v2 as cloudinary } from 'cloudinary';
import { fileURLToPath } from 'url';
import { query } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const app = express();
const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname) || '.bin';
    callback(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${extension}`);
  },
});
const upload = multer({ storage });

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use('/uploads', express.static(uploadDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Lanyard configurator API is running.' });
});

app.post('/api/uploads', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file received.' });
  }

  try {
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'lanyard-configurator',
        resource_type: 'auto',
      });
      return res.json({ url: result.secure_url, provider: 'cloudinary' });
    }

    return res.json({
      url: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`,
      provider: 'local',
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Upload failed.' });
  }
});

app.post('/api/design-requests', async (req, res) => {
  const { design, order } = req.body || {};

  if (!design || !order) {
    return res.status(400).json({ message: 'Missing design or order payload.' });
  }

  const designPayload = {
    textContent: design.customText || '',
    fontFamily: design.fontFamily || 'Montserrat',
    fontColor: design.fontColor || '#ffffff',
    logoUrl: design.logoUrl || '',
    lanyardColor: design.lanyardColor || '#2563eb',
    width: design.width || '20mm',
    clipType: design.clipType || 'Metal Hook',
    accessories: design.accessories || [],
    idCardData: design.idCard || {},
    previewImage: design.previewImage || '',
  };

  try {
    let designId = Date.now();
    let orderId = designId + 1;

    if (process.env.DATABASE_URL) {
      const designResult = await query(
        `INSERT INTO designs
          (text_content, font_family, font_color, logo_url, lanyard_color, width, clip_type, accessories, id_card_data, preview_image)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         RETURNING id`,
        [
          designPayload.textContent,
          designPayload.fontFamily,
          designPayload.fontColor,
          designPayload.logoUrl,
          designPayload.lanyardColor,
          designPayload.width,
          designPayload.clipType,
          JSON.stringify(designPayload.accessories),
          JSON.stringify(designPayload.idCardData),
          designPayload.previewImage,
        ],
      );

      designId = designResult.rows[0].id;

      const orderResult = await query(
        `INSERT INTO orders
          (design_id, quantity, price_per_unit, total_price_in_inr, order_status)
         VALUES ($1,$2,$3,$4,$5)
         RETURNING id`,
        [designId, order.quantity, order.pricePerUnit, order.totalPriceInInr, 'new'],
      );

      orderId = orderResult.rows[0].id;
    }

    return res.status(201).json({
      designId,
      orderId,
      pricePerUnit: order.pricePerUnit,
      totalPriceInInr: order.totalPriceInInr,
      message: process.env.DATABASE_URL ? 'Design and order saved.' : 'Preview request received in mock mode.',
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to save design request.' });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Lanyard configurator API listening on http://localhost:${port}`);
});