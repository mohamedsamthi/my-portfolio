# 📘 VISUAL STUDIO CODE - COMPLETE SETUP GUIDE

## 🎯 STEP-BY-STEP PORTFOLIO CREATION

### STEP 1️⃣: VS Code-ல Project Setup

#### 1.1 Visual Studio Code Open பண்ணுங்க

#### 1.2 New Folder உருவாக்குங்க
- `File` → `Open Folder`
- புதிய folder create பண்ணுங்க
- பெயர்: `my-portfolio` அல்லது `mohamed-portfolio`

#### 1.3 Folder Structure உருவாக்குங்க

VS Code-ல left side Explorer-ல:

```
my-portfolio/
├── index.html          (Main HTML file)
├── css/
│   └── style.css      (All CSS styles)
├── js/
│   └── script.js      (JavaScript code)
├── images/
│   ├── profile.jpg    (Your photo)
│   └── bg.jpg         (Background image)
└── assets/
    └── Mohamed_Samthi_CV.pdf
```

---

## STEP 2️⃣: Files உருவாக்குதல்

### File 1: index.html
**Location:** Root folder-ல
**How to create:** 
1. Explorer-ல `New File` icon click
2. பெயர்: `index.html`
3. கீழே உள்ள code paste பண்ணுங்க

### File 2: style.css
**Location:** `css` folder-க்குள்
**How to create:**
1. முதல்ல `css` folder உருவாக்குங்க (New Folder)
2. அதுக்குள்ள `style.css` file create பண்ணுங்க
3. CSS code paste பண்ணுங்க

### File 3: script.js
**Location:** `js` folder-க்குள்
**How to create:**
1. `js` folder உருவாக்குங்க
2. அதுக்குள்ள `script.js` file create பண்ணுங்க
3. JavaScript code paste பண்ணுங்க

---

## STEP 3️⃣: Code Files Order

### 📄 FILE 1: index.html
இது தான் முதல் file. இதுல தான் எல்லாமே link பண்ணணும்.

### 🎨 FILE 2: css/style.css
எல்லா styles-ம் இந்த file-ல.

### ⚡ FILE 3: js/script.js
எல்லா animations, interactions இந்த file-ல.

---

## STEP 4️⃣: Images எப்படி Add பண்றது

### 4.1 images folder-ல:
1. உங்க photo-வை copy பண்ணி paste பண்ணுங்க
2. பெயர் மாத்துங்க: `profile.jpg` or `profile.png`

### 4.2 HTML-ல image path update பண்ணுங்க:
```html
<!-- Before -->
<img src="/api/placeholder/400/500" alt="Mohamed">

<!-- After -->
<img src="images/profile.jpg" alt="Mohamed Samthi">
```

---

## STEP 5️⃣: VS Code Extensions (Optional)

Install பண்ண recommended extensions:

1. **Live Server** - Right click → Open with Live Server
2. **Prettier** - Code formatting
3. **Auto Rename Tag** - HTML tag rename
4. **HTML CSS Support** - Better autocomplete
5. **JavaScript (ES6)** - JS snippets

---

## STEP 6️⃣: Testing

### Option A: Live Server
1. `index.html` file-ல right click
2. `Open with Live Server` select பண்ணுங்க
3. Browser-ல auto open ஆகும்

### Option B: Direct Browser
1. `index.html` file right click
2. `Reveal in File Explorer`
3. File-ஐ double click
4. Browser-ல open ஆகும்

---

## STEP 7️⃣: Customization

### Personal Info மாத்த:

#### index.html-ல:
```html
<!-- Line 60-65: Your name -->
<h1>Your Name Here</h1>

<!-- Line 150-155: Email -->
<a href="mailto:your-email@gmail.com">

<!-- Line 180-190: Phone -->
<a href="tel:+94XXXXXXXXX">

<!-- Line 200-210: Social Links -->
<a href="https://github.com/your-username">
<a href="https://linkedin.com/in/your-profile">
```

### Colors மாத்த:

#### style.css-ல (Top-ல):
```css
:root {
  --primary-color: #00d4ff;  /* Your color */
  --secondary-color: #6366f1; /* Your color */
}
```

### Skills Update பண்ண:

#### index.html-ல Skills section-ல:
```html
<div class="skill-item">
  <span class="skill-name">Your Skill</span>
  <span class="skill-level">90%</span>
  <div class="skill-bar" data-progress="90"></div>
</div>
```

---

## STEP 8️⃣: Common Issues & Solutions

### Issue 1: Images காட்டல
**Solution:** 
- Path சரியா இருக்கா check பண்ணுங்க
- Forward slash use பண்ணுங்க: `images/profile.jpg`

### Issue 2: CSS load ஆகல
**Solution:**
```html
<!-- Correct path -->
<link rel="stylesheet" href="css/style.css">
```

### Issue 3: JavaScript work ஆகல
**Solution:**
```html
<!-- Script-ஐ body close-க்கு முன்னாடி add பண்ணுங்க -->
<script src="js/script.js"></script>
</body>
```

### Issue 4: Fonts load ஆகல
**Solution:**
- Internet connection check பண்ணுங்க
- Google Fonts link HTML head-ல இருக்கா பாருங்க

---

## STEP 9️⃣: File Saving Tips

### VS Code-ல Auto Save Enable பண்ண:
1. `File` → `Preferences` → `Settings`
2. Search: `Auto Save`
3. Select: `afterDelay`

---

## STEP 🔟: Keyboard Shortcuts

### Useful VS Code Shortcuts:

```
Ctrl + S          = Save file
Ctrl + /          = Comment/Uncomment
Ctrl + D          = Select next occurrence
Alt + Up/Down     = Move line up/down
Ctrl + Shift + K  = Delete line
Ctrl + B          = Toggle sidebar
Ctrl + `          = Toggle terminal
F2                = Rename symbol
Ctrl + P          = Quick file open
```

---

## 📝 QUICK CHECKLIST

Before testing:
- [ ] All 3 files created (HTML, CSS, JS)
- [ ] CSS linked correctly in HTML
- [ ] JS linked correctly in HTML
- [ ] Images folder created
- [ ] Profile image added
- [ ] Personal info updated
- [ ] All paths using forward slash (/)
- [ ] No typos in file names
- [ ] Files saved (Ctrl + S)

---

## 🎨 PROJECT STRUCTURE VISUALIZATION

```
📁 my-portfolio/
│
├── 📄 index.html                 ← Main file (Open this first)
│
├── 📁 css/
│   └── 📄 style.css             ← All styles here
│
├── 📁 js/
│   └── 📄 script.js             ← All JavaScript here
│
├── 📁 images/
│   ├── 🖼️ profile.jpg           ← Your photo
│   ├── 🖼️ project1.jpg         ← Project images
│   ├── 🖼️ project2.jpg
│   └── 🖼️ bg.jpg               ← Background (optional)
│
└── 📁 assets/
    └── 📄 Mohamed_Samthi_CV.pdf ← Your CV
```

---

## 🚀 DEPLOYMENT OPTIONS

### Option 1: GitHub Pages (Free)
1. GitHub account create பண்ணுங்க
2. New repository create பண்ணுங்க
3. Files upload பண்ணுங்க
4. Settings → Pages → Enable
5. Your site live!

### Option 2: Netlify (Free)
1. netlify.com visit பண்ணுங்க
2. Drag & drop your folder
3. Site automatically published!

### Option 3: Vercel (Free)
1. vercel.com visit பண்ணுங்க
2. Import project
3. Deploy!

---

## 💡 PRO TIPS

### Tip 1: Version Control
```bash
# Terminal-ல type பண்ணுங்க
git init
git add .
git commit -m "Initial portfolio"
```

### Tip 2: Code Organization
- Comments add பண்ணுங்க
- Proper indentation maintain பண்ணுங்க
- Section-wise organize பண்ணுங்க

### Tip 3: Testing
- Different browsers-ல test பண்ணுங்க
- Mobile view test பண்ணுங்க (F12 → Toggle device)
- All links work ஆகுதா check பண்ணுங்க

### Tip 4: Performance
- Images-ஐ optimize பண்ணுங்க (TinyPNG.com)
- Unnecessary code remove பண்ணுங்க
- Console errors check பண்ணுங்க (F12)

---

## 🎯 NEXT FILES TO CREATE

Now download these 3 files I provided:
1. `portfolio.html` → Rename to `index.html`
2. `portfolio-style.css` → Move to `css/style.css`
3. `portfolio-script.js` → Move to `js/script.js`

Then follow this guide step by step!

---

## ❓ NEED HELP?

Common questions:

**Q: VS Code-ல file எப்படி உருவாக்குறது?**
A: Left side Explorer → New File icon (📄) → பெயர் type பண்ணுங்க

**Q: Folder எப்படி உருவாக்குறது?**
A: Left side Explorer → New Folder icon (📁) → பெயர் type பண்ணுங்க

**Q: Live Server எப்படி use பண்றது?**
A: Extensions → Install "Live Server" → Right click HTML → Open with Live Server

**Q: Colors எப்படி மாத்துறது?**
A: style.css file → :root section → color values change பண்ணுங்க

**Q: Images எங்க add பண்றது?**
A: images/ folder-ல copy paste பண்ணுங்க → HTML-ல path update பண்ணுங்க

---

**வெற்றி வாழ்த்துக்கள்! 🎉**

இந்த guide follow பண்ணினா நிச்சயம் portfolio ready ஆயிடும்!
