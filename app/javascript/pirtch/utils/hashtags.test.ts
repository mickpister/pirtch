import { inputToHashtag } from './hashtags';

describe('inputToHashtag', () => {
  test.concurrent.each([
    ['', ''],
    // Prepend or keep hashtag
    ['pirtch', '#pirtch'],
    ['#pirtch', '#pirtch'],
    // Preserve trailing whitespace
    ['pirtch  ', '#pirtch  '],
    ['   ', '#   '],
    // Collapse whitespace & capitalise first character
    ['cats of pirtch', '#catsOfPirtch'],
    ['x y z', '#xYZ'],
    ['   pirtch', '#pirtch'],
    // Preserve initial casing
    ['Log in', '#LogIn'],
    ['#NaturePhotography', '#NaturePhotography'],
    // Normalise hash symbol variant
    ['＃nature', '#nature'],
    ['＃Nature Photography', '#NaturePhotography'],
    // Allow special characters
    ['hello-world', '#hello-world'],
    ['hello,world', '#hello,world'],
  ])('for input "%s", return "%s"', (input, expected) => {
    expect(inputToHashtag(input)).toBe(expected);
  });
});
