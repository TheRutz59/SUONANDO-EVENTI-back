import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());
app.use(express.json());

const items = [{ id: 1, name: 'Impianto Audio', quantity: 2 }];
const bookings = [{ id: 1, itemId: 1, startDate: new Date().toISOString(), endDate: new Date().toISOString() }];

app.post('/auth/login', (req, res) => res.json({ token: 'stub-token' }));
app.get('/inventory', (req, res) => res.json(items));
app.get('/bookings', (req, res) => res.json(bookings));

// health-check semplice
app.get('/', (req, res) => res.send('Backend funzionante 🚀'));

app.listen(PORT, () => {
  console.log(`Server avviato su porta ${PORT}`);
});
