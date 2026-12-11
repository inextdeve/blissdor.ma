import { db } from '@/db'
import * as schema from '@/db/schema'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { sendEmail } from './email'

export const auth = betterAuth({
  user: {
    additionalFields: {
      gender: {
        type: 'string',
      },
      phone: {
        type: 'string',
      },
      address: {
        type: 'string',
      },
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, url, token }) => {
      await sendEmail({
        to: user.email,
        subject: 'Reset your password',
        text: `
        <h2>Reset your password</h2>
        <p>Click the link below to reset your password:</p>
        <a href="${url}">Reset password</a>
      `,
      })
    },

    revokeSessionsOnPasswordReset: true,
  },
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: { ...schema },
  }),
})
