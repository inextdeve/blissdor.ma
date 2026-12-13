export const DEFAULT_PAGE = 1
export const DEFAULT_PAGE_SIZE = 10
export const MAX_PAGE_SIZE = 100
export const MIN_PAGE_SIZE = 1
export const emailTemplate = (url: string) => `
        
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password | Blissdor</title>
</head>

<body style="margin:0; padding:0; background-color:#f7f6f2; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" border="0"
    style="background-color:#f7f6f2; padding:40px 15px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0" border="0"
          style="max-width:560px; background-color:#ffffff; border-radius:12px; overflow:hidden;">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding:40px 30px 25px;">
              <div style="font-size:30px; font-weight:bold; letter-spacing:3px; color:#25251f;">
                <img src="https://i.ibb.co/k29pQdrL/new-prjct-green.png" width="190px"/>
              </div>
              <div style="font-size:10px; letter-spacing:3px; color:#a18d6b; margin-top:8px;">
                Let's the nature take care of you
              </div>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 45px;">
              <div style="height:1px; background-color:#eae7df;"></div>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td align="center" style="padding:45px 35px 20px;">

              <div style="font-size:13px; letter-spacing:2px; color:#a18d6b; text-transform:uppercase; margin-bottom:18px;">
                Account Security
              </div>

              <h1 style="font-size:28px; line-height:36px; font-weight:500; color:#25251f; margin:0 0 18px;">
                Forgot your password?
              </h1>

              <p style="font-size:15px; line-height:26px; color:#77766f; margin:0 0 15px;">
                Hello,
              </p>

              <p style="font-size:15px; line-height:26px; color:#77766f; margin:0 0 30px;">
                We received a request to reset your Blissdor account password.
                No worries — it happens! Simply click the button below to create
                a new password and get back to enjoying your experience.
              </p>

              <!-- Reset Button -->
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" bgcolor="#25251f" style="border-radius:6px;">
                    <a href="${url}"
                      style="display:inline-block; padding:16px 38px; color:#ffffff;
                      text-decoration:none; font-size:13px; font-weight:bold;
                      letter-spacing:1.5px;">
                      RESET MY PASSWORD
                    </a>
                  </td>
                </tr>
              </table>

              <p style="font-size:13px; line-height:22px; color:#99978f; margin:30px 0 10px;">
                This password reset link will expire in 30 minutes.
              </p>

              <p style="font-size:13px; line-height:22px; color:#99978f; margin:0;">
                If you didn't request a password reset, you can safely ignore
                this email. Your password will remain unchanged.
              </p>

            </td>
          </tr>

          <!-- Alternative Link -->
          <tr>
            <td style="padding:25px 35px 35px;">
              <div style="height:1px; background-color:#eae7df; margin-bottom:25px;"></div>

              <p style="font-size:12px; line-height:20px; color:#99978f; text-align:center; margin:0 0 10px;">
                Button not working? Copy and paste this link into your browser:
              </p>

              <p style="font-size:12px; line-height:20px; text-align:center; word-break:break-all; margin:0;">
                <a href="${url}" style="color:#a18d6b;">
                  ${url}
                </a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background-color:#f2f0e9; padding:30px 25px;">

              <div style="font-size:19px; font-weight:bold; letter-spacing:3px; color:#25251f;">
                <img src="https://i.ibb.co/k29pQdrL/new-prjct-green.png" width="90px"/>
              </div>

              <p style="font-size:12px; color:#99978f; line-height:20px; margin:12px 0;">
                Thoughtfully made. Beautifully experienced.
              </p>

              <p style="font-size:11px; color:#aaa79e; line-height:18px; margin:15px 0 0;">
                © 2026 Blissdor. All rights reserved.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>

      `
