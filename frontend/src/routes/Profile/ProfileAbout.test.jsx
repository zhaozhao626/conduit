import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProfileAbout from './ProfileAbout';

vi.mock('../../services/getProfile', () => ({
  default: vi.fn(),
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    headers: { Authorization: 'Token test' },
    isAuth: true,
  }),
}));

import getProfile from '../../services/getProfile';

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/profile/:username/about" element={<ProfileAbout />} />
        <Route path="/not-found" element={<div>Not Found Page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProfileAbout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders bio when profile has bio', async () => {
    getProfile.mockResolvedValue({ bio: 'I am a developer', username: 'testuser' });
    renderAt('/profile/testuser/about');
    await waitFor(() => {
      expect(screen.getByText('I am a developer')).toBeDefined();
    });
  });

  it('renders fallback when bio is empty string', async () => {
    getProfile.mockResolvedValue({ bio: '', username: 'testuser' });
    renderAt('/profile/testuser/about');
    await waitFor(() => {
      expect(screen.getByText('No bio available.')).toBeDefined();
    });
  });

  it('renders fallback when bio is null', async () => {
    getProfile.mockResolvedValue({ bio: null, username: 'testuser' });
    renderAt('/profile/testuser/about');
    await waitFor(() => {
      expect(screen.getByText('No bio available.')).toBeDefined();
    });
  });

  it('shows loading state initially', () => {
    getProfile.mockReturnValue(new Promise(() => {})); // never resolves
    renderAt('/profile/testuser/about');
    expect(screen.getByText(/Loading testuser profile/)).toBeDefined();
  });
});
