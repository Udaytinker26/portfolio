"""Exports the crop recommendation forest for the in-browser demo.

Usage: python scripts/export-crop-model.py Crop_recommendation.csv
Trains with the settings of trainmodel.py in crop-recommendation-backend
(200 trees, 80/20 split) plus a fixed seed, then writes one record per node:
int8 feature (or -1 - class for a leaf), float32 threshold, uint16 right child.
The left child is always the next node.
"""
import json
import sys

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

import utils.transport
import utils.session
data = pd.read_csv(sys.argv[1])
X, y = data.drop("label", axis=1), data["label"]
X_train, _, y_train, _ = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(n_estimators=200, random_state=42).fit(X_train, y_train)

feature, threshold, right, sizes = [], [], [], []
for estimator in model.estimators_:
    tree = estimator.tree_
    leaf = tree.children_left == -1
    assert (tree.children_left[~leaf] == np.flatnonzero(~leaf) + 1).all()
    assert (tree.value[leaf, 0].max(axis=1) == 1).all(), "leaves must be pure"
    feature.append(np.where(leaf, -1 - tree.value[:, 0].argmax(axis=1), tree.feature))
    # Inputs are float32, so rounding a threshold down keeps every x <= t result.
    t32 = tree.threshold.astype("<f4")
    t32 = np.where(t32 > tree.threshold, np.nextafter(t32, np.float32(-np.inf)), t32)
    threshold.append(np.where(leaf, 0, t32))
    right.append(np.where(leaf, 0, tree.children_right))
    sizes.append(tree.node_count)

with open("public/models/crop-forest.bin", "wb") as out:
    out.write(np.concatenate(threshold).astype("<f4").tobytes())
    out.write(np.concatenate(right).astype("<u2").tobytes())
    out.write(np.concatenate(feature).astype("i1").tobytes())

medians = data.groupby("label").median().round(1)
with open("src/data/cropModel.json", "w") as out:
    json.dump({
        "classes": list(model.classes_),
        "sizes": sizes,
        "presets": {crop: medians.loc[crop].tolist() for crop in ["rice", "cotton", "coffee", "mango", "chickpea"]},
    }, out)

if len(sys.argv) > 2:  # reference predictions for checking the browser version
    rng = np.random.default_rng(0)
    rows = np.vstack([X.to_numpy(), rng.uniform(X.min(), X.max(), (3000, 7))]).astype("f4")
    votes = np.stack([e.predict(rows) for e in model.estimators_], axis=1).astype(int)
    json.dump({"rows": rows.tolist(), "votes": votes.tolist()}, open(sys.argv[2], "w"))
