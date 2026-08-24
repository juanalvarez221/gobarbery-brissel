import { describe, expect, it } from 'vitest';
import {
  bookingStepHref,
  canNavigateBookingStep,
  canContinueFromStep,
  continueBlockMessage,
  isBookingStepComplete,
  missingBookingStepMessage,
} from './booking-flow';

const empty = {};
const withClient = {
  clientName: 'Juan Pérez',
  clientPhone: '+573001234567',
  clientEmail: 'juan@mail.com',
};
const withService = { ...withClient, serviceId: 's1' };
const withBarber = { ...withService, barberId: 'b1' };
const complete = { ...withBarber, scheduledAt: '2026-06-15T15:00:00.000Z' };

describe('booking-flow', () => {
  it('marca pasos completos según el estado', () => {
    expect(isBookingStepComplete(1, empty)).toBe(false);
    expect(isBookingStepComplete(1, withClient)).toBe(true);
    expect(isBookingStepComplete(2, withClient)).toBe(false);
    expect(isBookingStepComplete(2, withService)).toBe(true);
    expect(isBookingStepComplete(3, withService)).toBe(false);
    expect(isBookingStepComplete(3, withBarber)).toBe(true);
    expect(isBookingStepComplete(4, withBarber)).toBe(false);
    expect(isBookingStepComplete(4, complete)).toBe(true);
    expect(isBookingStepComplete(5, complete)).toBe(true);
  });

  it('bloquea navegación hacia adelante sin prerrequisitos', () => {
    expect(canNavigateBookingStep(1, empty)).toBe(true);
    expect(canNavigateBookingStep(2, empty)).toBe(false);
    expect(canNavigateBookingStep(2, withClient)).toBe(true);
    expect(canNavigateBookingStep(3, withClient)).toBe(false);
    expect(canNavigateBookingStep(4, withService)).toBe(false);
    expect(canNavigateBookingStep(5, withBarber)).toBe(false);
    expect(canNavigateBookingStep(5, complete)).toBe(true);
  });

  it('expone mensajes claros de paso faltante', () => {
    expect(missingBookingStepMessage(empty)).toMatch(/datos/i);
    expect(missingBookingStepMessage(withClient)).toMatch(/servicio/i);
    expect(missingBookingStepMessage(withService)).toMatch(/barbero/i);
    expect(missingBookingStepMessage(withBarber)).toMatch(/horario/i);
    expect(missingBookingStepMessage(complete)).toBeNull();
  });

  it('resuelve hrefs del wizard', () => {
    expect(bookingStepHref(1)).toBe('/agendar');
    expect(bookingStepHref(2)).toBe('/agendar/servicio');
    expect(bookingStepHref(5)).toBe('/agendar/confirmar');
  });

  it('valida el botón Continuar por pantalla', () => {
    expect(canContinueFromStep(1, empty)).toBe(false);
    expect(canContinueFromStep(1, withClient)).toBe(true);
    expect(canContinueFromStep(2, withClient)).toBe(false);
    expect(canContinueFromStep(2, withService)).toBe(true);
    expect(canContinueFromStep(3, withService)).toBe(false);
    expect(canContinueFromStep(3, withBarber)).toBe(true);
    expect(continueBlockMessage(3, withService)).toMatch(/barbero/i);
  });
});
