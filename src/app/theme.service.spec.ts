import { TestBed } from '@angular/core/testing';
import { ThemeService, Theme } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should toggle theme from light to dark', (done) => {
    service.setTheme('light');
    service.toggleTheme();
    service.theme$.subscribe(theme => {
      expect(theme).toBe('dark');
      done();
    });
  });

  it('should toggle theme from dark to light', (done) => {
    service.setTheme('dark');
    service.toggleTheme();
    service.theme$.subscribe(theme => {
      expect(theme).toBe('light');
      done();
    });
  });

  it('should persist theme to localStorage', () => {
    service.setTheme('dark');
    expect(localStorage.getItem('boardLove_theme')).toBe('dark');
  });

  it('should apply theme to document element', () => {
    service.setTheme('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
