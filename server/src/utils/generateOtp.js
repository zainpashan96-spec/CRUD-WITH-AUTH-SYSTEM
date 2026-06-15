
export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000);
}

export const generateOtpHtml = (otp) => {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>OTP</title>
  </head>
  <body
    style="
      width: 100%;
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    "
  >
    <div
      style="
        padding: 20px;
        background-color: aliceblue;
      "
    >
      <h1
        style="
          font-size: 2rem;
          font-weight: 500;
          line-height: 36px;
          text-align: center;
          color: green;
        "
      >
        Email Verification Code
      </h1>
      <p
        style="
          display: block;
          font-size: 1rem;
          font-weight: 400;
          line-height: 24px;
          text-align: center;
          color: rgb(54, 54, 54);
        "
      >
        Please confirm your email to activate your new account.
      </p>
      <h2
        style="
          font-size: 2rem;
          font-weight: 700;
          line-height: 48px;
          text-align: center;
          letter-spacing: 2px;
          color: black;
        "
      >
        ${otp}
      </h2>
    </div>
  </body>
</html>
`
}