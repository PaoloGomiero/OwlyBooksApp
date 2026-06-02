import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import { fetchBookDetails } from '../src/api/bookService.js';

// Mock di axios
vi.mock('axios');

describe('fetchBookDetails', () => {
  it('dovrebbe essere una funzione', () => {
    expect(typeof fetchBookDetails).toBe('function');
  });

  it('dovrebbe restituire un oggetto con almeno un titolo', async () => {
    // Risposta finta dell'API
    axios.get.mockResolvedValue({
      data: { title: 'Libro di Test' }
    });

    const result = await fetchBookDetails('/works/OL45883W');

    expect(result).toBeTypeOf('object');
    expect(result.title).toBeDefined();
  });
});
