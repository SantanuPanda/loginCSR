import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Chrome, ArrowRight, Sparkles, Leaf, TreePine, Flower2, Recycle, Wind, Sun, Moon } from 'lucide-react';
import { toast } from "react-toastify";

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [focusedField, setFocusedField] = useState('');
  const [formErrors, setFormErrors] = useState({});

  // Eco icons for background animation
  const ecoIcons = [
    { Icon: Leaf, delay: '0s', position: 'top-20 left-20' },
    { Icon: TreePine, delay: '2s', position: 'top-40 right-32' },
    { Icon: Flower2, delay: '4s', position: 'bottom-32 left-16' },
    { Icon: Recycle, delay: '1s', position: 'bottom-20 right-20' },
    { Icon: Wind, delay: '3s', position: 'top-60 left-1/3' },
    { Icon: Sun, delay: '5s', position: 'bottom-40 right-1/3' },
  ];

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormErrors({});
    setFormData({ username: '', email: '', password: '' });
    setFocusedField('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.username.trim()) {
      errors.username = 'Username is required';
    }
    
    if (isSignUp && !formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (isSignUp && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }
    
    if (!formData.password.trim()) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Show error toast for form validation
      toast.error('Please fix the form errors and try again.');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log(isSignUp ? 'Sign Up' : 'Sign In', formData);
      
      // Show success message
      toast.success(`${isSignUp ? 'Account created' : 'Signed in'} successfully! 🌱`, {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      
      // Clear form after successful submission
      setFormData({ username: '', email: '', password: '' });
      
    } catch (error) {
      console.error('Auth error:', error);
      toast.error('Authentication failed. Please try again.', {
        position: "top-right",
        autoClose: 4000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden transition-all duration-700 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900' 
        : 'bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-100'
    }`}>
      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`fixed top-6 left-6 z-50 p-3 rounded-full shadow-lg backdrop-blur-sm border transition-all duration-500 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 ${
          isDarkMode
            ? 'bg-gray-800/80 border-gray-600 text-yellow-400 hover:bg-gray-700/80 focus:ring-yellow-400/30'
            : 'bg-white/80 border-gray-200 text-gray-600 hover:bg-white/90 focus:ring-blue-300/30'
        }`}
        title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        <div className="relative w-6 h-6">
          <Sun className={`absolute inset-0 w-6 h-6 transition-all duration-500 ${
            isDarkMode ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
          }`} />
          <Moon className={`absolute inset-0 w-6 h-6 transition-all duration-500 ${
            isDarkMode ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
          }`} />
        </div>
      </button>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse transition-colors duration-700 ${
          isDarkMode ? 'bg-blue-500/30' : 'bg-emerald-200'
        }`}></div>
        <div
          className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse transition-colors duration-700 ${
            isDarkMode ? 'bg-purple-500/30' : 'bg-blue-200'
          }`}
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse transition-colors duration-700 ${
            isDarkMode ? 'bg-emerald-500/30' : 'bg-purple-200'
          }`}
          style={{ animationDelay: "4s" }}
        ></div>
        
        {/* Eco-themed animated icons */}
        {ecoIcons.map(({ Icon, delay, position }, index) => (
          <div
            key={index}
            className={`absolute ${position} hover:opacity-60 transition-all duration-500 animate-bounce ${
              isDarkMode ? 'opacity-30 text-emerald-300' : 'opacity-20 text-emerald-400'
            }`}
            style={{ 
              animationDelay: delay,
              animationDuration: '3s'
            }}
          >
            <Icon className="w-8 h-8" />
          </div>
        ))}
      </div>

      <div className={`relative backdrop-blur-lg shadow-2xl rounded-3xl w-full max-w-4xl overflow-hidden grid md:grid-cols-2 border hover:shadow-3xl transition-all duration-700 ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-600/40' 
          : 'bg-white/80 border-white/40'
      }`}>
        {/* Left Side - Welcome Panel */}
        <div className={`hidden md:flex flex-col items-center justify-center p-12 text-white relative overflow-hidden transition-all duration-1000 ease-in-out transform ${
          isSignUp 
            ? isDarkMode 
              ? "bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700"
              : "bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600"
            : isDarkMode
              ? "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700"
              : "bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600"
        }`}>
          <div className={`absolute inset-0 ${isDarkMode ? 'bg-black/20' : 'bg-black/5'}`}></div>
          
          {/* Animated particles */}
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-2 h-2 rounded-full animate-bounce ${
                  isDarkMode ? 'bg-white/30' : 'bg-white/20'
                }`}
                style={{
                  top: `${20 + i * 10}%`,
                  left: `${10 + i * 15}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${3 + i * 0.5}s`
                }}
              ></div>
            ))}
          </div>
          
          <div className="relative z-10 text-center transform transition-all duration-1000">
            <div className="mb-8 transform transition-all duration-700">
              {isSignUp ? (
                <Leaf className={`w-16 h-16 mx-auto mb-4 animate-bounce ${
                  isDarkMode ? 'text-emerald-200' : 'text-emerald-100'
                }`} />
              ) : (
                <Sparkles className={`w-16 h-16 mx-auto mb-4 animate-pulse ${
                  isDarkMode ? 'text-blue-200' : 'text-blue-100'
                }`} />
              )}
            </div>
            
            <h2 className="text-4xl font-bold mb-6 transform transition-all duration-500">
              {isSignUp ? 'Welcome!' : 'Welcome Back!'}
            </h2>
            
            <p className="text-lg opacity-90 mb-8 leading-relaxed transform transition-all duration-700">
              {isSignUp
                ? 'Join our eco-friendly community and discover sustainable routes that make a difference.'
                : 'Welcome back to your green journey! Continue exploring eco-friendly routes.'}
            </p>
            
            <button
              onClick={toggleMode}
              className="group px-8 py-3 border-2 border-white rounded-full hover:bg-white hover:text-current transition-all duration-700 ease-in-out font-semibold flex items-center gap-2 mx-auto transform hover:scale-105 hover:shadow-2xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-white/30"
              style={{ color: isSignUp ? 'rgb(16 185 129)' : 'rgb(59 130 246)' }}
            >
              {isSignUp ? 'Already have an account?' : 'Create new account'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
            </button>
          </div>
        </div>

        {/* Form Side */}
        <div className={`p-8 md:p-12 backdrop-blur-sm md:rounded-l-none rounded-3xl transition-all duration-700 ${
          isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'
        }`}>
          <div className="text-center mb-8 transform transition-all duration-700">
            <h2 className={`text-3xl font-bold mb-2 transition-all duration-700 ${
              isDarkMode ? 'text-white' : 'text-gray-800'
            }`}>
              {isSignUp ? 'Create Account' : 'Sign In'}
            </h2>
            <p className={`transition-all duration-700 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {isSignUp ? 'Fill in your details to get started' : 'Welcome back! Please sign in to your account'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              {/* Username Field */}
              <div className="relative group transform transition-all duration-300">
                <div className={`relative flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                  focusedField === 'username' 
                    ? isDarkMode
                      ? "border-purple-400 bg-purple-900/30 shadow-lg shadow-purple-500/20 scale-[1.02]"
                      : "border-purple-400 bg-purple-50/50 shadow-lg shadow-purple-100 scale-[1.02]"
                    : formErrors.username 
                      ? isDarkMode
                        ? "border-red-400 bg-red-900/30"
                        : "border-red-300 bg-red-50/50"
                      : isDarkMode
                        ? "border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:shadow-md hover:scale-[1.01]"
                        : "border-gray-200 bg-white/70 hover:border-gray-300 hover:shadow-md hover:scale-[1.01]"
                }`}>
                  <User className={`w-5 h-5 mr-3 transition-all duration-300 ${
                    focusedField === 'username' 
                      ? 'text-purple-500 scale-110' 
                      : formErrors.username 
                        ? isDarkMode ? "text-red-400" : "text-red-400"
                        : isDarkMode 
                          ? "text-gray-400 group-hover:text-purple-400"
                          : "text-gray-400 group-hover:text-purple-400"
                  }`} />
                  
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full outline-none bg-transparent text-sm font-medium transition-all duration-300 ease-in-out ${
                      isDarkMode ? 'placeholder-gray-400 text-gray-200' : 'placeholder-gray-400 text-gray-700'
                    }`}
                    autoComplete="username"
                  />
                </div>
                
                {formErrors.username && (
                  <p className="text-red-500 text-xs mt-1 animate-pulse">
                    {formErrors.username}
                  </p>
                )}
              </div>

              {/* Email Field - Only show in signup mode */}
              {isSignUp && (
                <div className="transform transition-all duration-500 opacity-100 translate-y-0">
                  <div className="relative group">
                    <div className={`relative flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                      focusedField === 'email' 
                        ? isDarkMode
                          ? "border-purple-400 bg-purple-900/30 shadow-lg shadow-purple-500/20 scale-[1.02]"
                          : "border-purple-400 bg-purple-50/50 shadow-lg shadow-purple-100 scale-[1.02]"
                        : formErrors.email 
                          ? isDarkMode
                            ? "border-red-400 bg-red-900/30"
                            : "border-red-300 bg-red-50/50"
                          : isDarkMode
                            ? "border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:shadow-md hover:scale-[1.01]"
                            : "border-gray-200 bg-white/70 hover:border-gray-300 hover:shadow-md hover:scale-[1.01]"
                    }`}>
                      <Mail className={`w-5 h-5 mr-3 transition-all duration-300 ${
                        focusedField === 'email' 
                          ? 'text-purple-500 scale-110' 
                          : formErrors.email 
                            ? isDarkMode ? "text-red-400" : "text-red-400"
                            : isDarkMode 
                              ? "text-gray-400 group-hover:text-purple-400"
                              : "text-gray-400 group-hover:text-purple-400"
                      }`} />
                      
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField('')}
                        className={`w-full outline-none bg-transparent text-sm font-medium transition-all duration-300 ease-in-out ${
                          isDarkMode ? 'placeholder-gray-400 text-gray-200' : 'placeholder-gray-400 text-gray-700'
                        }`}
                        autoComplete="email"
                      />
                    </div>
                    
                    {formErrors.email && (
                      <p className="text-red-500 text-xs mt-1 animate-pulse">
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Password Field */}
              <div className="relative group transform transition-all duration-300">
                <div className={`relative flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                  focusedField === 'password' 
                    ? isDarkMode
                      ? "border-purple-400 bg-purple-900/30 shadow-lg shadow-purple-500/20 scale-[1.02]"
                      : "border-purple-400 bg-purple-50/50 shadow-lg shadow-purple-100 scale-[1.02]"
                    : formErrors.password 
                      ? isDarkMode
                        ? "border-red-400 bg-red-900/30"
                        : "border-red-300 bg-red-50/50"
                      : isDarkMode
                        ? "border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:shadow-md hover:scale-[1.01]"
                        : "border-gray-200 bg-white/70 hover:border-gray-300 hover:shadow-md hover:scale-[1.01]"
                }`}>
                  <Lock className={`w-5 h-5 mr-3 transition-all duration-300 ${
                    focusedField === 'password' 
                      ? 'text-purple-500 scale-110' 
                      : formErrors.password 
                        ? isDarkMode ? "text-red-400" : "text-red-400"
                        : isDarkMode 
                          ? "text-gray-400 group-hover:text-purple-400"
                          : "text-gray-400 group-hover:text-purple-400"
                  }`} />
                  
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full outline-none bg-transparent text-sm font-medium transition-all duration-300 ease-in-out ${
                      isDarkMode ? 'placeholder-gray-400 text-gray-200' : 'placeholder-gray-400 text-gray-700'
                    }`}
                    autoComplete="current-password"
                  />
                  
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`ml-2 hover:text-purple-500 transition-all duration-200 hover:scale-110 transform ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-400'
                    }`}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {formErrors.password && (
                  <p className="text-red-500 text-xs mt-1 animate-pulse">
                    {formErrors.password}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full text-white rounded-xl py-4 font-semibold text-lg shadow-lg hover:shadow-2xl transform hover:scale-[1.01] active:scale-[0.98] transition-all duration-500 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${
                isSignUp 
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 focus:ring-emerald-300' 
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:ring-blue-300'
              } relative overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 flex items-center gap-2">
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    {isSignUp ? 'Create Account' : 'Sign In'}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </div>
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className={`w-full border-t ${
                  isDarkMode ? 'border-gray-600' : 'border-gray-200'
                }`}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className={`px-4 ${
                  isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-500'
                }`}>
                  Or continue with
                </span>
              </div>
            </div>

            <button
              type="button"
              className={`w-full flex items-center justify-center border-2 rounded-xl py-3 hover:shadow-lg transition-all duration-500 ease-in-out group transform hover:scale-[1.01] active:scale-[0.98] focus:outline-none focus:ring-4 relative overflow-hidden ${
                isDarkMode 
                  ? 'border-gray-600 hover:bg-gray-700 hover:border-emerald-400 focus:ring-gray-600'
                  : 'border-gray-200 hover:bg-gray-50 hover:border-emerald-300 focus:ring-gray-200'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isDarkMode ? 'from-emerald-900/30 to-blue-900/30' : 'from-emerald-50 to-blue-50'
              }`}></div>
              <div className="relative z-10 flex items-center">
                <Chrome className={`w-5 h-5 mr-3 group-hover:text-emerald-600 transition-colors duration-300 group-hover:scale-110 transform ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`} />
                <span className={`font-medium ${
                  isDarkMode ? 'text-gray-300 group-hover:text-gray-200' : 'text-gray-700 group-hover:text-gray-800'
                }`}>
                  Continue with Google
                </span>
              </div>
            </button>

            {/* Mobile toggle */}
            <div className="text-center mt-6 md:hidden">
              <button
                type="button"
                onClick={toggleMode}
                className={`font-semibold transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-opacity-50 rounded-lg px-2 py-1 ${
                  isDarkMode 
                    ? 'text-emerald-400 hover:text-emerald-300 focus:ring-emerald-400'
                    : 'text-emerald-600 hover:text-emerald-800 focus:ring-emerald-300'
                }`}
              >
                {isSignUp
                  ? 'Already have an account? Sign In'
                  : 'Don\'t have an account? Sign Up'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}