![](./docs/banner.svg)

# wlstmd/lab

This repository holds the Kubernetes configuration for my homelab, which serves
[wlstmd.cloud](https://wlstmd.cloud) and its subdomains.

Argo CD watches [`apps/`](apps/) for application definitions. Each application
points to its manifests or Helm chart, following the
[app-of-apps pattern](https://argo-cd.readthedocs.io/en/stable/operator-manual/cluster-bootstrapping/#app-of-apps-pattern-alternative).
Image Updater tracks the container images and rolls out new digests.

## Contents

* HTTP routing: Gateway API on the Traefik bundled with k3s
* TLS certificates: cert-manager
* Databases: MySQL, PostgreSQL, and MongoDB
* Secrets: HashiCorp Vault and Vault Secrets Operator
* Single sign-on: authentik
* Monitoring: Grafana and Prometheus
* Daily backups of the cluster, database dumps, and Vault snapshots: Velero

## Bootstrap

The root application is not part of this repository. Create it once per cluster:

```sh
argocd app create apps \
  --repo https://github.com/wlstmd/lab.git --path apps \
  --dest-server https://kubernetes.default.svc --dest-namespace argocd \
  --sync-policy automated --auto-prune --self-heal \
  --sync-option ServerSideApply=true --sync-option ApplyOutOfSyncOnly=true
```

## Sync Status

<!-- SYNC_TABLE_START -->

<table>
  <tr>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=argocd&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=argocd-image-updater&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=authentik&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=daily-ai&revision=false&showAppName=true" width="200px" /></td>
  </tr>
  <tr>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=database&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=dormitory&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=gateway&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=ipgim-letter&revision=false&showAppName=true" width="200px" /></td>
  </tr>
  <tr>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=keycap&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=kmu-room-finder&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=minwon-ai&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=monitoring&revision=false&showAppName=true" width="200px" /></td>
  </tr>
  <tr>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=portfolio&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=root&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=spotify&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=terminal&revision=false&showAppName=true" width="200px" /></td>
  </tr>
  <tr>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=tree&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=vault&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=vault-secrets-operator&revision=false&showAppName=true" width="200px" /></td>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=velero&revision=false&showAppName=true" width="200px" /></td>
  </tr>
  <tr>
    <td><img src="https://argo.wlstmd.cloud/api/badge?name=visualized&revision=false&showAppName=true" width="200px" /></td>
  </tr>
</table>

<!-- SYNC_TABLE_END -->

## Rights

&copy; 2026. wlstmd.
