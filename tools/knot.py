# SPDX-FileCopyrightText: Copyright (c) Kitware Inc.
# SPDX-License-Identifier: BSD-3-Clause

"""Sample a torus knot with Tack. Run with Python 3.11+ and tack-core[cpu]."""

import argparse
import math

import tack


@tack.kernel
def sample_knot(points, rings, sides, p, q):
    for i in range(rings * sides):
        u = 6.28318530718 * float(i // sides) / float(rings)
        v = 6.28318530718 * float(i % sides) / float(sides)
        # Sweep a small circle along a (p, q) curve on a torus.
        a = float(p) * u
        b = float(q) * u
        radius = 1.46 + 0.72 * math.cos(b)
        dr = -0.72 * float(q) * math.sin(b)
        tx = dr * math.cos(a) - float(p) * radius * math.sin(a)
        ty = dr * math.sin(a) + float(p) * radius * math.cos(a)
        tz = 0.72 * float(q) * math.cos(b)
        length = math.sqrt(tx * tx + ty * ty + tz * tz)
        # The torus normal and its cross product with the unit tangent
        # form a local basis for the tube cross-section.
        nx = math.cos(b) * math.cos(a)
        ny = math.cos(b) * math.sin(a)
        nz = math.sin(b)
        c = 0.30 * math.cos(v)
        s = 0.30 * math.sin(v) / length
        points[i, 0] = radius * math.cos(a) + c * nx + s * (ty * nz - tz * ny)
        points[i, 1] = radius * math.sin(a) + c * ny + s * (tz * nx - tx * nz)
        points[i, 2] = 0.72 * math.sin(b) + c * nz + s * (tx * ny - ty * nx)


def evaluate(p=2, q=3):
    rings, sides = 1024, 64
    points = tack.empty((rings * sides, 3))
    sample_knot(points, rings, sides, p, q)
    return points.numpy().reshape(rings, sides, 3)


if __name__ == "__main__":
    import numpy as np

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--device", default="cpu")
    parser.add_argument("--p", default=2, type=int)
    parser.add_argument("--q", default=3, type=int)
    args = parser.parse_args()
    tack.set_default_device(args.device)
    np.save("knot.npy", evaluate(args.p, args.q))
