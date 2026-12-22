const express = require('express');
const router = express.Router();
const AuthController = require('./auth.controller');
const { protect } = require('../../middlewares/auth.middleware');
const rateLimit = require('express-rate-limit');

// Brute-force / email-spam guard for the unauthenticated endpoints (per IP)
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 60, standardHeaders: true, legacyHeaders: false, message: { status: 'error', message: 'Too many attempts. Please try again later.' } });

// Public routes
router.post('/register', authLimiter, AuthController.register);
router.post('/signup', authLimiter, AuthController.signupAlias);
router.post('/login', authLimiter, AuthController.login);
router.post('/signin', authLimiter, AuthController.signinAlias);
router.post('/verify-login-otp', authLimiter, AuthController.verifyLoginOTP);
router.post('/send-verification-otp', authLimiter, AuthController.sendVerificationOTP);
router.post('/resend-otp', authLimiter, AuthController.resendOTP);
router.post('/verify-email', authLimiter, AuthController.verifyEmail);
router.post('/verify-otp', authLimiter, AuthController.verifyOtpAlias);
router.post('/forgot-password', authLimiter, AuthController.forgotPassword);
router.post('/resend-forgot-password-otp', authLimiter, AuthController.resendForgotPasswordOTP);
router.post('/reset-password', authLimiter, AuthController.resetPassword);

// Protected routes
router.get('/me', protect, AuthController.getMe);
router.put('/update-profile', protect, AuthController.updateProfile);
router.put('/change-password', protect, AuthController.changePassword);
router.put('/change-email', protect, AuthController.changeEmail);
router.put('/profile-photo', protect, AuthController.updateProfilePhoto);

// Stateless logout endpoint for client-side token/session cleanup
router.post('/logout', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'success',
    message: 'Logged out successfully',
  });
});

module.exports = router;
