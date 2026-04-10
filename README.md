# RealEstate Buyer Portal

A full-stack buyer portal for a real-estate broker with user authentication and favourites management.

## Features

- **User Authentication**: JWT-based auth with secure password hashing (bcrypt)
- **Buyer Dashboard**: View user profile and role
- **Favourites Management**: Add, remove, and list favourite properties
- **Data Privacy**: Users can only see and modify their own favourites
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT tokens with bcrypt password hashing

## Prerequisites

- Node.js 18+ 
- MongoDB running locally (or use MongoDB Atlas)

## How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` (already configured for local MongoDB):
   ```
   MONGODB_URI=mongodb://localhost:27017/realstate
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   ```

3. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Example Flows

### Flow 1: Sign Up → Login → Add Favourite

1. Visit the home page at `/`
2. Click "Get Started" or go to `/login`
3. Click "Sign up" to switch to registration
4. Fill in:
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Password: `password123`
5. Click "Create Account"
6. You'll be automatically redirected to the dashboard
7. On the dashboard, fill in the "Add to Favourites" form:
   - Property ID: `PROP-001`
   - Property Name: `Modern Downtown Apartment`
   - Address: `123 Main St, New York`
   - Price: `450000`
8. Click "Add to Favourites"
9. See your new favourite in the "My Favourites" list

### Flow 2: Login → View Favourites → Remove Favourite

1. Go to `/login`
2. Enter your credentials:
   - Email: `john@example.com`
   - Password: `password123`
3. Click "Sign In"
4. View your existing favourites on the dashboard
5. Click the trash icon next to a property to remove it

### Flow 3: Multiple Users (Privacy Test)

1. Create User A (john@example.com) and add some favourites
2. Logout via the dashboard logout button
3. Create User B (jane@example.com) and add different favourites
4. Verify that each user only sees their own favourites

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login existing user

### Favourites (requires JWT token in Authorization header)
- `GET /api/favourites` - List user's favourites
- `POST /api/favourites` - Add a new favourite
- `DELETE /api/favourites?propertyId=xxx` - Remove a favourite

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── register/route.ts
│   │   └── favourites/route.ts
│   ├── dashboard/page.tsx    # Buyer dashboard
│   ├── login/page.tsx        # Login/Register page
│   ├── page.tsx              # Landing page
│   ├── globals.css
│   └── layout.tsx
├── components/ui/            # shadcn/ui components
├── lib/
│   ├── api.ts                # Frontend API client
│   ├── auth.ts               # JWT utilities
│   ├── db.ts                 # MongoDB connection
│   ├── validation.ts         # Zod schemas
│   └── models/
│       ├── User.ts           # User model
│       └── Favourite.ts      # Favourite model
└── .env.local                # Environment variables

```

## Security Features

- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens for stateless authentication
- Protected API routes (validate JWT)
- Users can only access their own data
- Input validation with Zod schemas

## License

MIT
