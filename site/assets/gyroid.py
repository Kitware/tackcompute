# SPDX-FileCopyrightText: Copyright (c) Kitware Inc.
# SPDX-License-Identifier: BSD-3-Clause

"""Extract a level surface from a cubic field. Run in a Tack environment."""

import argparse
import math

import tack
import tack.dataset as td


@tack.func
def gyroid(x):
    return (tack.sin(x[0]) * tack.cos(x[1])
            + tack.sin(x[1]) * tack.cos(x[2])
            + tack.sin(x[2]) * tack.cos(x[0]))


def make_volume():
    width = 2.5 * math.pi
    volume = td.uniform_grid((6, 6, 6), origin=(-width / 2,) * 3,
                             spacing=(width / 5,) * 3)
    volume.fields["g"] = td.interpolate(volume, gyroid, td.H1(volume, order=3))
    return volume


def extract(volume, level):
    return td.contour(volume, "g", level, subdivision=8)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--level", type=float, default=0.0)
    parser.add_argument("--device", default="cpu")
    args = parser.parse_args()
    tack.set_default_device(args.device)
    surface = extract(make_volume(), args.level)
    print(f"Level {args.level:g}: {surface.num_cells:,} triangles")
