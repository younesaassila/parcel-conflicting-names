# Parcel: "Bundles must have unique names. Conflicting names:" — Repro repo

## Problem

When building a web extension that uses **Manifest V3** with a `background.service_worker`, Parcel throws the error:

> **Bundles must have unique names. Conflicting names:**

This error appears only when an extension page (for example `options.html`) is linked from another extension page (for example `installed.html` that is shown to the user after installation).

Building the same project using **Manifest V2** does **not** produce the error.

## Reproduction

### Install dependencies

```bash
npm install
```

### Build for Manifest V2

```bash
npm run build:mv2
```

This command completes successfully.

### Build for Manifest V3

```bash
npm run build:mv3
```

This command throws the error.
