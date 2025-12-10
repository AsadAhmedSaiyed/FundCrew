import NextAuth from "next-auth";
import User from "@/models/User.js";
import { connectDB } from "@/app/lib/db.js";
import GitHubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    // OAuth authentication providers...

    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if(account.provider == "github"){
        await connectDB();
        const currUser = await User.findOne({email:user.email})
        console.log(user)
        console.log(currUser)
        if(!currUser){
          const newUser = await User.create({
            email : user.email,
            username:user.email.split("@")[0],
          });
          user.name = newUser.username;
        }else{
          user.name = currUser.username;
        }
      }
      return true;
    },
  },
});

export { handler as GET, handler as POST };
