import { AppController } from './app.controller';

describe('AppController', () => {
  it('reports the API health status', () => {
    expect(new AppController().getHealth()).toEqual({ status: 'ok' });
  });
});
