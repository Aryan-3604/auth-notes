import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export const sendOTP = async (email: string, otp: string) => {


  if (process.env.NODE_ENV === "development") {
    console.log("DEV OTP:", otp);
    return;
  }


  await resend.emails.send({
    from: "Notes App <no-reply@yourdomain.com>",
    to: email,
    subject: "Your OTP Code",
    html: `
      <h2>Email Verification</h2>
      <p>Your OTP is:</p>
      <h1>${otp}</h1>
      <p>Valid for 5 minutes</p>
    `,
  });
};
