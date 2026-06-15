import { registerService, verifyOtpService, loginService, refreshTokenService, logoutService, logoutAllService, forgotPasswordService, resetPasswordService, googleLoginService } from "../services/auth.service.js";


// Sign up
export const register = async (req, res) => {
  try {
    const userData = req.body;

    const newUser = await registerService(userData);

    res.status(200).json({ message: "User register successfully. Please verify your email using OTP", user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Verify OTP
export const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;

    await verifyOtpService(otp);

    res.status(200).json({ message: "Your account is verified successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// login
export const login = async (req, res) => {
  try {
    const userData = req.body;

    const tokens = await loginService(userData, req.ip, req.headers["user-agent"]);

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    res.status(200).json({ message: "User login successfully", token: tokens.accessToken });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Refresh Token 
export const refreshToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const tokens = await refreshTokenService(refreshToken);

    res.cookie("refreshToken", tokens.newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    res.status(200).json({ token: tokens.accessToken });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// logout
export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    await logoutService(refreshToken);

    res.clearCookie("refreshToken");

    res.status(200).json({ message: "Logout successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// logout All
export const logoutAll = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    await logoutAllService(refreshToken);

    res.status(200).json()
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Forgot Password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    await forgotPasswordService(email);

    res.status(200).json({ message: "Forgot password" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Reset Password
export const resetPassword = async (req, res) => {
  try {
    const { otp, password, confirmPassword } = req.body;

    await resetPasswordService(otp, password, confirmPassword);

    res.status(200).json({ message: "Reset password successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Google login
export const googleLogin = async (req, res) => {
  try {
    const { credentials } = req.body;

    const tokens = await googleLoginService(credentials, req.ip, req.headers["user-agent"]);

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    res.status(200).json({ message: "Google login successfully", token: tokens.accessToken });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}