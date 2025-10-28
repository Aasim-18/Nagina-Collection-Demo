import nodemailer from 'nodemailer';

export const sendEmail = async ({email, emailType, userId}) => {

  try {
    const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "maddison53@ethereal.email",
    pass: "jn7jnAPss4f63QBp6D",
  },
});
     const mailOption = {
        from: 'Aasim123@gmail.com',
    to: email,
    subject: emailType === "VERIFY_EMAIL" ? "Verify your email" : "Reset your password",
    html: "<b>Hello world?</b>", // HTML body
     }
    const mailResponce = await transporter.sendMail(mailOption);
    return mailResponce;

  } catch (error: any) {
    throw new Error(error);
  }

}

