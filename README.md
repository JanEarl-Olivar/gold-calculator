# gold-caclulator

## Gold Calculator App (Vue 3)

This app has:
- **Register/Login** (demo auth stored in `localStorage`)
- **Gold Calculator** (protected page) with:
  - Grams input
  - Purity dropdown (with the provided PHP rates)
  - Design dropdown (predefined making/design charge)
  - Auto-calculation with 12% tax

### Formula

\[
(\text{grams} \times \text{gold rate}) + \text{making charge} + 12\% \text{ tax} = \text{Total Gold Amount}
\]

Tax is computed as **12% of the subtotal**:

\[
\text{subtotal} = (\text{grams} \times \text{rate}) + \text{making}
\]
\[
\text{tax} = 0.12 \times \text{subtotal}
\]
\[
\text{total} = \text{subtotal} + \text{tax}
\]

### Gold rates (PHP per gram)
- **24k**: ₱9,942.97
- **23k**: ₱9,528.68
- **22k**: ₱9,114.39
- **18k**: ₱7,457.23
- **14k**: ₱5,800.06
- **10k**: ₱4,142.90

### Making/design charges
Design options and charges are defined in `src/views/GoldCalculator.vue` (you can edit values anytime).

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
