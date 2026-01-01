# Studify - Medical Study Planner

A comprehensive study planning application built with Next.js 14 and Supabase, designed specifically for medical students to organize their weekly study schedules, track progress, and manage study sessions with integrated timers.

## ✨ Features

### Core Functionality
- 🔐 **User Authentication** - Secure login/register with Supabase Auth
- 📚 **Course Management** - Create and organize multiple courses with custom colors
- 📅 **Weekly Study Planning** - Organize study weeks with custom date ranges
- ✅ **Task Management** - Create, complete, and track tasks for each day
- ⏱️ **Study Timer** - Built-in timer for tracking actual study sessions
- 📊 **Progress Visualization** - Weekly progress charts and statistics
- 🎯 **Topic Library** - Browse 100+ pre-loaded medical topics by specialty and level
- 📑 **Study Templates** - Import complete 59-day medical study plan templates
- 📦 **Archive System** - Archive completed courses to keep workspace clean

### Advanced Features
- 🔄 **Real-time Sync** - Auto-save with Supabase real-time synchronization
- 📈 **Visual Analytics** - Line graphs and bar charts for progress tracking
- 🎨 **Custom Theming** - Color-coded courses for easy identification
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Optimized Performance** - Fast loading with efficient data fetching
- 🔒 **Row-Level Security** - Your data is private and secure

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Authentication**: Supabase Auth with JWT

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Supabase account (free tier works perfectly)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd studify
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Choose a project name and strong database password
3. Select a region close to your users
4. Wait for project initialization (~2 minutes)

### 4. Create Database Schema

#### Step A: Main Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `database-schema.sql`
4. Click **Run** to execute

This creates:
- User profiles table
- Courses table with color theming
- Study weeks table
- Daily plans table
- Tasks table
- All RLS policies for data security
- Indexes for performance
- Automatic triggers for timestamps
- Auto-creation of user profiles on signup

#### Step B: Template System (Optional but Recommended)

1. Create a new query in SQL Editor
2. Copy contents of `template-schema.sql`
3. Click **Run** to execute

This adds:
- Study plan templates system
- Template weeks, daily plans, and tasks
- Import function to copy templates to courses

#### Step C: Template Data (Optional)

1. Create a new query in SQL Editor
2. Copy contents of `templateData.sql`
3. Click **Run** to execute

This imports:
- Complete 59-day medical study plan
- 9 weeks of structured content
- 400+ pre-loaded tasks covering all major medical topics

#### Step D: Topic Library (Optional but Recommended)

1. Create a new query in SQL Editor
2. Copy contents of `topic_library_schema.sql`
3. Click **Run** to execute

This adds:
- Topic categories (15 medical specialties)
- 100+ pre-loaded medical topics
- Filterable by specialty (Medicine/Surgery) and level (M1/M2S2/M3/S3)

### 5. Configure Environment Variables

1. In Supabase dashboard, go to **Project Settings** → **API**
2. Copy your **Project URL** and **anon public** key
3. Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

**Important**: Never commit `.env.local` to version control!

### 6. Configure Supabase Authentication

1. In Supabase dashboard, go to **Authentication** → **URL Configuration**
2. Set the following URLs:

**For Development:**
```
Site URL: http://localhost:3000
Redirect URLs:
  - http://localhost:3000/api/auth/callback
  - http://localhost:3000/dashboard
```

**For Production (after deployment):**
```
Site URL: https://your-domain.com
Redirect URLs:
  - https://your-domain.com/api/auth/callback
  - https://your-domain.com/dashboard
```

### 7. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the Studify landing/login page!

## 📁 Project Structure

```
studify/
├── app/
│   ├── login/
│   │   └── page.tsx                 # Login page
│   ├── register/
│   │   └── page.tsx                 # Registration page
│   ├── dashboard/
│   │   ├── page.tsx                 # Courses dashboard
│   │   └── [courseId]/
│   │       └── page.tsx             # Course planner view
│   ├── settings/
│   │   └── page.tsx                 # User settings
│   ├── api/
│   │   └── auth/
│   │       └── callback/
│   │           └── route.ts         # OAuth callback handler
│   └── layout.tsx                   # Root layout
│
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx            # Login form with validation
│   │   └── RegisterForm.tsx         # Registration form
│   ├── courses/
│   │   ├── CourseCard.tsx           # Course display card
│   │   └── AddCourseForm.tsx        # Create new course
│   ├── planner/
│   │   ├── DayCard.tsx              # Individual day with timer
│   │   ├── TaskList.tsx             # Task CRUD operations
│   │   ├── TopicBrowser.tsx         # Browse medical topics
│   │   ├── TemplateBrowser.tsx      # Import study templates
│   │   ├── WeekProgress.tsx         # Progress visualization
│   │   ├── WeekSelector.tsx         # Week navigation
│   │   └── WeekManager.tsx          # Add/edit/delete weeks
│   └── ui/
│       └── ConfirmDialog.tsx        # Reusable confirmation modal
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Browser Supabase client
│   │   ├── server.ts                # Server Supabase client
│   │   └── middleware.ts            # Auth middleware config
│   ├── hooks/
│   │   ├── useAuth.ts               # Authentication hook
│   │   ├── useCourses.ts            # Course management
│   │   ├── usePlanner.ts            # Planner data & operations
│   │   ├── useTemplates.ts          # Template operations
│   │   ├── useTopics.ts             # Topic library access
│   │   └── useCourseStats.ts        # Course statistics
│   └── utils/
│       └── toast.ts                 # Toast notifications
│
├── middleware.ts                     # Route protection
├── database-schema.sql               # Main database schema
├── template-schema.sql               # Templates system schema
├── templateData.sql                  # Pre-loaded template data
├── topic_library_schema.sql          # Topic library schema
└── .env.local                        # Environment variables (create this)
```

## 📖 Usage Guide

### Getting Started

#### 1. Create Your Account
- Navigate to `/register`
- Enter your full name, email, and password
- Click "Create Account"
- You'll be automatically redirected to the dashboard

#### 2. Create Your First Course
- Click "Add New Course" on the dashboard
- Enter course name (e.g., "Human Anatomy")
- Add optional description
- Choose a color theme (8 colors available)
- Click "Add Course"

#### 3. Add Study Weeks

**Option A: Import Template (Recommended)**
- Click "Browse Templates" button
- Select "Medical School Study Plan (Jan-Feb 2026)"
- Choose your start date
- Click "Import Template"
- 9 weeks with 400+ tasks will be created automatically!

**Option B: Create Custom Weeks**
- Click "Add New Week"
- Enter week title (or leave blank for auto-naming)
- Select number of weeks to add (1-20)
- Choose start date
- Click "Add Week"

### Daily Workflow

#### Managing Tasks

**Add Tasks Manually:**
1. Click edit icon on any day card
2. Click "Add Task"
3. Choose "Enter Manually"
4. Type task names (one per line)
5. Press Ctrl+Enter or click "Add"

**Add Tasks from Topic Library:**
1. Click edit icon on any day card
2. Click "Add Task"
3. Choose "Browse Topics"
4. Filter by specialty (Medicine/Surgery) and level
5. Select topics (checkboxes)
6. Click "Add Selected"

**Complete Tasks:**
- Click the checkbox next to any task
- Task will be marked with strikethrough
- Progress updates automatically

**Delete Tasks:**
- Click edit icon on day card
- Hover over task
- Click trash icon
- Confirm deletion

#### Study Timer

**Start a Study Session:**
1. Click play (▶) button on any day card
2. Timer starts counting
3. Continue studying...
4. Click pause (⏸) to pause
5. Click play again to resume

**Save Your Session:**
1. Click stop (⏹) button
2. Session time is automatically added to total study hours
3. Timer resets for next session

**Note:** Timer persists in browser storage, so it continues even if you refresh the page!

#### Track Study Hours Manually

In edit mode:
1. Click edit icon on day card
2. Enter hours and minutes in the inputs
3. Press Enter or click outside to save
4. View formatted time in the summary

### Weekly Progress

View your progress at the top of each course page:

**Weekly Progress Chart:**
- Line graph showing daily completion rates
- Hover over points to see exact percentages
- Sunday through Saturday labeled

**Total Study Time Chart:**
- Bar chart showing hours per day
- Visual comparison across the week
- Hover to see exact time per day

**Statistics:**
- Overall completion percentage
- Total study time for the week
- Completed vs. remaining tasks per day

### Course Management

**Archive a Course:**
1. Hover over course card
2. Click archive icon (yellow)
3. Course moves to archived view
4. Click "Show Archived" to view

**Unarchive a Course:**
1. Click "Show Archived" button
2. Hover over archived course
3. Click restore icon (green)
4. Course returns to active courses

**Delete a Course:**
1. Hover over course card
2. Click delete icon (red)
3. Confirm deletion
4. **Warning:** This permanently deletes all weeks, tasks, and data!

### Editing Weeks

**Edit Week Details:**
1. Hover over week button
2. Click edit icon (blue pencil)
3. Modify title, start date, or end date
4. Click checkmark to save
5. Click X to cancel

**Delete a Week:**
1. Hover over week button
2. Click X icon (red)
3. Confirm deletion
4. Week and all its tasks are permanently deleted

## ⚙️ Configuration

### Customizing the Application

#### Change Color Themes
Edit `PRESET_COLORS` array in `components/courses/AddCourseForm.tsx`:
```typescript
const PRESET_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#14B8A6', // Teal
  '#F97316', // Orange
];
```

#### Modify Day Labels
Edit `dayLabels` array in `app/dashboard/[courseId]/page.tsx`:
```typescript
const dayLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
```

#### Add More Topics
Insert into the `topics` table via SQL:
```sql
INSERT INTO public.topics (category_id, topic_title, specialty, level)
VALUES (
  'category-uuid-here',
  'New Topic Title',
  'Medicine', -- or 'Surgery' or 'Both'
  'M1' -- or 'M2S2', 'M3', 'S3', 'All'
);
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-repo-url
git push -u origin main
```

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables:**
   - In Vercel project settings
   - Go to "Environment Variables"
   - Add both variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

5. **Update Supabase URLs:**
   - Go to Supabase dashboard
   - Authentication → URL Configuration
   - Update Site URL: `https://your-app.vercel.app`
   - Add Redirect URL: `https://your-app.vercel.app/api/auth/callback`

### Deploy to Other Platforms

**Netlify:**
- Similar to Vercel
- Add environment variables in site settings
- Update Supabase redirect URLs

**Railway:**
- Connect GitHub repository
- Add environment variables
- Update Supabase redirect URLs

## 🐛 Troubleshooting

### Common Issues

#### "Not authenticated" error
**Causes:**
- Environment variables not set correctly
- Supabase project inactive
- RLS policies not enabled

**Solutions:**
1. Check `.env.local` has correct values
2. Verify Supabase project is active
3. Run database schema SQL again
4. Clear browser cache and cookies
5. Try logging out and back in

#### Tasks not saving
**Causes:**
- Database connection issue
- RLS policies blocking inserts
- Network error

**Solutions:**
1. Check browser console for errors
2. Verify all database tables exist
3. Check RLS policies allow INSERT
4. Try refreshing the page
5. Check network tab for failed requests

#### Login redirect loops
**Causes:**
- Incorrect redirect URLs in Supabase
- Middleware configuration issue
- Cookie problems

**Solutions:**
1. Verify redirect URLs match exactly
2. Check middleware.ts configuration
3. Clear browser cookies
4. Use incognito mode to test
5. Check Supabase Auth logs

#### Timer not persisting
**Causes:**
- Browser storage disabled
- Incognito/private mode
- Storage quota exceeded

**Solutions:**
1. Enable browser localStorage
2. Use regular browser window
3. Clear browser storage
4. Check browser settings

#### Template import fails
**Causes:**
- Template schema not created
- Template data not loaded
- Database function missing

**Solutions:**
1. Run `template-schema.sql` again
2. Run `templateData.sql` again
3. Check Supabase logs for errors
4. Verify `import_template_to_course` function exists

### Getting Help

1. **Check Console:** Open browser DevTools (F12) → Console tab
2. **Check Network:** DevTools → Network tab for failed requests
3. **Check Supabase Logs:** Dashboard → Logs for server errors
4. **Search Issues:** Check GitHub issues for similar problems
5. **Create Issue:** Provide error message, steps to reproduce, and screenshots

## 🔒 Security Notes

### Best Practices

- ✅ Never commit `.env.local` to version control
- ✅ Use environment variables for all secrets
- ✅ RLS policies protect all user data
- ✅ Passwords are hashed by Supabase Auth
- ✅ JWTs expire automatically
- ✅ HTTPS enforced in production

### Row Level Security (RLS)

All tables have RLS policies that ensure:
- Users can only view their own data
- Users can only modify their own data
- No cross-user data leakage
- Admin access requires service role key

## 🎯 Future Enhancements

### Planned Features

- [ ] Drag-and-drop task reordering
- [ ] Task priority levels (High/Medium/Low)
- [ ] Task categories with color tags
- [ ] Study streak tracking and gamification
- [ ] Pomodoro timer integration
- [ ] Export study schedule to PDF/Excel
- [ ] Calendar view (month/year view)
- [ ] Mobile native apps (iOS/Android)
- [ ] Collaborative study groups
- [ ] Task templates by subject
- [ ] AI-powered study recommendations
- [ ] Integration with calendar apps (Google Calendar, Outlook)
- [ ] Study analytics dashboard with insights
- [ ] Spaced repetition algorithm integration
- [ ] Study goal setting and tracking
- [ ] Dark mode theme

### Community Contributions

We welcome contributions! Feel free to:
- Report bugs via GitHub issues
- Suggest features
- Submit pull requests
- Improve documentation
- Share study templates

## 📄 License

MIT License

Copyright (c) 2026 Studify

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Database by [Supabase](https://supabase.com/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Inspired by medical students worldwide studying hard for their exams


**Happy Studying! 📚✨**

*Built with ❤️ for medical students by medical students*