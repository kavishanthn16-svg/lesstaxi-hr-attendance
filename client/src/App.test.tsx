import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import * as api from './api';

vi.mock('./api');

const renderApp = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <App />
    </QueryClientProvider>,
  );

describe('App', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders the project and loading state', () => {
    vi.mocked(api.getHealth).mockReturnValue(new Promise(() => undefined));
    renderApp();
    expect(screen.getByText('HR & Attendance')).toBeInTheDocument();
    expect(screen.getByText(/checking connectivity/i)).toBeInTheDocument();
  });

  it('shows successful backend connectivity', async () => {
    vi.mocked(api.getHealth).mockResolvedValue({ status: 'ok' });
    renderApp();
    await waitFor(() => expect(screen.getByText('Connected')).toBeInTheDocument());
  });

  it('shows the backend unavailable state', async () => {
    vi.mocked(api.getHealth).mockRejectedValue(new Error('offline'));
    renderApp();
    await waitFor(() => expect(screen.getByText('Unavailable')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });
});
