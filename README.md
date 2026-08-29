# 💪 Gymking & Co - Free Ecommerce Store

A **100% free** ecommerce platform built with Next.js, MongoDB, and Stripe. Zero hosting costs, zero database costs, zero setup fees.

## 🎯 Features

- ✅ Product catalog with images
- ✅ Shopping cart (localStorage-based)
- ✅ Stripe checkout integration
- ✅ Responsive design
- ✅ Mobile-friendly
- ✅ Free hosting on Vercel
- ✅ Free database on MongoDB Atlas

## 🚀 FREE Tech Stack

| Component | Service | Cost |
|-----------|---------|------|
| Frontend & Backend | Next.js + Vercel | FREE (forever) |
| Database | MongoDB Atlas | FREE (512MB) |
| Payments | Stripe | FREE to use, pay only on sales (2.9% + $0.30) |
| Images | Cloudinary | FREE (25GB/month) |
| Domain | Freenom | FREE (.tk domain) |

## 📋 Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/diagandroid/gymking-and-co.git
cd gymking-and-co
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Set Up MongoDB Atlas (FREE)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Start Free"
3. Create account & sign in
4. Create a free cluster (512MB storage)
5. Get your connection string
6. Create `.env.local` file:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gymking?retryWrites=true&w=majority
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4️⃣ Add Sample Products to MongoDB

Connect to MongoDB Atlas and insert sample products:

```json
{
  "name": "Adjustable Dumbbells",
  "description": "Premium quality adjustable dumbbells set",
  "price": 49.99,
  "image": "https://via.placeholder.com/300?text=Dumbbells"
}
```

### 5️⃣ Set Up Stripe (FREE)

1. Go to https://stripe.com
2. Create free account
3. Go to Dashboard → API Keys
4. Copy Publishable Key (pk_test_...)
5. Copy Secret Key (sk_test_...)
6. Add to `.env.local`

### 6️⃣ Run Locally
```bash
npm run dev
```
Visit http://localhost:3000

### 7️⃣ Deploy to Vercel (FREE)

1. Push code to GitHub ✅ (already done!)
2. Go to https://vercel.com
3. Click "Import Project"
4. Select `gymking-and-co` repository
5. Add environment variables:
   - `MONGODB_URI`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_API_URL` (your Vercel domain, e.g., https://gymking-and-co.vercel.app)
6. Click "Deploy"

Your site will be live at: `https://gymking-and-co.vercel.app`

### 8️⃣ Get a FREE Domain

**Option A: Free .tk Domain**
1. Go to https://www.freenom.com
2. Search for your domain
3. Select 12 months free
4. Checkout (use Freenom's nameservers)
5. In Vercel, add domain in Settings → Domains

**Option B: Use Vercel's subdomain (instant)**
- Your site is ready at `https://gymking-and-co.vercel.app`

## 📦 Project Structure

```
gymking-and-co/
├── pages/
│   ├── _app.js           # Next.js App wrapper
│   ├── index.js          # Homepage with product grid
│   ├── cart.js           # Shopping cart
│   ├── success.js        # Order confirmation
│   └── api/
│       ├── products.js   # Get products from MongoDB
│       └── checkout.js   # Create Stripe checkout session
├── package.json
├── next.config.js
├── .env.local           # Your secrets (don't commit!)
└── README.md
```

## 💳 Add Your Products

### Via MongoDB Atlas Web UI:
1. Log in to MongoDB Atlas
2. Click "Browse Collections"
3. Click "Insert Document"
4. Add your product details

### Example Product Format:
```json
{
  "name": "Yoga Mat",
  "description": "Non-slip yoga mat",
  "price": 19.99,
  "image": "https://via.placeholder.com/300?text=YogaMat"
}
```

## 🛒 How It Works

1. **Browse** → Products loaded from MongoDB
2. **Add to Cart** → Saved to browser localStorage
3. **Checkout** → Stripe payment processing
4. **Success** → Order confirmation page

## 🔒 Security Notes

- ⚠️ Keep `.env.local` secret (never commit!)
- ✅ Stripe keys are safe (publishable key is public)
- ✅ MongoDB connection string has IP whitelist
- ✅ Vercel handles HTTPS automatically
- ✅ Never expose secret keys in frontend code

## 📱 Customization

### Change Store Name
- Edit page titles in each page file
- Update header text to your brand
- Customize colors and fonts

### Change Colors
- Main color: `#667eea` (purple)
- Dark color: `#1a1a1a` (black)
- Update in `styles` objects in each page

### Add More Features
- Product details page: Create `pages/product/[id].js`
- User accounts: Add NextAuth (free)
- Admin dashboard: Create admin panel to manage products
- Email notifications: Use SendGrid (free tier)

## 💰 Pricing Breakdown

| Service | Cost |
|---------|------|
| Domain (.tk) | FREE |
| Hosting (Vercel) | FREE |
| Database (MongoDB Atlas) | FREE |
| Payments (Stripe) | FREE until you make sales |
| **TOTAL** | **$0** |

### When You Make Sales:
- Stripe charges: **2.9% + $0.30 per transaction**
- Everything else stays **FREE forever**

## 🆘 Troubleshooting

### Products not showing?
- Check MongoDB connection string in `.env.local`
- Ensure IP whitelist includes your server (MongoDB Atlas)
- Check browser console for errors (F12)

### Stripe checkout not working?
- Verify API keys in `.env.local`
- Check browser console for errors
- Test with Stripe test card: `4242 4242 4242 4242`
- Use test expiry: any future date (e.g., 12/25)
- Use test CVC: any 3 digits

### Deployment issues?
- Check Vercel logs: Dashboard → Deployments → Logs
- Verify all environment variables are set in Vercel
- Ensure MongoDB Atlas IP whitelist includes Vercel
- Check MongoDB connection string format

### MongoDB connection timeout?
- Whitelist Vercel IP addresses in MongoDB Atlas
- Or use: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/gymking?retryWrites=true&w=majority

## 📞 Support

For issues:
1. Check Vercel logs
2. Check MongoDB Atlas logs
3. Check browser console (F12)
4. Review official documentation:
   - [Next.js Docs](https://nextjs.org/docs)
   - [Stripe Docs](https://stripe.com/docs)
   - [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
   - [Vercel Docs](https://vercel.com/docs)

## 🎉 Next Steps

1. ✅ Clone repo
2. ✅ Set up MongoDB (5 min)
3. ✅ Set up Stripe (5 min)
4. ✅ Add your products (10 min)
5. ✅ Deploy to Vercel (5 min)
6. ✅ Get custom domain (optional, 5 min)
7. ✅ Start selling! 🚀

---

**Made with ❤️ for free ecommerce**

Happy selling! 💪 Build your fitness empire without breaking the bank!
