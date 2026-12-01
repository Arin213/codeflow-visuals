# energy-footprint

One page load. One image. One comment. What each of them costs, in watt-hours and grams of CO2e — and what the number becomes when you multiply it by the people who see it.

```console
$ energy-footprint 2000 --device laptop --network wifi --views 100000
    2000.0 kB on laptop over wifi, 90.0s
           0.87 Wh   0.392 g CO2e   (13.8% transfer, rest is the device being on)
           x100000 x1.0: 87.0 kWh, 39.2 kg CO2e, about 230.59 km in a car
```

Run it with no argument for a table of reference points, from a comment's text to an autoplaying hero video.

Python 3.9+, standard library only. No accounts, no API, no telemetry.

## The one result worth knowing

**On wifi, the device is the bigger term — and it scales with attention, not bytes.**

```console
$ energy-footprint 2000 --device laptop --network wifi --seconds 20
           0.287 Wh   0.129 g CO2e   (41.9% transfer, rest is the device being on)
$ energy-footprint 2000 --device laptop --network wifi --seconds 120
           1.12 Wh    0.504 g CO2e   (10.7% transfer, rest is the device being on)
```

Same two megabytes. Six times the attention. 3.9 times the energy.

**On mobile data the ordering flips.**

```console
$ energy-footprint 2000 --device phone --network 4g --seconds 20
           0.311 Wh   0.140 g CO2e   (96.4% transfer, rest is the device being on)
```

The same page costs more on a phone over 4G than on a laptop over wifi, and 96% of it is the radio. So "the device is the expensive part" is a wifi statement. If your traffic is mobile, the kilobytes are the lever and the screen is noise. Run both before you pick which one to optimise — that is the entire point of the tool.

## Where the constants come from

Every number in `energy.py` is a rounded midpoint of a published *range*:

| Constant | Value used | Reality |
|---|---|---|
| Transfer energy, fixed | 0.060 kWh/GB | 0.01–0.10 depending on network and study |
| Transfer energy, 4G | 0.150 kWh/GB | 0.10–0.30, mobile radio is the expensive part |
| Device draw, phone | 2 W | 1–3 W screen on |
| Device draw, laptop | 30 W | 15–50 W, wildly model-dependent |
| Grid intensity | 450 g CO2e/kWh | 50 (hydro) to 900 (coal) |

The ranges overlap by an order of magnitude, because the literature does. Treat any single output as a ratio between two options, never as a measurement. Two runs with the same inputs are comparable to each other; neither is comparable to a published figure from a different model.

Documented limitations, stated plainly:

- **Embodied carbon is excluded.** Manufacturing the phone dwarfs everything you do with it, but it is not attributable to one page view.
- **Data-centre energy is excluded** unless you fold it into the transfer constant. Server-side amortised cost is small per request and large per video.
- **Caching, CDN, and compression change the transfer term, not the device term.** If a tool tells you a CDN made a page 40% greener, it is 40% greener on the smaller of the two terms.
- **`km_driven` uses 170 g CO2e/km**, a mid-size petrol car. It is there to make a gram figure legible, not to be precise.

## Use it in a build

```python
from energy import load, at_scale

page = load(2000, device="phone", network="4g")
print(page["wh"], page["g_co2e"])

month = at_scale(page, views=250_000, repeat=1.4)
print(month["kwh"], month["kg_co2e"])
```

`load(kb, device, network, seconds=None, grid=450)` returns `wh`, `g_co2e`, and `share_transfer_pct` so you can see which term dominates before you optimise the wrong one.

## Why this exists

It is the arithmetic behind a video I made about HTTP requests — what actually moves, and what it costs to move it. If you want the visual version:

- Explainers: https://www.youtube.com/@codeflowvisuals
- The tool that times narration to frames: https://github.com/Arin213/measure-timing

The constants are not mine and this model is not novel — Sustainable Web Design and the IEA both publish better-sourced versions. What is missing from most of them is the second half of the sentence: *and the device is the expensive part*. Steal the framing.

MIT licensed. See [LICENSE](LICENSE).
