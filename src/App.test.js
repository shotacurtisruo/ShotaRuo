import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.scrollTo = () => {};
});

test('renders the hero name and the featured Nibbit section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Shota Ruo' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /nibbit/i })).toBeInTheDocument();
});

test('says UC Davis alum and links to Moollion', () => {
  render(<App />);
  expect(screen.getByText(/UC Davis alum with a bachelor's in Statistical Data/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Moollion' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /play today's ride/i })).toHaveAttribute('href', '/moollion/');
});

test('carousel arrows change the Nibbit caption', () => {
  render(<App />);
  expect(screen.getByText('Write real Python to move the bunny')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Next screen' }));
  expect(screen.getByText('Fewer runs, more stars')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Previous screen' }));
  fireEvent.click(screen.getByRole('button', { name: 'Previous screen' }));
  expect(screen.getByText('A fresh set of puzzles every day')).toBeInTheDocument();
});

test('resume buttons open the resume modal', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /resume/i })[0]);
  expect(screen.getByTitle('Shota Curtis Ruo — Resume')).toBeInTheDocument();
});

test('clicking a photo opens the gallery and arrows move through it', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Open photo: Castle' }));
  const dialog = screen.getByRole('dialog', { name: 'Photo: Castle' });
  expect(dialog).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
  expect(screen.getByRole('dialog', { name: 'Photo: Rice fields' })).toBeInTheDocument();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('shows the incoming Reazon Holdings role with its logo', () => {
  render(<App />);
  expect(screen.getByText(/Software Engineer · Reazon Holdings, Inc\./)).toBeInTheDocument();
  expect(screen.getAllByRole('img', { name: 'Reazon Holdings, Inc.' })).toHaveLength(2);
});
