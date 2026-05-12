import { jest } from '@jest/globals';

process.env.NEXT_PUBLIC_SUPABASE_URL = 'http://localhost';
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';

const fromMock = jest.fn();
const supabaseMock = { from: fromMock } as any;

jest.mock('@supabase/supabase-js', () => ({
  createClient: () => supabaseMock
}));

const supabaseLib = require('../supabase');
const { fetchMenuItems, createMenuItem } = supabaseLib;

beforeEach(() => {
  jest.clearAllMocks();
});

describe('Supabase helpers', () => {
  test('fetchMenuItems fetches available menu items', async () => {
    const sample = [{ id: '1', name: 'Coffee' }];
    const orderMock = jest.fn().mockResolvedValue({ data: sample, error: null });
    const eqMock = jest.fn(() => ({ order: orderMock }));
    const selectMock = jest.fn(() => ({ eq: eqMock, order: orderMock }));
    fromMock.mockReturnValue({ select: selectMock } as any);

    const result = await fetchMenuItems();

    expect(fromMock).toHaveBeenCalledWith('menu_items');
    expect(selectMock).toHaveBeenCalledWith('*');
    expect(eqMock).toHaveBeenCalledWith('is_available', true);
    expect(orderMock).toHaveBeenCalledWith('created_at', { ascending: false });
    expect(result).toEqual(sample);
  });

  test('createMenuItem inserts new item', async () => {
    const itemData = { name: 'Tea', price: 10 };
    const inserted = { id: '1', ...itemData, created_at: '', updated_at: '' };
    const singleMock = jest.fn().mockResolvedValue({ data: inserted, error: null });
    const selectMock = jest.fn(() => ({ single: singleMock }));
    const insertMock = jest.fn(() => ({ select: selectMock }));
    fromMock.mockReturnValue({ insert: insertMock } as any);

    const result = await createMenuItem(itemData);

    expect(fromMock).toHaveBeenCalledWith('menu_items');
    expect(insertMock.mock.calls[0][0][0]).toEqual(expect.objectContaining(itemData));
    expect(selectMock).toHaveBeenCalled();
    expect(singleMock).toHaveBeenCalled();
    expect(result).toEqual(inserted);
  });
});
