import { useState } from 'react';
import { AuthContext } from './authContextInstance';

const USERS_STORAGE_KEY = 'edumaster_users';
const SESSION_STORAGE_KEY = 'edumaster_current_user';
const REMEMBERED_EMAIL_KEY = 'edumaster_remembered_email';

/**
 * Computes a one-way SHA-256 digest for client-side demo authentication simulation.
 * Note: Client-side LocalStorage auth is for frontend demonstration only and is not
 * suitable for production security.
 */
async function hashDemoSecret(value) {
  const salted = `edumaster-demo-salt:${value}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(salted);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  let hash = 0;
  for (let i = 0; i < salted.length; i += 1) {
    hash = (hash * 31 + salted.charCodeAt(i)) >>> 0;
  }
  return `demo-${hash.toString(16)}`;
}

function readStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session) return null;

    if (!session.createdAt || session.avatarUrl === undefined) {
      const users = readStoredUsers();
      const matched = users.find(
        (u) => u.email?.toLowerCase() === session.email?.toLowerCase()
      );
      if (matched) {
        return {
          ...session,
          createdAt: session.createdAt || matched.createdAt || null,
          avatarUrl: session.avatarUrl ?? matched.avatarUrl ?? '',
          role: session.role || 'Student',
        };
      }
    }

    return {
      ...session,
      role: session.role || 'Student',
      avatarUrl: session.avatarUrl || '',
    };
  } catch {
    return null;
  }
}

/**
 * Provides frontend-only authentication, profile updates, and demo password changes via LocalStorage.
 */
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => readStoredSession());

  const registerUser = async ({ fullName, email, phone, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();

    const duplicate = users.some(
      (user) => user.email.toLowerCase() === normalizedEmail
    );
    if (duplicate) {
      return {
        success: false,
        message: 'An account with this email address is already registered.',
      };
    }

    const passwordDigest = await hashDemoSecret(password);
    const newUser = {
      id: `user-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      avatarUrl: '',
      role: 'Student',
      passwordDigest,
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, newUser]));
    } catch {
      return {
        success: false,
        message: 'Unable to save registration in browser storage. Please free space or allow cookies/storage.',
      };
    }

    return {
      success: true,
      message: 'Account created successfully! Redirecting to login...',
    };
  };

  const loginUser = async ({ email, password, rememberMe = false }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();
    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail
    );

    if (!matchedUser) {
      return {
        success: false,
        message: 'Invalid email or password. Please check your credentials or register.',
      };
    }

    const enteredDigest = await hashDemoSecret(password);
    if (matchedUser.passwordDigest !== enteredDigest) {
      return {
        success: false,
        message: 'Invalid email or password. Please try again.',
      };
    }

    const sessionUser = {
      id: matchedUser.id,
      fullName: matchedUser.fullName,
      email: matchedUser.email,
      phone: matchedUser.phone,
      avatarUrl: matchedUser.avatarUrl || '',
      role: matchedUser.role || 'Student',
      createdAt: matchedUser.createdAt || null,
    };

    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));

      if (rememberMe) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, normalizedEmail);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }
    } catch {
      return {
        success: false,
        message: 'Unable to persist login session in browser storage.',
      };
    }

    setCurrentUser(sessionUser);

    return {
      success: true,
      message: `Welcome back, ${sessionUser.fullName}! Login successful.`,
      user: sessionUser,
    };
  };

  const updateUserProfile = ({ fullName, phone, avatarUrl }) => {
    if (!currentUser) {
      return { success: false, message: 'You must be logged in to update your profile.' };
    }

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanAvatar = avatarUrl !== undefined ? avatarUrl : currentUser.avatarUrl || '';

    const users = readStoredUsers();
    const updatedUsers = users.map((user) =>
      user.email.toLowerCase() === currentUser.email.toLowerCase()
        ? {
            ...user,
            fullName: cleanName,
            phone: cleanPhone,
            avatarUrl: cleanAvatar,
          }
        : user
    );

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
      const updatedSession = {
        ...currentUser,
        fullName: cleanName,
        phone: cleanPhone,
        avatarUrl: cleanAvatar,
      };
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedSession));
      setCurrentUser(updatedSession);

      return {
        success: true,
        message: 'Profile updated successfully!',
        user: updatedSession,
      };
    } catch {
      return {
        success: false,
        message: 'Unable to save profile changes. Please try a smaller profile image.',
      };
    }
  };

  const changePassword = async ({ currentPassword, newPassword }) => {
    if (!currentUser) {
      return { success: false, message: 'You must be logged in to change your password.' };
    }

    const users = readStoredUsers();
    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === currentUser.email.toLowerCase()
    );

    if (!matchedUser) {
      return { success: false, message: 'Account record could not be found.' };
    }

    const currentDigest = await hashDemoSecret(currentPassword);
    if (matchedUser.passwordDigest !== currentDigest) {
      return { success: false, message: 'Current password is incorrect.' };
    }

    const nextDigest = await hashDemoSecret(newPassword);
    if (nextDigest === matchedUser.passwordDigest) {
      return {
        success: false,
        message: 'New password must be different from your current password.',
      };
    }

    const updatedUsers = users.map((user) =>
      user.email.toLowerCase() === currentUser.email.toLowerCase()
        ? { ...user, passwordDigest: nextDigest }
        : user
    );

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    } catch {
      return {
        success: false,
        message: 'Unable to update demo password in browser storage.',
      };
    }

    return {
      success: true,
      message: 'Demo password updated successfully in browser storage.',
    };
  };

  const logoutUser = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setCurrentUser(null);
  };

  const isEmailRegistered = (email) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readStoredUsers();
    return users.some((user) => user.email.toLowerCase() === normalizedEmail);
  };

  const value = {
    currentUser,
    isAuthenticated: Boolean(currentUser),
    registerUser,
    loginUser,
    updateUserProfile,
    changePassword,
    logoutUser,
    isEmailRegistered,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
