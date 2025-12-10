# FundCrew (Get Me A Chai)

FundCrew is a crowdfunding platform tailored for creators, allowing them to turn their passion into a sustainable career. It allows fans to support their favorite creators financially, similar to Patreon or Buy Me a Coffee, but with a focus on a premium, glassmorphic design and seamless user experience.

## Features

- **Creator Profiles**: Personalized pages where creators can showcase their work and receive support.
- **Direct Payments**: Fans can buy "chai" (coffees) for creators using Stripe integration.
- **Authentication**: Secure login via GitHub using NextAuth.js.
- **Dashboard**: Creators can view their earnings and supporter details.
- **Responsive Design**: A fully responsive interface designed with Tailwind CSS, ensuring a great experience on mobile and desktop.
- **Modern UI**: Features glassmorphism, smooth animations (Framer Motion), and a dark-themed aesthetic.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Payments**: [Stripe](https://stripe.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm, yarn, bun, or pnpm
- A [MongoDB](https://www.mongodb.com/) database (local or Atlas)
- A [Stripe](https://stripe.com/) account

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/get-me-a-chai.git
   cd get-me-a-chai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add the following variables.

   ```env
   # Database Connection
   MONGODB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/fundcrew

   # NextAuth Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_generated_secret_key

   # GitHub OAuth Provider
   GITHUB_ID=your_github_client_id
   GITHUB_SECRET=your_github_client_secret

   # Stripe Configuration
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

   # Application Base URL (Required for Stripe Redirects)
   URL=http://localhost:3000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.
