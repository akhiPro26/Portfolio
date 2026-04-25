import { PortfolioData } from '../types/portfolio';
import { initialPortfolioData } from '../data/mock-portfolio';

const STORAGE_KEY = 'portfolio_data_ashwanti';

export const portfolioService = {
  getPortfolioData: (): PortfolioData => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPortfolioData));
      return initialPortfolioData;
    }
    return JSON.parse(savedData);
  },

  updatePortfolioData: (data: PortfolioData): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  resetData: (): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPortfolioData));
  }
};
