# LAI canopy viewer

An interactive 3D viewer of UAV LiDAR point clouds and of the leaf area index (LAI) that machine
learning models predict from them: the vertical LAI profile (the partial LAI of each 2 m height
bin) and the total LAI of every 2 m × 2 m prediction column. It accompanies the paper
*Synthetic-to-real machine learning enables retrieval of forest leaf area index from UAV LiDAR* (DOI coming soon).

## What the viewer shows

- **Synthetic stands:** 7 test stands, with their LAI labels from the leaf meshes and the
  predictions of the models that were not trained on them.
- **ECOSENSE forest:** all 24 reference positions on all 38 LiDAR acquisition
  dates, with the model predictions and the field references HDHP-LAI, DHP-LAI and LT-LAI.
- **Points:** every point of each data set (ECOSENSE: every point in the prediction columns around the reference position).

The Help in the viewer explains the data, the layers and the controls.

## Where the data lie

This repository holds the viewer and its catalog (`catalog.json`). The data sets are served from
<https://s3.bwsfs.uni-freiburg.de/frct-lai-viewer/2026-12-03/>, one folder per data set under `cache/items/`. The data host answers this site
only, so a copy of the page elsewhere cannot load them.

## Citation and license

When you use the viewer or its data, please cite the paper, *Synthetic-to-real machine learning enables retrieval of forest leaf area index from UAV LiDAR* (DOI coming soon), the data (DOI coming soon), and the data sources below.

- **Code:** MIT license (`LICENSE`).
- **Data** (`catalog.json` and the data sets): CC BY 4.0 (`LICENSE-DATA`).

## Privacy

This page is served by GitHub Pages, and its data sets by bwSFS, a research data storage service at the University of Freiburg. Both log requests with IP addresses (bwSFS keeps audit logs of its whole system); the authors log nothing. The viewer sets no cookies; it keeps only display settings in your browser.

## Data and software

- ECOSENSE point clouds: Gassilloud, Koch & Goeritz (2026),
  <https://doi.org/10.64898/2026.09.16.751970>
- Field LAI: the methods and the data of autumn 2024 (DHP-LAI, LT-LAI), Lotz et al. (2026),
  <https://doi.org/10.5194/bg-23-1949-2026>; the HDHP-LAI series to 2026, the paper above
- Synthetic stands: The Grove (van Keulen, 2025), growpy (Sperlich & Jaksztat, 2026) and HELIOS++
  (Winiwarter et al., 2022)
- three.js r160 (MIT license), included in `js/lib/three/`

## Feedback

Questions and suggestions are welcome as GitHub issues.
