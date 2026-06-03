const randomNumberfunction = require('./index');

test('randomNumberfunction returns a number between 0 and 50', () => {
    const randomNumber = randomNumberfunction();
    expect(randomNumber).toBeGreaterThanOrEqual(0);
    expect(randomNumber).toBeLessThanOrEqual(50);
});