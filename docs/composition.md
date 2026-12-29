[**imagelib**](README.md)

***

# composition

## Functions

### ApplyMask()

> **ApplyMask**\<`T`\>(`fill`): \<`Width`, `Height`, `PT`\>(`img`, `mask`) => `ImgStream`\<`Width`, `Height`, `PT`\>

Replaces the pixels of an image by a constant where a mask is 0, and keeps them where it is 1.

A pixel and its mask bit are taken together, only when both are present, so the two streams may
arrive at different times. When both come from the same [ForkImg](#forkimg), the image usually needs a
`PixelBuf` to wait for its mask. The output is registered, without loss of throughput.

#### Type Parameters

##### T

`T` *extends* `PxlValue`

#### Parameters

##### fill

`T`

The pixel to put where the mask is 0.

#### Returns

A module that takes the image, a stream of pixels, and the mask, a `Binary`
stream of the same size, and returns the masked image, of the image's size and type.

\<`Width`, `Height`, `PT`\>(`img`, `mask`) => `ImgStream`\<`Width`, `Height`, `PT`\>

#### Example

```ts
const black = rgb(0, 0, 0);
const masked = ApplyMask(black)(img, mask);
```

***

### ForkImg()

> **ForkImg**\<`N`\>(`n`): \<`Width`, `Height`, `PT`\>(`img`) => `Bank`\<`N`, `ImgStream`\<`Width`, `Height`, `PT`\>\>

Splits a stream into `n` identical copies, to process an image in several ways at once.

A pixel advances only when every consumer takes it, so the copies stay aligned, and the slowest
consumer sets the pace. There is no buffering:

- When copies meet again after paths of different latency, as in [ApplyMask](#applymask), the faster path
  needs a `PixelBuf` deep enough to cover the difference, or the pipeline deadlocks.
- A copy is valid only when the consumers of the others are ready, so at most one consumer may wait
  for valid before it raises ready.

#### Type Parameters

##### N

`N` *extends* `number`

#### Parameters

##### n

`N`

The number of copies.

#### Returns

A module that takes a stream of any pixel type and returns an array of `n` streams of the same size and type.

\<`Width`, `Height`, `PT`\>(`img`) => `Bank`\<`N`, `ImgStream`\<`Width`, `Height`, `PT`\>\>

#### Example

```ts
const [a, b] = ForkImg(2)(img);
const mask = HueFilter(256, 25)(a);
const delayed = PixelBuf(32)(b);
const masked = ApplyMask(rgb(0, 0, 0))(delayed, mask);
```
