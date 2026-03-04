# AI Ethics Quiz for Consultants

A simple, single-page web quiz that assesses consultants' AI ethics stance and matches them to one of 5 profiles.

## Features

- 7 questions (6 multiple-choice + 1 interactive slider)
- 5 distinct consultant profiles
- Immediate results display
- Optional email opt-in with Substack integration
- Mobile-responsive design
- Zero dependencies, runs locally

## Quick Start

### Running Locally

1. **Open the quiz**
   - Simply open `index.html` in your web browser
   - Or use a local server: `python -m http.server 8000` and visit `http://localhost:8000`

2. **Test the quiz**
   - The quiz will work with placeholder content
   - Complete all 7 questions to see the results

### Customizing Your Quiz

You need to customize two main files:

#### 1. Add Your Questions and Profiles (`data.js`)

Open `data.js` and replace the placeholder content with your actual questions and profile descriptions.

**For Multiple-Choice Questions:**
```javascript
{
    id: 1,
    type: "multiple-choice",
    scenario: "Your ethical scenario here",
    question: "What would you do?",
    answers: [
        {
            text: "First option",
            profiles: {
                transparent_partner: 3,      // Strong match (3 points)
                pragmatic_strategist: 1      // Weak match (1 point)
            }
        },
        // ... 3 more answers
    ]
}
```

**Scoring Strategy:**
- Assign 3 points for strong alignment with a profile
- Assign 2 points for moderate alignment
- Assign 1 point for weak alignment
- Each answer can map to multiple profiles

**The Slider Question (Question 3):**
This is already configured with your specified question. The slider ranges from 0-100 and maps to profiles based on value ranges.

#### 2. Configure Substack (`config.js`)

Open `config.js` and add your Substack publication details:

```javascript
substack: {
    enabled: true,
    publicationUrl: 'https://yourpublication.substack.com',
    embedFormId: 'your-form-id'
}
```

**Finding Your Substack Form ID:**
1. Log into your Substack dashboard
2. Go to Settings > Publication details
3. Find your embed form code or form ID
4. Copy the ID into `config.js`

**Testing Without Substack:**
Set `enabled: false` to disable email submissions during development.

## Customizing the Design

### Changing Colors and Fonts

Edit the CSS variables at the top of `styles.css`:

```css
:root {
    --primary-color: #2563eb;        /* Main brand color */
    --secondary-color: #64748b;      /* Secondary accents */
    --background: #ffffff;           /* Background color */
    --text-primary: #1e293b;         /* Main text color */
    --text-secondary: #64748b;       /* Secondary text */

    --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, ...;
    --border-radius: 8px;            /* Rounded corners */
}
```

### Changing Layout or Styling

All styles are organized by section in `styles.css`:
- Layout (container, screens)
- Typography (titles, text)
- Buttons
- Progress bar
- Questions (multiple-choice and slider)
- Results screen
- Email opt-in

## File Structure

```
ai_quiz/
├── index.html      # Main HTML structure (3 screens)
├── styles.css      # All styling (customize colors here)
├── quiz.js         # Quiz logic and scoring
├── data.js         # YOUR QUESTIONS AND PROFILES
├── config.js       # YOUR SETTINGS (Substack URL, etc.)
└── README.md       # This file
```

## How the Scoring Works

The quiz uses a **hybrid scoring system**:

1. **Multiple-Choice Questions (6 questions):**
   - Each answer assigns points to one or more profiles
   - Points accumulate as user answers questions
   - Higher points = stronger match to that profile

2. **Slider Question (1 question):**
   - User drags slider from 0-100
   - Value maps to a profile based on ranges:
     - 0-35: Transparent Partner
     - 36-45: Pragmatic Strategist
     - 46-65: Craftsmanship Guardian
     - 66-85: Thoughtful Skeptic
     - 86-100: Principled Abstainer
   - Assigns 5 points (strong weight) to matched profile

3. **Final Result:**
   - Profile with highest total score wins
   - Result displayed immediately on results screen

## Deploying Your Quiz

Once customized, deploy for free using any of these options:

### Option 1: GitHub Pages (Recommended)

1. Create a GitHub repository
2. Push your quiz files
3. Go to Settings > Pages
4. Select main branch, root folder
5. Your quiz will be live at `https://yourusername.github.io/repo-name`

### Option 2: Netlify

1. Create account at netlify.com
2. Drag and drop your `ai_quiz` folder
3. Your quiz will be live instantly at a Netlify URL

### Option 3: Vercel

1. Create account at vercel.com
2. Import your GitHub repo or drag and drop files
3. Your quiz will be live instantly

### Option 4: Simple Static Hosting

Any static file hosting service works:
- Cloudflare Pages
- Render
- Surge.sh
- Firebase Hosting

## Troubleshooting

### Quiz won't load
- Check browser console (F12) for errors
- Ensure all 6 files are in the same directory
- Try opening in a different browser

### Substack email not working
- Verify `enabled: true` in `config.js`
- Check your Substack publication URL is correct
- Make sure form ID is correctly entered
- Check browser console for CORS errors

### Slider not working
- Ensure Question 3 has `type: "slider"`
- Check that scoring ranges don't overlap
- Verify all 5 profiles are defined in data.js

### Results always show same profile
- Check your scoring weights in `data.js`
- Ensure different answers map to different profiles
- Verify slider ranges map to all 5 profiles
- Check browser console for scoring data

### Styling looks broken
- Ensure `styles.css` is in the same folder as `index.html`
- Check that the `<link>` tag in index.html is correct
- Try hard refresh (Cmd+Shift+R or Ctrl+Shift+R)

## Advanced Customization

### Adding More Questions

1. Add a new question object to `data.js`
2. Increment the total in question counter logic (automatic)
3. Ensure it follows the same format as existing questions

### Changing Number of Profiles

1. Add/remove profiles in `data.js`
2. Update question answers to map to new profiles
3. Update slider scoring ranges if needed

### Modifying Quiz Behavior

Edit settings in `config.js`:
```javascript
ui: {
    showProgressBar: true,              // Show/hide progress bar
    autoAdvanceMultipleChoice: true,    // Auto-advance vs Next button
    showScoreBreakdown: false           // Show score numbers on results
}
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## License

Free to use and customize for your consulting practice.

## Need Help?

Common issues:
1. **Can't customize questions**: Edit `data.js` directly, following the existing format
2. **Design changes not showing**: Hard refresh your browser (Cmd+Shift+R)
3. **Email not working**: Start with `enabled: false` in config.js, test quiz first
4. **Deployment issues**: All hosting services just need the 6 files uploaded

For Substack integration help, see [Substack's embed documentation](https://support.substack.com/hc/en-us/articles/360037466012-How-do-I-add-a-subscribe-form-to-my-website-).
