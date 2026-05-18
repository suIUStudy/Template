import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('rendert die Startseite', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /sentri template/i })).toBeInTheDocument();
  });
});
