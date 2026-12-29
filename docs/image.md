[**imagelib**](README.md)

***

# image

## Functions

### MipiCamera()

> **MipiCamera**\<`Width`, `Height`, `Bits`\>(`width`, `height`, `bits`): (`vsync`, `hsync`, `de`, `pixel`, `stream_en`) => `ImgStream`\<`Width`, `Height`, `PxlTypeOf`\<`"gray"`, `1`, `Bits`\>\>

Converts the parallel video signals of a camera, such as the output of a MIPI receiver, to an image stream.

Capture starts at the first falling edge of `vsync` with `stream_en` high, so that the stream begins with a whole frame. From then on, a pixel is taken in each cycle where `hsync` and `de` are both high. Clearing `stream_en` stops the capture at the end of the frame, on the next falling edge of `vsync`, so the stream always ends with a whole frame.

A camera can't wait, so the pixels go through a FIFO of 8192. If the pipeline falls further behind than that, pixels are lost, and a 0 takes the place of each one later, when the camera sends no pixel and the FIFO has room. The rest of the row is shifted, or more if the FIFO stays full, but the frame keeps its size. The next frames are intact as long as the blanking is enough to make up for the lost pixels.

#### Type Parameters

##### Width

`Width` *extends* `number`

##### Height

`Height` *extends* `number`

##### Bits

`Bits` *extends* `number`

#### Parameters

##### width

`Width`

The width of the image. The camera must send exactly this many pixels per row, as it isn't checked.

##### height

`Height`

The height of the image. The camera must send exactly this many rows per frame, as it isn't checked.

##### bits

`Bits`

The number of bits per pixel.

#### Returns

A module that takes the ports `vsync`, `hsync`, `de` (data enable), `pixel` and `stream_en`, all synchronous to the clock of the module, and returns a stream of `'gray'` pixels of `bits` bits. For a color sensor, these are the raw Bayer samples.

(`vsync`, `hsync`, `de`, `pixel`, `stream_en`) => `ImgStream`\<`Width`, `Height`, `PxlTypeOf`\<`"gray"`, `1`, `Bits`\>\>

#### Example

```ts
const raw = MipiCamera(1920, 1080, 8)(vsync, hsync, de, pixel, stream_en);
const rgb = DemosaicBilinear('rggb')(raw);
```

***

### MipiOut()

> **MipiOut**\<`Width`, `Height`, `T`\>(`img`, `last`, `de`, `pixel`): `void`

Converts an image stream to parallel video signals, for a display or a MIPI transmitter.

The pixels are output as they arrive, without a buffer or any blanking, and the receiver can't make the stream wait. It has no generics to give first, and is applied directly to the image and the ports.

#### Type Parameters

##### Width

`Width` *extends* `number`

##### Height

`Height` *extends* `number`

##### T

`T` *extends* `AnyPxlType`

#### Parameters

##### img

`ImgStream`\<`Width`, `Height`, `T`\>

The stream to output, of any pixel type.

##### last

`OPort`\<`bit`\>

High in the cycle of the last pixel of each frame, along with `de`.

##### de

`OPort`\<`bit`\>

Data enable: high in each cycle where `pixel` is valid.

##### pixel

`OPort`\<`PxlValueType`\<`T`\>\>

The pixel, of the type of the stream.

#### Returns

`void`

#### Example

```ts
MipiOut(rgb, disp_last, disp_de, disp_pixel);
```

***

### PixelBuf()

> **PixelBuf**\<`D`\>(`depth`): \<`Width`, `Height`, `T`\>(`img`) => `ImgStream`\<`Width`, `Height`, `T`\>

Buffers an image stream in a FIFO, in block RAM, without changing it.

Its main use is to balance paths of different latency that split at a `ForkImg` and meet again, as at an `ApplyMask`: put it on the faster path, deep enough to cover the difference. It also absorbs the stalls of a module downstream.

#### Type Parameters

##### D

`D` *extends* `number`

#### Parameters

##### depth

`D`

The number of pixels to buffer. It must be a power of two, or it is an error when the design is elaborated.

#### Returns

A module that takes a stream of any pixel type and returns a stream of the same size and type.

\<`Width`, `Height`, `T`\>(`img`) => `ImgStream`\<`Width`, `Height`, `T`\>

#### Example

```ts
const [a, b] = ForkImg(2)(img);
const mask = HueFilter(256, 25)(a);
const delayed = PixelBuf(32)(b);
const masked = ApplyMask(rgb(0, 0, 0))(delayed, mask);
```
