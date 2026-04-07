# HealingMonk - Online Physiotherapy Platform

A comprehensive Next.js website for online physiotherapy services with AI integration, featuring three role-based dashboards (Admin, Doctor, User) and intelligent appointment scheduling.

## Features

- Modern, responsive design inspired by FlexifyMe
- AI-powered chatbot for medical consultations
- Role-based dashboards:
  - **Admin Dashboard**: Manage users, doctors, and view statistics
  - **Doctor Dashboard**: Manage appointments, patients, and prescriptions
  - **User Dashboard**: Book appointments, view history, and chat with AI
- Secure authentication with Supabase
- Real-time appointment management
- Beautiful UI with shadcn/ui components

## Technology Stack

- **Framework**: Next.js 13 with App Router
- **Database**: Supabase (PostgreSQL)
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth
- **Icons**: Lucide React

## Prerequisites

1. Node.js 18+ installed
2. A Supabase account and project

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a Supabase project at https://supabase.com
2. The database schema has been automatically created with the migration
3. Get your Supabase credentials:
   - Go to Project Settings > API
   - Copy the Project URL
   - Copy the anon/public key

### 3. Environment Variables

Update the `.env.local` file with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

All other environment variables are already configured.

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see the application.

### 5. Build for Production

```bash
npm run build
npm run start
```

## Database Schema

The application uses the following tables:

### profiles
- User profiles with role-based access (admin, doctor, user)
- Linked to Supabase Auth

### doctors
- Doctor information including specialization and experience
- Linked to profiles table

### appointments
- Appointment bookings with status tracking
- Links patients to doctors
- Includes prescription and notes fields

### ai_chat_history
- Stores AI chatbot conversations
- Linked to user profiles

## User Roles

### Admin
- View platform statistics
- Manage all users and doctors
- Monitor all appointments
- Access: `/dashboard/admin`

### Doctor
- View assigned patients
- Manage appointments (confirm, complete, cancel)
- Add prescriptions and notes
- Access: `/dashboard/doctor`

### User/Patient
- Book appointments with doctors
- View appointment history
- Chat with AI assistant
- Access: `/dashboard/user`

## Key Pages

- `/` - Landing page with services and booking form
- `/signin` - Authentication (sign in/sign up)
- `/ai-chat` - AI-powered medical assistant
- `/dashboard/admin` - Admin dashboard
- `/dashboard/doctor` - Doctor dashboard
- `/dashboard/user` - User dashboard
- `/dashboard/user/book-appointment` - Appointment booking form

## Features in Detail

### AI Chatbot (Dr. Flex AI)
- Provides instant answers to common health questions
- Covers pain management, exercises, and general advice
- Saves conversation history for authenticated users
- Recommends booking appointments for personalized care

### Appointment System
- Select from available doctors
- Choose date and time slots
- Describe symptoms and concerns
- Real-time status updates (pending, confirmed, completed, cancelled)

### Dashboard Features

**Admin:**
- Total patients, doctors, and appointment counts
- Recent appointments list
- User management capabilities

**Doctor:**
- Today's appointment schedule
- Patient information and symptoms
- Add prescriptions and treatment notes
- Update appointment status

**User:**
- Appointment history with status
- View prescriptions and doctor notes
- Quick access to book new appointments
- AI assistant integration

## Color Scheme

- Primary: Purple (#9333EA)
- Secondary: Pink (#DB2777)
- Accent: Blue for completed items
- Status indicators: Yellow (pending), Green (confirmed), Blue (completed), Red (cancelled)

## Security

- Row Level Security (RLS) enabled on all tables
- Authentication required for sensitive operations
- Role-based access control
- Secure password handling via Supabase Auth

## Deployment

The application is configured for deployment on Netlify:

1. Connect your GitHub repository to Netlify
2. Add environment variables in Netlify dashboard
3. Deploy

Or deploy to Vercel:

```bash
vercel
```

## Support

For issues or questions:
- Email: healingmonk.notify@gmail.com
- Website: https://thehealingmonk.in

## License

All rights reserved © 2024 HealingMonk

---

## Quick Start Guide

### First Time Setup:

1. **Create Admin Account:**
   - Sign up at `/signin`
   - Manually update the role to 'admin' in Supabase database

2. **Add Doctors:**
   - Create doctor accounts via sign up
   - Update their role to 'doctor'
   - Add doctor profile in the `doctors` table

3. **Users Can Now:**
   - Sign up and book appointments
   - Chat with AI assistant
   - View their appointment history

### Creating Test Data:

```sql
-- Update user role to admin
UPDATE profiles SET role = 'admin' WHERE email = 'admin@example.com';

-- Insert a sample doctor
INSERT INTO doctors (profile_id, specialization, experience_years, qualifications, consultation_fee)
VALUES (
  'user-id-here',
  'Orthopedic Physiotherapy',
  10,
  ARRAY['MPTh', 'BOT'],
  50
);
```

## Customization

### Adding New Specializations:
Edit the Select component in booking form

### Modifying AI Responses:
Update the `getAIResponse` function in `/app/ai-chat/page.tsx`

### Changing Color Theme:
Update the color values in `tailwind.config.ts` and `app/globals.css`

---

**Built with care for HealingMonk** ❤️
