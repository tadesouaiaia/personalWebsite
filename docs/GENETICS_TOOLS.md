# Browser versions of sibArc and POPout

The file tools run in a web worker. Input files are read locally, and the reports are returned as downloadable text. The bundled examples come from the upstream repositories.

- **sibArc** uses [the upstream Python source at `dbe8295`](https://github.com/tadesouaiaia/sibArc/tree/dbe8295cfc36570168c2e41aa6e2080ac5604b2a) with Pyodide 0.27.7. The local copy closes its report before the browser reads it and uses Matplotlib's Agg backend and built-in math rendering. Its figure lists the heritability estimates available in the selected mode. The browser supplies a header to the upstream parser, fixes the random seed at 0, and shows the generated PNG with a PDF download. The example report displays the outermost tails.
- **POPout** uses [the upstream C++ source at `682b3d7`](https://github.com/tadesouaiaia/POPout/tree/682b3d72190be61be1ed2580899e2c72de060b48) with the default 1% tails and 100% regression range. The browser normalizes input delimiters to whitespace and recognizes the column order from labeled headers. The browser build adds `--plotData` to export the observed and expected percentile means from the same run. Chart.js renders those means in a downloadable PNG.

From a checkout of the pinned POPout commit, apply [the plot-data patch](../assets/genetics/popout-plot-data.patch) and use Emscripten 4.0.10 to rebuild the browser artifacts:

```sh
git apply --unidiff-zero /path/to/website/assets/genetics/popout-plot-data.patch
em++ -O2 -std=c++17 -fexceptions \
  -sMODULARIZE=1 -sEXPORT_NAME=createPopout -sENVIRONMENT=worker \
  -sINVOKE_RUN=0 -sFORCE_FILESYSTEM=1 -sALLOW_MEMORY_GROWTH=1 \
  -sEXPORTED_RUNTIME_METHODS=FS,callMain \
  -o /path/to/website/assets/genetics/popout.js \
  cpp/src/main.cpp cpp/src/pop_data.cpp cpp/src/stats.cpp
```
