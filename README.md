# Cricket Team Manager

A comprehensive cricket team management application built with Next.js and MongoDB.

## Features

- **Player Management**: Add and manage cricket players with details like name, age, weight (priority), skill level, and position
- **Daily Attendance**: Track which players are attending each day
- **Team Selection**: Two captains login and alternately select players to create balanced teams
- **Weight-Based Selection**: Players are shown in pairs based on weight/priority for fair team distribution
- **Captain Authentication**: Secure login system for team captains

## Database Collections

The application uses MongoDB with the following collections:

### 1. Players
- `name`: Player name
- `age`: Player age
- `weight`: Priority/skill weight (used for sorting)
- `skillLevel`: Beginner, Intermediate, Advanced, Expert
- `position`: Batsman, Bowler, All-Rounder, Wicket-Keeper
- `isActive`: Boolean to soft-delete players

### 2. Captains
- `name`: Captain name
- `email`: Unique email for login
- `password`: Hashed password

### 3. Attendance
- `date`: Date of attendance
- `players`: Array of player IDs who attended
- `totalPlayers`: Count of attending players

### 4. Teams
- `date`: Date teams were created
- `captain1`, `captain2`: Captain IDs
- `team1`, `team2`: Team objects with name, captain, and player arrays
- `isComplete`: Boolean indicating if selection is complete

## Setup Instructions

1. **Install MongoDB**: Make sure MongoDB is running on `mongodb://localhost:27017`

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**: Update `.env.local` with your MongoDB URI if different:
   ```
   MONGODB_URI=mongodb://localhost:27017/cricket
   JWT_SECRET=your-secret-key-change-this-in-production
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

5. **Access Application**: Open [http://localhost:3000](http://localhost:3000)

## Usage Workflow

1. **Register Captains**: Go to "Register Captain" to create captain accounts
2. **Add Players**: Use "Manage Players" to add all cricket players
3. **Mark Attendance**: Before each game, mark which players are present that day
4. **Team Selection**: 
   - Both captains login
   - System shows two player cards at a time (based on weight)
   - Captain 1 selects a player, the other is auto-assigned to Captain 2
   - Captain 2 then selects first from the next pair
   - Process continues until all players are assigned

## API Routes

- `POST /api/auth/register` - Register new captain
- `POST /api/auth/login` - Captain login
- `GET /api/players` - Get all active players
- `POST /api/players` - Add new player
- `GET /api/attendance?date=YYYY-MM-DD` - Get attendance for date
- `POST /api/attendance` - Mark attendance
- `POST /api/teams` - Create teams
- `GET /api/teams?date=YYYY-MM-DD` - Get teams for date

## Technologies Used

- Next.js 16
- React 19
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Default Port

The application runs on port 3000 by default.


This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
