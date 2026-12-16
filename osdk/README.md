<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-seibutsu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-seibutsu-v1`
- **Display Name**: Seibutsu Biodiversity Catalog
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `seibutsuBiodiversityCatalogToRepositoryAnchor` -> `gov.RepositoryAnchor`, `seibutsuBiodiversityCatalogToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `Taxon` (PK: `entityId`) — A biological taxonomic rank entry (e.g., phylum, family) registered in the catalog.
- `Trait` (PK: `entityId`) — A morphological or ecological trait record associated with a taxon.
- `Observation` (PK: `entityId`) — A field observation record linking a taxon to a specific location and time.
- `PresetTaxon` (PK: `entityId`) — A seed taxon definition from the kami-vegetation preset used for initial catalog population.
- `CoverageSummary` (PK: `entityId`) — An aggregated summary of catalog coverage including counts of taxa, traits, and observations.
