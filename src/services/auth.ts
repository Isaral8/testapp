export const loginUser = async (
  email: string,
  password: string
) => {

  if (
    email === 'admin@gmail.com' &&
    password === '123456'
  ) {
    return {
      success: true,
      token: 'demo-jwt-token',
    };
  }

  return {
    success: false,
    message: 'Invalid credentials',
  };
};