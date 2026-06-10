import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProfileAbout from './ProfileAbout';

// Mock the AuthContext
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ headers: {} }),
}));

// Mock getProfile service
vi.mock('../../services/getProfile', () => ({
  default: vi.fn(),
}));

import getProfile from '../../services/getProfile';

function renderWithRouter(ui, { username = 'testuser' } = {}) {
  return render(
    <MemoryRouter initialEntries={[`/profile/${username}/about`]}>
      <Routes>
        <Route path="/profile/:username/about" element={ui} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProfileAbout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', () => {
    getProfile.mockReturnValue(new Promise(() => {})); // never resolves
    renderWithRouter(<ProfileAbout />);
    expect(screen.getByText('Loading profile...')).toBeInTheDocument();
  });

  it('renders bio when profile has bio', async () => {
    getProfile.mockResolvedValue({ bio: 'I am a developer' });
    renderWithRouter(<ProfileAbout />);
    await waitFor(() => {
      expect(screen.getByText('I am a developer')).toBeInTheDocument();
    });
  });

  it('shows "No bio available." when bio is empty', async () => {
    getProfile.mockResolvedValue({ bio: '' });
    renderWithRouter(<ProfileAbout />);
    await waitFor(() => {
      expect(screen.getByText('No bio available.')).toBeInTheDocument();
    });
  });
});
