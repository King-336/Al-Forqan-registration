# Al Forqan Quran School - GitHub Pages Version

This is the GitHub Pages version of the Al Forqan Quran School registration system. This version is designed for static hosting on GitHub Pages.

## 🚀 Quick Start for GitHub Pages

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it: `al-forqan-registration` (or your preferred name)
3. Make it **Public** (required for GitHub Pages)
4. Click **Create repository**

### Step 2: Upload Files
1. Click **Add file** → **Upload files**
2. Upload all files from this directory:
   - `index.html`
   - `styles.css`
   - `script.js`
3. Commit changes

### Step 3: Enable GitHub Pages
1. Go to **Settings** → **Pages**
2. Source: Deploy from a branch
3. Branch: `main` → `/ (root)`
4. Click **Save**

### Step 4: Access Your Site
Your site will be available at:
`https://YOUR_USERNAME.github.io/al-forqan-registration/`

## 📋 Features

### ✅ What This Version Includes
- **Registration Form**: Complete student registration
- **Queue Display**: View registration queue
- **Local Storage**: Data saved in browser
- **Responsive Design**: Works on all devices
- **Modern UI**: Professional appearance

### ⚠️ Limitations (GitHub Pages)
- **No Server**: Static hosting only
- **Local Data**: Each user sees their own data
- **No Admin Protection**: No password protection
- **No Real-time Sync**: Data not shared between users

## 🔄 Data Management

### For Parents
- Fill out registration form
- Data saved locally in their browser
- Can view their own queue

### For Administrators
- Each administrator sees their own local data
- Export data for backup
- Manual data consolidation needed

## 🛠️ Customization

### Change School Name
Edit `index.html` line 18:
```html
<h1 class="text-2xl font-bold text-gray-800">Your School Name</h1>
```

### Modify Reading Levels
Edit `index.html` lines 77-81:
```html
<option value="beginner">Your Level 1</option>
<option value="knows-little">Your Level 2</option>
<!-- Add more levels as needed -->
```

### Update Styling
Edit `styles.css` for custom colors and design

## 📱 Mobile Optimization

This version is fully responsive:
- ✅ Works on smartphones
- ✅ Tablet compatible
- ✅ Desktop optimized

## 🔧 Advanced Setup

### Custom Domain
1. Go to repository **Settings** → **Pages**
2. Add custom domain in "Custom domain" section
3. Configure DNS settings

### Analytics
Add Google Analytics or other tracking to `index.html`:
```html
<!-- Add before closing </head> tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
```

## 🆘 Troubleshooting

### Site Not Loading
- Check if repository is public
- Verify GitHub Pages is enabled
- Wait up to 10 minutes for deployment

### Data Not Saving
- Check browser localStorage permissions
- Try different browser
- Clear browser cache

### Styling Issues
- Verify all files uploaded correctly
- Check file names (case-sensitive)
- Clear browser cache

## 📞 Support

For issues:
1. Check GitHub Pages deployment status
2. Verify all files are uploaded
3. Test in different browsers
4. Check browser console for errors

---

**🌟 Perfect for:** Schools needing a simple, free registration form with basic functionality.
