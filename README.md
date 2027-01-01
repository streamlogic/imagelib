# JackRabbit FPGA Image Processing Library

This is a **limited preview** library of image processing modules for FPGAs.  It's implemented in the new JackRabbit system-design
language.  The preview is limited to fixed-resolution images and includes only a subset of the whole library.

You **do not need to clone this repository**, clone the [imagelib-example](https://github.com/streamlogic/imagelib-example.git) as a template to create your own pipeline.

## Images and Pixels

For fixed-resolution modules, an image is simply an AXI stream of pixels.  The pixel type includes both the shape of the data (bit width and number of channels) and a kind that indicates the format of the pixel data (`'rgb' | 'rgba' | 'yuv422' | 'yuv' | 'hsv' | 'gray' | 'uvec' | 'svec'`).

## Modules

### Conversions

| Function | Description |
|---|---|
| [DemosaicLossy](docs/conversions.md#demosaiclossy) | Bayer to RGB at half resolution, without interpolation |
| [DemosaicBilinear](docs/conversions.md#demosaicbilinear) | Bayer to RGB by bilinear interpolation |
| [DemosaicMhc](docs/conversions.md#demosaicmhc) | Bayer to RGB by the Malvar-He-Cutler method |
| [DemosaicHa](docs/conversions.md#demosaicha) | Bayer to RGB by the edge-directed Hamilton-Adams method |
| [DemosaicHaGreen](docs/conversions.md#demosaichagreen) | Bayer to the green channel only, by the Hamilton-Adams method |
| [MosaicLossy](docs/conversions.md#mosaiclossy) | RGB to Bayer, keeping one channel per pixel |
| [ToBinary](docs/conversions.md#tobinary) | Threshold to a binary image |
| [ToGray](docs/conversions.md#togray) | RGB, YUV, HSV or binary to 8-bit gray |
| [ToGrayscale](docs/conversions.md#tograyscale) | Remove the color of an RGB image, keeping the RGB format |
| [ToRgb](docs/conversions.md#torgb) | Gray or YUV to RGB |
| [ToRgba](docs/conversions.md#torgba) | RGB to RGBA, with an opaque alpha channel |
| [ToHsv](docs/conversions.md#tohsv) | RGB to HSV |

### Composition

| Function | Description |
|---|---|
| [ForkImg](docs/composition.md#forkimg) | Split a stream into several identical copies |
| [ApplyMask](docs/composition.md#applymask) | Replace the pixels outside a mask by a constant |

### Filters

| Function | Description |
|---|---|
| [Channel](docs/filters.md#channel) | Extract one channel as a gray image |
| [HueFilter](docs/filters.md#huefilter) | Select the pixels close to a hue, as a binary mask |

### Image

| Function | Description |
|---|---|
| [MipiCamera](docs/image.md#mipicamera) | Turn parallel camera signals into an image stream |
| [MipiOut](docs/image.md#mipiout) | Turn an image stream into parallel video signals |
| [PixelBuf](docs/image.md#pixelbuf) | Buffer an image stream in a FIFO |

### Simulation

Test modules that connect a pipeline to image files. They need [sharp](https://sharp.pixelplumbing.com) (`npm install --save-dev sharp`).

| Function | Description |
|---|---|
| [ReadImgToStream](docs/simulation.md#readimgtostream) | Read an image file as a stream |
| [SimCfaSensor](docs/simulation.md#simcfasensor) | Read an image file as the Bayer pixels of a sensor |
| [WriteImgFromStream](docs/simulation.md#writeimgfromstream) | Write a stream to an image file, and signal when it is written |
