const add = jest.fn((x, y) => x + y);

it('test', () => {
    expect(add(2, 4)).toBe(6);
    expect(add).toHaveBeenCalledTimes(1);
});
