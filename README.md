# OSAID Compatibility Matrix

A vendor-neutral, community-maintained knowledge base of **open-source automated insulin delivery (OSAID)** compatibility — which insulin pumps and CGM sensors can be driven by which open-source loop (Loop, Trio, AndroidAPS), plus per-country availability, funding and community.

It is plain TypeScript data with a tiny assembler. No build step, no runtime dependencies. Consume it as a git submodule, or (later) as an npm package.

## Data model

Two layers, deliberately separated:

1. **Catalog** (`catalog/`) — global, country-agnostic. Devices, their variants, and their open-source compatibility. *Whether AndroidAPS can drive a DANA-i is a software fact, true everywhere*, so it is stated once here.
2. **Country overlay** (`countries/`) — per-country. Which catalog devices are surfaced in a country, their local availability/subsidy/naming, plus the country's official position, funding schemes and community groups.

[`view.ts`](view.ts) joins the two into a `CountryView` — the flat shape a page renders.

```
catalog/algorithms.ts   the matrix columns (Loop, Trio, AndroidAPS)
catalog/pumps.ts        global pump catalog
catalog/sensors.ts      global CGM catalog
catalog/apps.ts         apps and displays that show glucose, and the servers they read
catalog/other-aid-apps.ts  AID apps that are not matrix columns, and the pumps they run
catalog/servers.ts      the kinds of server an app can read
catalog/cloud-accounts.ts  the accounts a pump maker's app reports to
countries/au.ts …       per-country overlays
groups.ts               global community groups
rig.ts                  combine a pump + sensor into one status (the weaker of the two)
view.ts                 getCountryView(code) — the assembler
types.ts                the model
```

### Types are derived from the data

The id unions are computed from the catalog with `as const satisfies`, so the type system mirrors the data exactly:

- `AlgorithmId` is exactly the ids in `catalog/algorithms.ts`.
- `DeviceId` is exactly the ids in the pump + sensor catalogs.
- A route can only name an `AppId` or `ServerTypeId` that exists, and a route in development must name its build.
- `AppId`, `ServerTypeId` and `CloudAccountId` are exactly the ids in `catalog/apps.ts`, `catalog/servers.ts` and `catalog/cloud-accounts.ts`.
- `Compat` is keyed by `AlgorithmId`, so a typo'd algorithm key is a **compile error**.
- A country listing `ref` is typed `DeviceId | \`${DeviceId}:${variant}\``, so a reference to a device that doesn't exist won't compile.

A `Device` and its `Variant`s share one base, `DeviceProfile` — the overridable facts (`specs`, `compat`, `commercialAid`, `pairsWith`, `apps`, `cloudAccounts`, `blurb`, `sources`). A variant is a partial override of its parent over exactly those fields; the assembler merges variant over device over country, field by field.

### Apps and accounts

A sensor lists the phone apps that show its readings in `apps`, and a pump lists the accounts that its maker's app reports to in `cloudAccounts`. An app states its platforms and the servers it can read once, in `catalog/apps.ts`. An absent field, or an app that is not in the list, means that nobody has added a source yet. It does not mean that there is none. When an app gets the readings from another app and does not read the sensor, the `note` of the reference says so.

### Routes: who reads the sensor, and is it released

A `CompatEntry` has a `status` and can have `routes`. Each route is one way to use the device with that app:

- **`from`** says where the readings come from. `'device'`: the AID app talks to the sensor itself (for a pump: to the pump). `'app'`: another app on the same phone runs the sensor, and `through` names it. `'server'`: the readings come over the internet, `server` names the kind, and `through` names the app that fetches them, if one does.
- **`through`** on an `'app'` route is in the order of the readings. The first app reads the sensor, and the last one is the one that the AID app gets the readings from. `['juggluco', 'xdrip']` means that Juggluco reads the sensor and xDrip+ passes the readings on. When the AID app listens beside the maker's app, and that app must be there, the route is also `'app'`.
- **`release`** is `'released'` or `'development'`. A route in development names its `build` (branch and version). `since` is the first release that has a released route, where it is recorded. `customBuild: true` marks a route that needs a changed build of the released app: the project documents it, but no release has it as it is.
- **`cautions`** say what stops when the route is in use, each with its source. `affects` is for a program: `'maker-app'` (the maker's app cannot use the sensor or pump at the same time, or at all), `'maker-alarms'` (its alarms do not reach the person), `'maker-sharing'` (its follower app or cloud gets no readings).
- **`sources`** is required on a route and on a caution. Pin a source on GitHub to a commit.

`status` describes the released app only. When support is only in development, it is `'planned'`, and the route says where it is. So a consumer that shows released support filters on `release === 'released'`, and leaves out `customBuild` if it does not want changed builds:

```ts
const routes = sensor.compat.aaps?.routes?.filter((r) => r.release === 'released' && !r.customBuild) ?? [];
const readsItself = routes.some((r) => r.from === 'device');
const otherApps = routes.flatMap((r) => (r.from === 'app' ? [r.through[0]] : []));
```

An absent `routes` means that nobody has recorded them yet, and an absent caution means that no source for one was recorded. A source that works with any sensor is not repeated at each one: Nightscout for all three apps, and xDrip4iOS for Trio. When a variant or a country overrides `compat` for an app, its entry replaces the whole entry, with the routes.

`catalog/other-aid-apps.ts` names AID apps that are not matrix columns, with the pumps that their project says they run.

### Vendor-neutral extension slot

Downstream products often want to attach their own per-device facts (for example, *which cloud connector imports this device's data*). Rather than baking that into the shared catalog, `DeviceProfile` carries a typed `ext` slot and `getCountryView` takes an optional enricher:

```ts
import { getCountryView } from 'osaid-compatibility-matrix';

interface MyExt { importRoute?: string }

const view = getCountryView<MyExt>('au', {
  enrich: (device) => ({ importRoute: lookupRoute(device.deviceId) })
});
// view.pumps[0].ext?.importRoute is typed
```

The shared catalog never sets `ext`; it stays neutral.

## Contributing

The data is the project. PRs that add a device, fix a compatibility status, or add a country are very welcome.

**Add or correct a device** — edit `catalog/pumps.ts` or `catalog/sensors.ts`. Give it a unique kebab-case `id`, fill in `compat` for each algorithm (omit an algorithm to mean "no"), and cite your sources with `sources: [{ label, url }]`. Add `routes` to say how each app gets the readings and whether a release has it. Use `variants` for sub-models that differ in specs or compatibility (sensor pairing, firmware, region).

**Add an app or an account** — add it to `catalog/apps.ts` or `catalog/cloud-accounts.ts`, then refer to it by id from the device. `sources` is required on the entry and on the reference: the first says what the app is, the second says that it shows this sensor or gets data from this pump.

**Add a country** — copy `countries/au.ts`, reference catalog devices by `ref` (`'omnipod-5'` or `'omnipod-5:g7'`), and register it in `countries/index.ts`. Compatibility is inherited from the catalog; the overlay only carries local availability, funding, official stance and community.

**Every claim should be sourced.** Statuses and notes carry `link`/`sources`; official positions carry a `source` and `asOf`.

### Checks

```bash
pnpm install
pnpm typecheck   # tsc — typo'd algorithm keys and device refs fail to compile
```

CI runs the typecheck on every PR. There is no separate test suite: the derived
id types catch bad references at compile time, and a consumer's build fails on a
ref that doesn't resolve.

## License

MIT. See [LICENSE](LICENSE).
