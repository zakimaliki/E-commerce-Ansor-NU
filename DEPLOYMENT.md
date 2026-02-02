# Panduan Deployment E-Commerce Ansor NU

## Deployment ke Vercel (Rekomendasi)

### Langkah 1: Siapkan Repository GitHub
```bash
# Initialize git repository (jika belum ada)
git init

# Add dan commit semua file
git add .
git commit -m "Initial commit: E-Commerce Ansor NU"

# Push ke GitHub
git push -u origin main
```

### Langkah 2: Deploy ke Vercel
1. Kunjungi [vercel.com](https://vercel.com)
2. Login dengan akun GitHub Anda
3. Klik "New Project"
4. Pilih repository yang sudah Anda push
5. Konfigurasi build settings:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Klik "Deploy"

Vercel akan otomatis melakukan build dan deployment. URL aplikasi Anda akan ditampilkan setelah proses selesai.

## Integrasi Database Supabase

### Langkah 1: Setup Supabase Project
1. Buat akun di [supabase.com](https://supabase.com)
2. Buat project baru
3. Catat URL dan API Key

### Langkah 2: Setup Environment Variables
Di Vercel dashboard:
1. Go to Settings > Environment Variables
2. Tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`: URL Supabase Anda
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Anon Key dari Supabase
   - `SUPABASE_SERVICE_ROLE_KEY`: Service Role Key (untuk server-side)

### Langkah 3: Jalankan Database Migration
Script migration ada di `/scripts/setup-database.sql`. Anda dapat:
1. Copy-paste ke Supabase SQL Editor dan jalankan
2. Atau gunakan Supabase CLI untuk menjalankan migration

## Integrasi Payment Gateway

Untuk menambahkan payment gateway (seperti Stripe):

1. Setup akun di payment provider
2. Tambahkan API keys ke environment variables
3. Buat API routes untuk handle payment:
   ```
   /app/api/payment/create-checkout-session
   /app/api/payment/webhook
   ```
4. Update checkout page untuk integrate payment button

## Setup Email Notifications

Untuk mengirim email notifikasi (gunakan Resend atau SendGrid):

1. Setup akun di email service
2. Tambahkan API key ke environment variables
3. Buat email templates
4. Setup API routes untuk send email saat ada order baru

## Production Checklist

Sebelum go live, pastikan:

- [ ] All environment variables sudah di-set di Vercel
- [ ] Database migration sudah berjalan
- [ ] CORS settings sudah dikonfigurasi
- [ ] SSL/HTTPS aktif (default di Vercel)
- [ ] Domain custom sudah setup (optional)
- [ ] Backup database sudah dikonfigurasi
- [ ] Logging dan monitoring sudah setup
- [ ] Test checkout flow end-to-end
- [ ] Test responsiveness di berbagai devices
- [ ] SEO metadata sudah optimal

## Monitoring & Maintenance

### Monitoring
- Setup monitoring di Vercel (dashboards, analytics)
- Setup error tracking (Sentry, Vercel Analytics)
- Monitor database performance di Supabase

### Backup
- Setup automated backups di Supabase
- Backup database secara regular

### Updates
- Keep dependencies updated
- Monitor security updates
- Regular code review dan testing

## Troubleshooting

### Build Gagal
- Check build logs di Vercel dashboard
- Pastikan semua environment variables sudah di-set
- Test local build: `npm run build`

### Database Connection Error
- Verify Supabase URL dan API keys
- Check firewall/IP whitelist di Supabase
- Test connection dengan curl atau postman

### Performance Issues
- Check database indexes
- Implement caching strategy
- Use CDN untuk static assets
- Optimize images

## Contact & Support

Untuk bantuan deployment:
- Email: support@ansor-nu.org
- Documentation: nextjs.org, vercel.com, supabase.com
