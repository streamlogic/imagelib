# Jackrabbit FPGA Image Processing Library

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
