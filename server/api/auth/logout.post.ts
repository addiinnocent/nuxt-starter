export default defineEventHandler(async (event) => {
  try {
    // Clear the auth cookie
    deleteCookie(event, 'auth-token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    })

    return {
      message: 'Logged out successfully'
    }
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal server error'
    })
  }
})