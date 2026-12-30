#!/bin/sh
# Builds the viewer into web/. Needs Rust with the wasm32-unknown-unknown target, and wasm-bindgen 0.2.131.
set -e
cd "$(dirname "$0")"
PATH="$HOME/.cargo/bin:$PATH"
cargo build --release -p aalma-view --target wasm32-unknown-unknown
wasm-bindgen --target web --no-typescript --out-dir ../web target/wasm32-unknown-unknown/release/aalma_view.wasm
