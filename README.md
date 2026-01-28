# 💪 Custom Workout Program Generator

A smart fitness program generator that creates personalized workout plans based on training frequency, available equipment, and priority muscle groups.

![Status](https://img.shields.io/badge/status-ready-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 🌟 Features

### Core Functionality
- **Personalized Programs**: 2-6 day training splits
- **Smart Exercise Selection**: 79+ exercises with equipment filtering
- **Priority Muscle Focus**: Extra volume for up to 3 target muscle groups
- **Rest Day Planning**: Optimized recovery schedules
- **Exercise Variations**: Swap exercises before exporting
- **Multiple Splits**: 2-3 options per training frequency

### Exercise Database
- **Compound & Isolation** movements
- **Equipment Options**: Bodyweight, dumbbells, barbells, bands, machines, full gym
- **Movement Patterns**: Push, pull, squat, hinge, etc.
- **Volume Tracking**: Primary + secondary muscle engagement

### Outputs
- **PDF Export**: Professional workout plans (with backend)
- **JSON Export**: Save and share programs
- **Print-Friendly**: Clean layouts for printing

---

## 🚀 Quick Start

### Option 1: GitHub Pages (Client-Side Only)
**Perfect for testing and basic use**

1. Upload `index.html` and `workout-generator.js` to GitHub
2. Enable GitHub Pages in repository settings
3. Visit your site!

See [GITHUB_PAGES_GUIDE.md](GITHUB_PAGES_GUIDE.md) for detailed instructions.

### Option 2: Full Stack (Python Backend)
**Includes real workout generation and PDF export**

**Backend:**
```bash
pip install flask flask-cors reportlab
python app.py
```

**Frontend:**
Update `API_URL` in `workout-generator.js` to your backend URL.

---

## 📋 File Overview

| File | Purpose |
|------|---------|
| `fitness_generator.py` | Core workout generation logic |
| `app.py` | Flask API for web deployment |
| `index.html` | Web interface |
| `workout-generator.js` | Frontend JavaScript |
| `GITHUB_PAGES_GUIDE.md` | Deployment instructions |
| `SQUARESPACE_INTEGRATION_GUIDE.md` | Alternative hosting guide |

---

## 🎯 How It Works

### 1. User Input
- Training days per week (2-6)
- Available equipment
- Priority muscles (0-3)
- Preferred training split

### 2. Program Generation
```
For each workout day:
├── Start with priority muscle compound exercise
├── Add compounds for other target muscles
├── Fill with isolation exercises
└── Balance volume across week (12-15 sets base, 18-20 priority)
```

### 3. Smart Selection
- Compounds prioritized at workout start
- Isolation for undertrained muscles (biceps, triceps, side delts)
- Score tracking: 18-25 per workout
  - Compounds = 1.5 points per set
  - Isolations = 1.0 point per set

### 4. Rest Day Optimization
- 2-day: Mon/Thu training
- 3-day: Mon/Wed/Fri
- 4-day: Mon-Tue, Thu-Fri with Wed rest
- 5-day: Mon-Fri
- 6-day: 3 on, 1 off pattern

---

## 📊 Example Splits

### 4-Day Upper/Lower
```
Day 1: Upper (Chest, Back, Shoulders, Arms)
Day 2: Lower (Quads, Hamstrings, Glutes)
Day 3: Rest
Day 4: Upper (Different exercises)
Day 5: Lower (Different exercises)
Day 6-7: Rest
```

### 6-Day Push/Pull/Legs
```
Day 1: Push (Chest, Shoulders, Triceps)
Day 2: Pull (Back, Biceps)
Day 3: Legs (Quads, Hamstrings, Glutes)
Day 4: Rest
Day 5: Push
Day 6: Pull  
Day 7: Legs
```

---

## 🛠️ Technical Stack

### Backend (Python)
- **Flask**: Web framework
- **ReportLab**: PDF generation
- **Flask-CORS**: Cross-origin requests

### Frontend
- **HTML5/CSS3**: Modern, responsive design
- **Vanilla JavaScript**: No framework dependencies
- **LocalStorage** (optional): Save preferences

### Deployment Options
- **GitHub Pages**: Free hosting for frontend
- **Heroku/Railway**: Python backend hosting
- **Vercel/Netlify**: Alternative frontend hosting

---

## 🔧 Configuration

### Volume Targets
```python
base_volume = 12-15 sets/week per muscle
priority_volume = 18-20 sets/week per muscle
```

### Workout Score
```python
TARGET_SCORE_MIN = 18
TARGET_SCORE_MAX = 25
compound_multiplier = 1.5
isolation_multiplier = 1.0
```

### Rep Ranges
```python
compound_exercises = "5-10 reps"
isolation_exercises = "8-12 reps"
```

---

## 📝 Customization

### Add New Exercises
In `fitness_generator.py`:
```python
EXERCISES["New Exercise"] = {
    "movement_pattern": "horizontal_push",
    "primary_muscle": "chest",
    "secondary_muscles": ["front_delts", "triceps"],
    "equipment": ["dumbbells"],
    "exercise_type": "compound"
}
```

### Create Custom Splits
```python
SPLIT_TEMPLATES[4]["Custom Split"] = {
    "day_1": ["chest", "triceps"],
    "day_2": ["back", "biceps"],
    "day_3": ["legs"],
    "day_4": ["shoulders", "arms"]
}
```

### Add Exercise Variations
```python
EXERCISE_VARIATIONS["Bench Press"] = [
    "Dumbbell Bench Press",
    "Push-ups",
    "Machine Chest Press"
]
```

---

## 🎨 Frontend Customization

### Change Theme Colors
In `index.html`:
```css
background: linear-gradient(135deg, #YOUR-COLOR-1 0%, #YOUR-COLOR-2 100%);
```

### Add Logo
```html
<img src="logo.png" alt="Logo" style="max-width: 200px;">
```

---

## 📱 Future Enhancements

### Planned Features
- [ ] User accounts & workout history
- [ ] Progress tracking
- [ ] Exercise video demonstrations
- [ ] Custom exercise database
- [ ] Workout timer
- [ ] Rest timer between sets
- [ ] Progressive overload tracking
- [ ] Mobile app (React Native/Flutter)

### Advanced
- [ ] AI-powered exercise selection
- [ ] Injury prevention recommendations
- [ ] Integration with fitness trackers
- [ ] Social features (share workouts)
- [ ] Workout analytics dashboard

---

## 🐛 Troubleshooting

### Common Issues

**PDF not generating?**
- Install reportlab: `pip install reportlab --break-system-packages`
- Check Python version (3.8+)

**Exercises not showing?**
- Verify equipment filter logic
- Check console for JavaScript errors

**Volume targets not met?**
- Increase exercise pool for specific muscles
- Add more isolation exercises

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

## 🤝 Contributing

Contributions welcome! Areas that need help:
- Additional exercises
- New training splits
- UI/UX improvements
- Bug fixes
- Documentation

---

## 📞 Support

- **Issues**: Open a GitHub issue
- **Questions**: Check the deployment guides
- **Feedback**: PRs welcome!

---

## 🎯 Project Roadmap

### Phase 1: Foundation ✅
- Core Python generator
- Exercise database
- Volume calculations
- PDF export

### Phase 2: Web Interface ✅
- HTML/CSS frontend
- Exercise swapping
- Rest day planning
- GitHub Pages deployment

### Phase 3: Full Stack (In Progress)
- Flask API
- Real-time generation
- Database integration
- User authentication

### Phase 4: Mobile
- React Native app
- Offline support
- Progress tracking
- Video demonstrations

---

## 💡 Tips for Users

1. **Start Conservative**: Choose fewer days if you're new to training
2. **Priority Muscles**: Select muscles you want to grow most
3. **Equipment Honest**: Only select equipment you actually have access to
4. **Rest Days**: Follow the recommended schedule for optimal recovery
5. **Exercise Swaps**: Use variations if an exercise doesn't work for you
6. **Progressive Overload**: Increase weight/reps over time

---

## 📊 Stats

- **79+ exercises** across all muscle groups
- **10 muscle groups** tracked
- **12 split options** (2-6 days)
- **Free & open source**

---

## 🙏 Acknowledgments

Built with:
- Python & Flask
- ReportLab for PDFs
- Vanilla JavaScript (no dependencies!)
- GitHub Pages (free hosting!)

---

**Made with ❤️ for the fitness community**

*Last Updated: January 2026*
