# Patient Portal Login - Implementation Examples

## 🚀 Quick Implementation

### 1. Basic Setup (Already Done)
The component is ready to use at `/portal` route.

```bash
# Navigate to the portal page
http://localhost:3000/portal
```

---

## 🔗 Integration Examples

### Example 1: Link from Main Navigation
```tsx
// In your Navbar component
<nav>
  <Link 
    href="/portal"
    className="btn-primary"
  >
    Patient Portal
  </Link>
</nav>
```

### Example 2: Link from Hero Section
```tsx
// In Hero.tsx
<a 
  href="/portal" 
  className="btn-ghost"
>
  <ShieldCheck className="w-4 h-4" />
  Patient Portal
</a>
```

### Example 3: Link from Footer
```tsx
// In Footer component
<div className="footer-links">
  <Link href="/portal">
    Patient Portal Login
  </Link>
</div>
```

---

## 🔐 Authentication Integration

### Example 1: athenahealth OAuth Flow
```tsx
// PatientPortalLogin.tsx - Update primary button

const handleAthenaLogin = () => {
  // Redirect to athenahealth OAuth
  const clientId = process.env.NEXT_PUBLIC_ATHENA_CLIENT_ID;
  const redirectUri = encodeURIComponent(
    `${window.location.origin}/portal/callback`
  );
  
  window.location.href = 
    `https://api.athenahealth.com/oauth2/v1/authorize?` +
    `client_id=${clientId}&` +
    `redirect_uri=${redirectUri}&` +
    `response_type=code&` +
    `scope=patient/Patient.read`;
};

// Update button
<button
  onClick={handleAthenaLogin}
  className="w-full flex items-center justify-center gap-3 bg-blue-600..."
>
  <Shield className="w-5 h-5" />
  <span>Log in with athenahealth</span>
</button>
```

### Example 2: Create Account Flow
```tsx
const handleCreateAccount = () => {
  // Navigate to registration page
  router.push('/portal/register');
};

<button
  onClick={handleCreateAccount}
  className="w-full flex items-center justify-center gap-3..."
>
  <Plus className="w-5 h-5" />
  <span>Create an Account</span>
</button>
```

### Example 3: Forgot Password Flow
```tsx
const handleForgotPassword = () => {
  // Navigate to password reset
  router.push('/portal/forgot-password');
};

<a
  href="/portal/forgot-password"
  onClick={(e) => {
    e.preventDefault();
    handleForgotPassword();
  }}
  className="text-sm md:text-base text-slate-600..."
>
  Forgot password?
</a>
```

### Example 4: Guest Payment Flow
```tsx
const handleGuestPayment = () => {
  // Navigate to guest payment portal
  window.location.href = 'https://payments.athenahealth.com/guest';
};

<button
  onClick={handleGuestPayment}
  className="w-full flex items-center justify-center gap-2..."
>
  <span>Pay as a guest</span>
  <ArrowRight className="w-5 h-5" />
</button>
```

---

## 📱 Loading States

### Example 1: Button Loading State
```tsx
'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function PatientPortalLogin() {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      // Perform authentication
      await authenticateUser();
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogin}
      disabled={isLoading}
      className="w-full flex items-center justify-center gap-3 bg-blue-600..."
    >
      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Logging in...</span>
        </>
      ) : (
        <>
          <Shield className="w-5 h-5" />
          <span>Log in with athenahealth</span>
        </>
      )}
    </button>
  );
}
```

---

## ⚠️ Error Handling

### Example 1: Display Error Messages
```tsx
'use client';

import { useState } from 'react';
import { AlertCircle } from 'lucide-react';

export default function PatientPortalLogin() {
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    try {
      await authenticateUser();
    } catch (err) {
      setError('Login failed. Please check your credentials and try again.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Error Alert */}
      {error && (
        <div 
          className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Login Button */}
      <button onClick={handleLogin} className="...">
        Log in with athenahealth
      </button>
    </div>
  );
}
```

### Example 2: Form Validation
```tsx
const [formErrors, setFormErrors] = useState({
  email: '',
  password: ''
});

const validateForm = () => {
  const errors = { email: '', password: '' };
  
  if (!email) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.email = 'Email is invalid';
  }
  
  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  
  setFormErrors(errors);
  return !errors.email && !errors.password;
};
```

---

## ✅ Success States

### Example 1: Success Message
```tsx
const [success, setSuccess] = useState(false);

{success && (
  <div 
    className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3"
    role="status"
  >
    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
    <p className="text-sm text-green-800">
      Account created successfully! Redirecting to login...
    </p>
  </div>
)}
```

---

## 🌐 Internationalization (i18n)

### Example 1: Spanish Translation
```tsx
// Create translations file: locales/es.json
{
  "portal": {
    "emergency": "Marque 911 en caso de emergencia médica",
    "welcome": "Bienvenido al Portal del Paciente",
    "subtitle": "Acceda a su información de salud de forma segura",
    "loginButton": "Iniciar sesión con athenahealth",
    "createAccount": "Crear una cuenta",
    "forgotPassword": "¿Olvidó su contraseña?",
    "payAsGuest": "Pagar como invitado",
    "trustStatement": "Usamos athenahealth para ayudarlo a acceder a su información de salud de forma segura."
  }
}

// Use in component
import { useTranslation } from 'next-i18next';

export default function PatientPortalLogin() {
  const { t } = useTranslation('common');
  
  return (
    <h2>{t('portal.welcome')}</h2>
  );
}
```

---

## 📊 Analytics Tracking

### Example 1: Track Button Clicks
```tsx
import { trackEvent } from '@/lib/analytics';

const handleLogin = () => {
  // Track analytics
  trackEvent({
    category: 'Patient Portal',
    action: 'Click',
    label: 'Login with athenahealth'
  });
  
  // Proceed with login
  window.location.href = athenaHealthUrl;
};

const handleCreateAccount = () => {
  trackEvent({
    category: 'Patient Portal',
    action: 'Click',
    label: 'Create Account'
  });
  
  router.push('/portal/register');
};
```

### Example 2: Track Page Views
```tsx
'use client';

import { useEffect } from 'react';
import { trackPageView } from '@/lib/analytics';

export default function PatientPortalLogin() {
  useEffect(() => {
    trackPageView({
      page: '/portal',
      title: 'Patient Portal Login'
    });
  }, []);

  return (
    // Component JSX
  );
}
```

---

## 🔒 Security Enhancements

### Example 1: CSRF Protection
```tsx
import { getCsrfToken } from '@/lib/security';

const handleLogin = async () => {
  const csrfToken = await getCsrfToken();
  
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken
    },
    body: JSON.stringify({ /* login data */ })
  });
};
```

### Example 2: Rate Limiting
```tsx
import { checkRateLimit } from '@/lib/security';

const handleLogin = async () => {
  const canProceed = await checkRateLimit('login', userIp);
  
  if (!canProceed) {
    setError('Too many login attempts. Please try again in 15 minutes.');
    return;
  }
  
  // Proceed with login
};
```

---

## 🎨 Theme Customization

### Example 1: Dark Mode Support
```tsx
// Add dark mode classes
<div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
  
  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
    
    <h2 className="text-slate-900 dark:text-white">
      Welcome to the Patient Portal
    </h2>
    
    <p className="text-slate-600 dark:text-slate-300">
      Access your health information securely
    </p>
    
  </div>
</div>
```

### Example 2: Custom Brand Colors
```tsx
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          // ... your custom colors
          600: '#0284c7',  // Your primary blue
          700: '#0369a1',
          800: '#075985',
        }
      }
    }
  }
}

// Use in component
<button className="bg-brand-600 hover:bg-brand-700">
  Log in with athenahealth
</button>
```

---

## 🧪 Testing Examples

### Example 1: Unit Test
```tsx
// __tests__/PatientPortalLogin.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import PatientPortalLogin from '@/components/PatientPortalLogin';

describe('PatientPortalLogin', () => {
  it('renders emergency banner', () => {
    render(<PatientPortalLogin />);
    expect(screen.getByText(/Dial 911/i)).toBeInTheDocument();
  });

  it('renders login button', () => {
    render(<PatientPortalLogin />);
    const loginButton = screen.getByRole('button', { 
      name: /Log in with athenahealth/i 
    });
    expect(loginButton).toBeInTheDocument();
  });

  it('calls login handler on button click', () => {
    const handleLogin = jest.fn();
    render(<PatientPortalLogin onLogin={handleLogin} />);
    
    const loginButton = screen.getByRole('button', { 
      name: /Log in with athenahealth/i 
    });
    fireEvent.click(loginButton);
    
    expect(handleLogin).toHaveBeenCalledTimes(1);
  });
});
```

### Example 2: Accessibility Test
```tsx
// __tests__/PatientPortalLogin.a11y.test.tsx
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import PatientPortalLogin from '@/components/PatientPortalLogin';

expect.extend(toHaveNoViolations);

describe('PatientPortalLogin Accessibility', () => {
  it('should not have any accessibility violations', async () => {
    const { container } = render(<PatientPortalLogin />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### Example 3: E2E Test (Playwright)
```typescript
// e2e/portal-login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Patient Portal Login', () => {
  test('should display all elements correctly', async ({ page }) => {
    await page.goto('/portal');
    
    // Check emergency banner
    await expect(page.getByText('Dial 911')).toBeVisible();
    
    // Check header
    await expect(page.getByText('Portland Neurosurgery')).toBeVisible();
    
    // Check login button
    await expect(page.getByRole('button', { 
      name: /Log in with athenahealth/i 
    })).toBeVisible();
    
    // Check footer links
    await expect(page.getByText('Español')).toBeVisible();
  });

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/portal');
    
    // Tab through elements
    await page.keyboard.press('Tab'); // Emergency link
    await page.keyboard.press('Tab'); // Login button
    await page.keyboard.press('Tab'); // Create account button
    
    // Check focus is visible
    const focusedElement = await page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});
```

---

## 📦 Environment Variables

### Example .env.local
```bash
# athenahealth OAuth
NEXT_PUBLIC_ATHENA_CLIENT_ID=your_client_id_here
NEXT_PUBLIC_ATHENA_REDIRECT_URI=http://localhost:3000/portal/callback
ATHENA_CLIENT_SECRET=your_client_secret_here

# API Endpoints
NEXT_PUBLIC_API_URL=https://api.yourpractice.com
NEXT_PUBLIC_PAYMENT_URL=https://payments.yourpractice.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Feature Flags
NEXT_PUBLIC_ENABLE_GUEST_PAYMENT=true
NEXT_PUBLIC_ENABLE_BIOMETRIC_LOGIN=false
```

---

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] Update phone numbers to real practice numbers
- [ ] Replace logo placeholder with actual logo
- [ ] Configure athenahealth OAuth credentials
- [ ] Set up environment variables
- [ ] Test all links and buttons
- [ ] Run accessibility audit (Lighthouse)
- [ ] Test on multiple devices
- [ ] Test keyboard navigation
- [ ] Test with screen readers
- [ ] Verify HTTPS is enabled
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure analytics (Google Analytics, etc.)

### Post-Deployment
- [ ] Monitor error logs
- [ ] Track conversion rates
- [ ] Gather user feedback
- [ ] A/B test button copy
- [ ] Monitor page load times
- [ ] Check mobile performance
- [ ] Verify SSL certificate
- [ ] Test from different locations

---

## 📞 Support & Maintenance

### Common Issues

**Issue 1: Button not clickable**
```tsx
// Check z-index and pointer-events
<button className="relative z-10 pointer-events-auto">
```

**Issue 2: Focus ring not visible**
```tsx
// Ensure focus-visible is not disabled
<button className="focus:outline-none focus:ring-4 focus:ring-blue-600/50">
```

**Issue 3: Mobile layout broken**
```tsx
// Check responsive classes
<div className="px-4 md:px-8 lg:px-12">
```

---

## 🎓 Best Practices

### DO ✅
- Use semantic HTML
- Provide ARIA labels
- Test with keyboard only
- Test with screen readers
- Use high contrast colors
- Provide loading states
- Handle errors gracefully
- Track user interactions
- Monitor performance
- Keep dependencies updated

### DON'T ❌
- Remove focus indicators
- Use low contrast colors
- Disable zoom on mobile
- Use tiny touch targets
- Ignore error states
- Skip accessibility testing
- Hardcode sensitive data
- Forget loading states
- Ignore analytics
- Skip security measures

---

**Last Updated**: December 2024  
**Version**: 1.0.0  
**Maintained By**: Frontend Development Team
