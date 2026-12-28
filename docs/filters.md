[**imagelib**](README.md)

***

# filters

## Functions

### Channel()

> **Channel**(`channel`): \<`Width`, `Height`, `CH`, `B`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `PxlTypeOf`\<`"gray"`, `1`, `B`\>\>

Extracts one channel of an image, as a gray image.

#### Parameters

##### channel

`uint8`

The index of the channel, from 0, in the order of the pixel's kind: for `Rgb`, 0 is red, 1 green and 2 blue.

#### Returns

A module that takes a stream of any pixel type and returns a stream of `'gray'` pixels of
the same size, with as many bits as a channel of the input.

\<`Width`, `Height`, `CH`, `B`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `PxlTypeOf`\<`"gray"`, `1`, `B`\>\>

#### Example

```ts
const green = Channel(1)(rgb);
```

***

### HueFilter()

> **HueFilter**(`target`, `tolerance`, `delta_min?`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `BinaryT`\>

Selects the pixels of an RGB image by their hue: 1 where the hue is close enough to the target and
the color is strong enough, and 0 elsewhere. It works without a division, unlike `ToHsv`.

Hues are in 1/384ths of a turn, not in degrees: multiply degrees by 16/15. Red is 0, yellow 64, green 128, cyan 192, blue 256 and magenta 320.

The strength of a color is its delta, the largest of R, G and B minus the smallest. The hue of a
pixel of low delta, a gray or a deep shadow, is mostly noise, so `delta_min` rejects them:

- Below 15: within the noise of the sensor. At 0, every pure gray is selected, whatever the target.
- 25 to 35: general purpose. Rejects grays, whites and deep shadows, and keeps muted colors.
- 50 and more: vivid colors only, for noisy sensors or strong glare.

#### Parameters

##### target

`UInt`\<`9`\>

The hue to select, from 0 to 383.

##### tolerance

`uint8`

The largest distance from the target, inclusive, on the same scale. Hues wrap
around, so a target of 0 also selects the reds just below 384.

##### delta\_min?

`UInt`\<`8`\>

The smallest delta to select, inclusive, from 0 to 255. 30 by default.

#### Returns

A module that takes an `Rgb` stream and returns a `Binary` stream of the same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `BinaryT`\>

#### Example

```ts
const blue = HueFilter(256, 25)(rgb); // 240 degrees, give or take 23
const vividRed = HueFilter(0, 16, 50)(rgb);
```
