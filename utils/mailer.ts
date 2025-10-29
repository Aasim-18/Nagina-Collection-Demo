import { MailtrapClient } from "mailtrap";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";


export const sendEmail = async ({email, emailType, userId}: any) => {

 try {
     const hashedToken = await bcrypt.hash(userId.toString(), 10);

     if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
     } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
     }

     


  const client = new MailtrapClient({ token: process.env.MAILTRAP_TOKEN });

await client.send({
  from: { email: "hello@example.com" },
  to: [{ email: "user@example.com" }],
  subject: "Welcome!",
  text: "Hello from Mailtrap!",
});
 
  } catch (error: any) {
    throw new Error(error);
  }

}

