import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';

afterEach(() => {
  vi.restoreAllMocks();
});

function expectGradient(angle, firstColor, secondColor) {
  const gradient = `linear-gradient(${angle}deg, ${firstColor}, ${secondColor})`;
  expect(screen.getByTestId('gradient-css').textContent).toBe(gradient);
  expect(screen.getByTestId('color-1').textContent).toBe(firstColor);
  expect(screen.getByTestId('color-2').textContent).toBe(secondColor);

  const style = document.createElement('div').style;
  style.background = gradient;
  expect(style.background).not.toBe('');
  expect(screen.getByTestId('preview').style.background).toBe(style.background);
  expect(screen.getByRole('main').style.background).toBe(style.background);
}

describe('Генератор градиентов', () => {
  it('показывает начальный градиент и доступную кнопку обновления', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Генератор градиентов' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Новый градиент' }).disabled).toBe(false);
    expectGradient(135, '#ff6b6b', '#4ecdc4');
  });

  it('обновляет код, цвета и оба фона при каждом нажатии', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.25)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.75)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.25)
      .mockReturnValueOnce(0.125);
    render(<App />);
    const regenerate = screen.getByRole('button', { name: 'Новый градиент' });

    fireEvent.click(regenerate);
    expectGradient(270, '#3fffff', '#7fffff');

    fireEvent.click(regenerate);
    expectGradient(45, '#7fffff', '#3fffff');
  });

  it('выводит ведущие нули в цветах и поддерживает верхнюю границу угла', () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.0000001)
      .mockReturnValueOnce(0.999999999);
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Новый градиент' }));

    expectGradient(359, '#000000', '#000001');
  });
});
