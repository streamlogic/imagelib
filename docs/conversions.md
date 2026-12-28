[**imagelib**](README.md)

***

# conversions

## Type Aliases

### CFA

> **CFA** = `"rggb"` \| `"bggr"` \| `"grbg"` \| `"gbrg"`

The color filter array (Bayer pattern) of a sensor: the colors of the top-left 2x2 pixels of the
image, the top row and then the bottom one, each from left to right. For example, `'grbg'` is
green, red over blue, green.

## Functions

### DemosaicBilinear()

> **DemosaicBilinear**(`cfa`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

Converts a Bayer image to RGB at full resolution, by bilinear interpolation.

Each missing color is the mean of the nearest samples of that color, two or four in a 3x3 window,
rounded down. The borders are mirrored. It is the cheapest of the full-resolution demosaic modules,
with 2 line buffers, but it blurs edges and leaves color fringes on them.

The input stalls for 1 cycle after each row, and for 1 row after each frame, while the window
drains.

#### Parameters

##### cfa

[`CFA`](#cfa)

The Bayer pattern of the input.

#### Returns

A module that takes a `Gray` stream of raw samples and returns an `Rgb` stream of the same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

#### Example

```ts
const rgb = DemosaicBilinear('rggb')(raw);
```

#### See

[DemosaicMhc](#demosaicmhc) and [DemosaicHa](#demosaicha) for sharper results.

***

### DemosaicHa()

> **DemosaicHa**(`cfa`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

Converts a Bayer image to RGB at full resolution, by the Hamilton-Adams method.

This is an edge-directed method in two passes. The first, on a 5x5 window, estimates the missing
greens along the direction, horizontal or vertical, of the smaller gradient, or from both when they
are equal. The second, on a 3x3 window, interpolates the differences of red and blue from green.
The results are clamped to 0-255, and the borders are mirrored.

It interpolates along edges rather than across them, which the linear methods can't, and is the
largest of the demosaic modules: 4 line buffers of samples, then 2 of sample and green pairs.

The input stalls for at least 2 cycles after each row, and 2 rows after each frame, while the
windows drain.

#### Parameters

##### cfa

[`CFA`](#cfa)

The Bayer pattern of the input.

#### Returns

A module that takes a `Gray` stream of raw samples and returns an `Rgb` stream of the same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

#### Example

```ts
const rgb = DemosaicHa('rggb')(raw);
```

#### See

[DemosaicHaGreen](#demosaichagreen) for the green channel alone.

***

### DemosaicHaGreen()

> **DemosaicHaGreen**(`cfa`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `GrayT`\>

Extracts the full-resolution green channel of a Bayer image, by the Hamilton-Adams method which may be useful for downstream modules that expect grayscale iages.

This is the first pass of [DemosaicHa](#demosaicha) alone, and gives the same greens: the sample itself
where the pixel is green, and elsewhere an edge-directed estimate from a 5x5 window. The borders are
mirrored. With 4 line buffers, it is a cheap way to a sharp monochrome image, as green carries most
of the luma.

The input stalls for 2 cycles after each row, and for 2 rows after each frame, while the window drains.

#### Parameters

##### cfa

[`CFA`](#cfa)

The Bayer pattern of the input.

#### Returns

A module that takes a `Gray` stream of raw samples and returns a `Gray` stream of the
same size, the green of each pixel.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `GrayT`\>

#### Example

```ts
const green = DemosaicHaGreen('rggb')(raw);
```

***

### DemosaicLossy()

> **DemosaicLossy**(`cfa`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`number`, `number`, `RgbT`\>

Converts a Bayer image to RGB at half the resolution, one RGB pixel for each 2x2 tile.

Red and blue are the tile's own samples, and green is the mean of its two, rounded down. Nothing
is interpolated, so this is the smallest of the demosaic modules: it buffers a single line.

#### Parameters

##### cfa

[`CFA`](#cfa)

The Bayer pattern of the input.

#### Returns

A module that takes a `Gray` stream of raw samples, of even width and height, and returns
an `Rgb` stream of half its width and half its height.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`number`, `number`, `RgbT`\>

#### Example

```ts
const rgb = DemosaicLossy('rggb')(raw); // 1920x1080 raw to 960x540 RGB
```

***

### DemosaicMhc()

> **DemosaicMhc**(`cfa`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

Converts a Bayer image to RGB at full resolution, by the Malvar-He-Cutler method.

This is bilinear interpolation corrected by the gradient of the color sampled at the pixel, with
fixed linear 5x5 filters. The results are rounded and clamped to 0-255, and the borders are
mirrored. It is sharper than [DemosaicBilinear](#demosaicbilinear), for 4 line buffers instead of 2.

The input stalls for 2 cycles after each row, and for 2 rows after each frame, while the window drains.

#### Parameters

##### cfa

[`CFA`](#cfa)

The Bayer pattern of the input.

#### Returns

A module that takes a `Gray` stream of raw samples and returns an `Rgb` stream of the
same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

#### Example

```ts
const rgb = DemosaicMhc('rggb')(raw);
```

***

### MosaicLossy()

> **MosaicLossy**(`cfa`): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `GrayT`\>

Converts an RGB image to a Bayer one of the same size, by keeping a single channel of each pixel.

The other two channels are dropped, without any filtering. It is useful to feed RGB test images to
a pipeline that expects raw samples.

#### Parameters

##### cfa

[`CFA`](#cfa)

The Bayer pattern of the output.

#### Returns

A module that takes an `Rgb` stream and returns a `Gray` stream of raw samples of the same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `GrayT`\>

#### Example

```ts
const raw = MosaicLossy('rggb')(rgb);
```

***

### ToBinary()

> **ToBinary**\<`T`\>(`threshold`): \<`Width`, `Height`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `BinaryT`\>

Thresholds an image: a pixel becomes 1 where every one of its channels is at least the threshold's,
and 0 elsewhere.

The channels are compared as unsigned numbers, except those of `'svec'` pixels, which are signed.

#### Type Parameters

##### T

`T` *extends* `PxlValue`

#### Parameters

##### threshold

`T`

The threshold of each channel, as a pixel value of the input's type.

#### Returns

A module that takes a stream of pixels and returns a `Binary` stream of the same size.

\<`Width`, `Height`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `BinaryT`\>

#### Example

```ts
const bright = ToBinary(vec(uint8(128)))(gray);
const mask = ToBinary(rgb(200, 0, 0))(color); // red of 200 or more, any green and blue
```

***

### ToGray()

> **ToGray**(): \<`Width`, `Height`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `GrayT`\>

Converts an image to 8-bit gray, by a method that depends on the kind of its pixels:

- `'rgb'`: the luma, 0.299 R + 0.587 G + 0.114 B, in 8-bit fixed point and rounded down.
- `'yuv'`, `'yuv422'`: the Y channel.
- `'hsv'`: the V channel, the largest of R, G and B rather than the luma.
- `'gray'`: 0 stays 0, and any other value becomes 255. This is meant for `Binary` images.

Any other kind of pixel is an error when the design is elaborated.

#### Returns

A module that takes a stream of any of these pixels and returns a `Gray` stream of the same size.

\<`Width`, `Height`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `GrayT`\>

#### Example

```ts
const gray = ToGray()(rgb);
```

#### See

[ToGrayscale](#tograyscale) to keep the RGB format.

***

### ToGrayscale()

> **ToGrayscale**\<`Width`, `Height`\>(`img`): `ImgStream`\<`Width`, `Height`, `RgbT`\>

Removes the color of an RGB image, but keeps its format: the three channels of each output pixel are
the luma of the input one, as computed by [ToGray](#togray).

Unlike the other conversions it has no generics to give first, and is applied directly to the image.

#### Type Parameters

##### Width

`Width` *extends* `number`

##### Height

`Height` *extends* `number`

#### Parameters

##### img

`ImgStream`\<`Width`, `Height`, `RgbT`\>

The `Rgb` stream to convert.

#### Returns

`ImgStream`\<`Width`, `Height`, `RgbT`\>

An `Rgb` stream of the same size, with R = G = B.

#### Example

```ts
const desaturated = ToGrayscale(rgb);
```

***

### ToHsv()

> **ToHsv**(): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `HsvT`\>

Converts an RGB image to HSV, with 8 bits per channel:

- H: the hue in steps of 2 degrees, from 0 to 179. Red is 0, green 60 and blue 120.
- S: the saturation, from 0 to 255.
- V: the value, the largest of R, G and B.

Grays have H = S = 0. H and S are rounded down to within one step of the exact value. Each takes a
division, so to only select a hue, `HueFilter` is much smaller. Its hues have another scale.

#### Returns

A module that takes an `Rgb` stream and returns an `Hsv` stream of the same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `HsvT`\>

#### Example

```ts
const hsv = ToHsv()(rgb);
```

***

### ToRgb()

> **ToRgb**(): \<`Width`, `Height`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

Converts an image to 8-bit RGB, by a method that depends on the kind of its pixels:

- `'gray'`: the 8-bit gray, copied to the three channels.
- `'yuv'`: full-range BT.601 (as in JPEG), with U and V centered on 128:
  R = Y + 1.402 (V - 128), G = Y - 0.344 (U - 128) - 0.714 (V - 128), B = Y + 1.772 (U - 128).
  The coefficients are rounded to 1/64ths, and the results rounded down and clamped to 0-255.
- `'yuv422'`: the same, for pairs of pixels that share their U and V. The first pixel of a pair is
  [Y, U] and the second [Y, V], so the width must be even.

Any other kind of pixel, `'rgb'` included, is an error when the design is elaborated.

#### Returns

A module that takes a stream of any of these pixels and returns an `Rgb` stream of the same size.

\<`Width`, `Height`, `PT`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbT`\>

#### Example

```ts
const rgb = ToRgb()(yuv);
```

***

### ToRgba()

> **ToRgba**(): \<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbaT`\>

Adds an opaque alpha channel, 255, to an RGB image.

#### Returns

A module that takes an `Rgb` stream and returns an `Rgba` stream of the same size.

\<`Width`, `Height`\>(`img`) => `ImgStream`\<`Width`, `Height`, `RgbaT`\>

#### Example

```ts
const rgba = ToRgba()(rgb);
```
