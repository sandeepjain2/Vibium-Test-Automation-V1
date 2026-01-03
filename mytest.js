const fs = require('fs')
const { browserSync } = require('vibium')


// Launch a browser 
const vibe = browserSync.launch()

// Go to a website
vibe.go('https://caloriecalculatoronline.com/')
console.log('Loaded caloriecalculatoronline.com')

// Screenshot
const png = vibe.screenshot()
fs.writeFileSync('caloriecalculatoronline.png', png)
console.log('Saved caloriecalculatoronline.png')

// Click Demo button
const demoButton = vibe.find('#demoLoss')
console.log('Found button:', demoButton.text())
demoButton.click()
console.log('Clicked Demo button!')

// Close browser
vibe.quit()
console.log('Done!')