# ⚡ Performance Optimization Guide

Having performance issues? Here's how to make it run smoothly!

## 🎯 Quick Fixes (Try These First)

### 1. Change Performance Mode
In the Settings panel, select:
- **Performance (Faster)** - Best for older devices
- **Balanced** - Good for most devices (default)
- **High Quality** - Only for powerful devices

### 2. Enable "Reduced Effects"
Check the "Reduced Effects" box:
- Fewer particles (balloons, fireworks, hearts)
- Less CPU/GPU usage
- Smoother performance

### 3. Turn Off Hand Landmarks
Uncheck "Show Hand Landmarks":
- Saves rendering time
- Big performance boost
- Gestures still work perfectly

### 4. Use Chrome or Edge
Best browsers for performance:
- ✅ Chrome (fastest)
- ✅ Edge (fastest)
- ⚠️ Firefox (good)
- ⚠️ Safari (slower on older Macs)

## 📊 Performance Modes Explained

### Performance Mode (Fastest)
- Lower camera resolution (640x480)
- Lite hand detection model
- Lower detection confidence
- **Best for:** Older laptops, slower devices
- **FPS:** 20-30 on most devices

### Balanced Mode (Default)
- Medium camera resolution (960x720)
- Lite hand detection model
- Standard detection confidence
- **Best for:** Average laptops/PCs
- **FPS:** 15-25 on most devices

### High Quality Mode
- Full camera resolution (1280x720)
- Better hand detection model
- Higher detection confidence
- **Best for:** Gaming PCs, new laptops
- **FPS:** 25-40 on powerful devices

## 🔧 Advanced Optimizations

### Close Other Apps
Free up resources:
```
✅ Close other browser tabs
✅ Close video editing software
✅ Close games
✅ Close other webcam apps
```

### Reduce Browser Zoom
If zoomed in:
- Press `Ctrl + 0` (Windows/Linux)
- Press `Cmd + 0` (Mac)
- Reset to 100% zoom

### Hardware Acceleration
Enable in browser:

**Chrome/Edge:**
1. Settings → System
2. Enable "Use hardware acceleration when available"
3. Restart browser

**Firefox:**
1. Settings → General → Performance
2. Uncheck "Use recommended performance settings"
3. Check "Use hardware acceleration when available"

### Update Graphics Drivers
Outdated drivers can cause slowness:
- Windows: Update via Device Manager
- Mac: Update macOS
- Linux: Update via package manager

## 📱 Mobile Optimization

### For Phones/Tablets:

1. **Use Performance Mode**
2. **Enable Reduced Effects**
3. **Turn off Hand Landmarks**
4. **Close all other apps**
5. **Reduce screen brightness** (saves battery)

### Expected Performance:
- Modern phones (2020+): 15-25 FPS
- Older phones: 10-15 FPS
- Tablets: 20-30 FPS

## 🎮 Settings for Different Devices

### Gaming PC / New Laptop
```
Performance Mode: High Quality
Reduced Effects: OFF
Show Landmarks: ON
Expected FPS: 30-60
```

### Average Laptop (3-5 years old)
```
Performance Mode: Balanced
Reduced Effects: OFF
Show Landmarks: OFF
Expected FPS: 20-30
```

### Older Laptop (5+ years old)
```
Performance Mode: Performance
Reduced Effects: ON
Show Landmarks: OFF
Expected FPS: 15-25
```

### Budget Phone / Older Phone
```
Performance Mode: Performance
Reduced Effects: ON
Show Landmarks: OFF
Expected FPS: 10-20
```

## 🐛 Troubleshooting

### Issue: Laggy video feed
**Solutions:**
1. Switch to Performance mode
2. Close other tabs
3. Restart browser
4. Try Chrome/Edge

### Issue: FPS dropping over time
**Cause:** Memory leak or effects accumulation

**Solutions:**
1. Refresh the page
2. Enable Reduced Effects
3. Clear browser cache
4. Close and reopen browser

### Issue: Gestures detected slowly
**Cause:** Low FPS affecting detection

**Solutions:**
1. Performance mode
2. Disable effects temporarily
3. Better lighting (helps detection)

### Issue: Browser freezing
**Cause:** Too much processing

**Solutions:**
1. Reduce effects
2. Performance mode
3. Close other apps
4. Restart computer

## 📈 Performance Monitoring

### Check Your FPS
Look at top-right corner of video:
- 🟢 **25+ FPS** - Great!
- 🟡 **15-25 FPS** - Good
- 🔴 **<15 FPS** - Adjust settings

### Browser Console
Press F12 and check for:
- Errors (red text)
- Warnings (yellow text)
- Performance issues

## 💡 Pro Tips

### 1. Good Lighting = Better Performance
- Well-lit room helps detection
- Less processing needed
- Faster gesture recognition

### 2. Solid Background
- Plain wall behind you
- Less for AI to process
- Better hand detection

### 3. Optimal Distance
- 1-3 feet from camera
- Easier to detect hands
- Less CPU usage

### 4. Limit Active Effects
- One gesture at a time
- Effects clear automatically
- Don't spam gestures

## 🔄 Reset to Defaults

If things get messy:
1. Refresh the page (F5)
2. Settings reset to:
   - Performance: Balanced
   - Reduced Effects: OFF
   - Landmarks: OFF (changed from ON)
   - Effects: ON

## 🌐 Browser-Specific Tips

### Chrome/Edge
- Best overall performance
- Enable GPU acceleration
- Clear cache regularly
- Close unused tabs

### Firefox
- Good performance
- May need hardware acceleration
- Check privacy settings aren't blocking

### Safari
- Slower on older Macs
- Works best on M1/M2/M3 Macs
- Update to latest macOS

## 📊 Benchmarks

Expected FPS by device:

| Device | Performance Mode | Balanced Mode | High Quality |
|--------|------------------|---------------|--------------|
| M1/M2/M3 Mac | 40-60 | 30-45 | 25-35 |
| Intel i7+ (2020+) | 35-50 | 25-35 | 20-30 |
| Intel i5 (2020+) | 30-40 | 20-30 | 15-25 |
| Older Laptops | 25-35 | 15-25 | 10-20 |
| Modern Phones | 20-30 | 15-20 | 10-15 |
| Older Phones | 15-20 | 10-15 | 5-10 |

## ✅ Optimization Checklist

- [ ] Set appropriate performance mode
- [ ] Enable reduced effects if needed
- [ ] Disable hand landmarks
- [ ] Close other tabs
- [ ] Use Chrome or Edge
- [ ] Enable hardware acceleration
- [ ] Good lighting setup
- [ ] Solid background
- [ ] 1-3 feet from camera
- [ ] Update browser
- [ ] Update graphics drivers

## 🎯 Recommended Settings by Use Case

### Just Testing Gestures
```
Performance: Performance mode
Reduced Effects: ON
Landmarks: OFF
Effects: ON
```

### Recording/Demo
```
Performance: Balanced
Reduced Effects: OFF
Landmarks: OFF
Effects: ON
```

### Development/Debugging
```
Performance: Balanced
Reduced Effects: ON
Landmarks: ON
Effects: ON
```

### Live Video Call
```
Performance: Performance
Reduced Effects: ON
Landmarks: OFF
Effects: ON
```

## 🚀 What Changed in Optimized Version

New features:
- ✅ **Performance Mode Selector** - 3 quality levels
- ✅ **Reduced Effects Mode** - 50% fewer particles
- ✅ **Adaptive Frame Skipping** - Skips rendering if FPS < 15
- ✅ **Lower Default Resolution** - For better performance
- ✅ **Optimized Particle Counts** - Balloons: 8→4, Fireworks: 30→15, Hearts: 12→6
- ✅ **Hand Landmarks OFF by Default** - Faster out of box

## 📝 Summary

**For Best Performance:**

1. **Settings:**
   - Performance Mode: Performance
   - Reduced Effects: ON
   - Hand Landmarks: OFF

2. **Browser:**
   - Use Chrome or Edge
   - Close other tabs
   - Enable hardware acceleration

3. **Environment:**
   - Good lighting
   - Solid background
   - 1-3 feet from camera

**Expected Result:** Smooth 20-30 FPS on most devices!

---

Still having issues? Try:
1. Refresh the page
2. Clear browser cache
3. Restart browser
4. Try different browser
5. Restart computer

**The app should run smoothly with these optimizations!** ⚡
