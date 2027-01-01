[**imagelib**](README.md)

***

# simulation

## Functions

### ReadImgToStream()

> **ReadImgToStream**\<`Width`, `Height`, `T`\>(`xres`, `yres`, `ty`, `filename`): () => `ImgStream`\<`Width`, `Height`, `T`\>

Reads an image file and sends it as a stream of one frame.
A test module, for simulation only.

#### Type Parameters

##### Width

`Width` *extends* `number`

##### Height

`Height` *extends* `number`

##### T

`T` *extends* `AnyPxlType`

#### Parameters

##### xres

`Width`

The width of the image which must match the the file.

##### yres

`Height`

The height of the image which must match the the file.

##### ty

`T`

The type of the pixels.

##### filename

`string`

The image filename, in any format that sharp reads.

#### Returns

A module without ports that returns the stream.

() => `ImgStream`\<`Width`, `Height`, `T`\>

#### Example

```ts
const input = ReadImgToStream(160, 120, Rgb, 'images/input.png')();
```

***

### SimCfaSensor()

> **SimCfaSensor**\<`Width`, `Height`, `Bits`\>(`xres`, `yres`, `bits`, `pattern`, `filename`): () => `ImgStream`\<`Width`, `Height`, `PxlTypeOf`\<`"gray"`, `1`, `Bits`\>\>

Reads a color image file and sends the raw pixels that a sensor with a Bayer color filter array would give.
A test module, for simulation only.

Each pixel of the file becomes the 2x2 pixels of the pattern, so the stream has twice the width and height of the file.

#### Type Parameters

##### Width

`Width` *extends* `number`

##### Height

`Height` *extends* `number`

##### Bits

`Bits` *extends* `number`

#### Parameters

##### xres

`Width`

The width of the stream (twice the width of the file).

##### yres

`Height`

The height of the stream (twice the height of the file).

##### bits

`Bits`

The number of sensor bits per pixel.

##### pattern

[`CFA`](conversions.md#cfa)

The CFA pattern, e.g., 'bggr', 'rggb', etc.

##### filename

`string`

The image filename, in any format that sharp reads.

#### Returns

A module without ports that returns the stream of `'gray'` pixels of `bits` bits.

() => `ImgStream`\<`Width`, `Height`, `PxlTypeOf`\<`"gray"`, `1`, `Bits`\>\>

#### Example

```ts
const raw = SimCfaSensor(320, 240, 8, 'bggr', 'images/input.png')();
const rgb = DemosaicBilinear('bggr')(raw);
```

***

### WriteImgFromStream()

> **WriteImgFromStream**(`filename`): \<`W`, `H`, `PT`\>(`stream`) => `Signal`\<`bit`\>

Receives one frame of a stream and writes it to an image file. A test module, for simulation only.

The module returns a signal that is 0 until the file is written, and then 1.  Use the done signal to ensure the
file is written before ending simulation.

#### Parameters

##### filename

`string`

The image filename. Its extension gives the format.

#### Returns

A module that takes the stream, of pixels with 1, 3 or 4 channels, and returns the done signal.

\<`W`, `H`, `PT`\>(`stream`) => `Signal`\<`bit`\>

#### Example

```ts
const done = WriteImgFromStream('images/output.png')(output);
monitor.watch(done, () => endsim());
```
