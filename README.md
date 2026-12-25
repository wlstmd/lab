![](./docs/banner.svg)

# wlstmd/lab

**lab** is the single source of truth repository containing Kubernetes resource manifest files for my Homelab GitOps environment powered by ArgoCD.

Covered domains include, but are not limited to, apex and subdomains of https://wlstmd.cloud.

An ArgoCD instance continuously monitors the `apps` folder, which contains manifest files that reference each application's manifest directory. When updates occur, these manifests trigger full resource synchronization. More information on this pattern is here: [App of Apps](https://argo-cd.readthedocs.io/en/stable/operator-manual/cluster-bootstrapping/#app-of-apps-pattern-alternative).

## Contents

This repository defines many components of the Kubernetes cluster, such as:

* HTTP Routing (Traefik, Istio Ambient Gateway)
* TLS Certificate Management/Ordering (cert-manager)
* Observability (Grafana, Prometheus)
* GitOps Delivery (ArgoCD)
* Databases (MySQL, PostgreSQL, MongoDB)
* Secrets (Vault, Vault Secrets Operator)
* Cluster Backup (Velero)
* and Actual Service Components.

## Layout

```
apps/<name>.yml      ArgoCD Application, one per component (Helm chart and manifests together)
<name>/              Manifests of that component
  kustomization.yml
  deployment.yml, service.yml, pvc.yml, virtual-service.yml
  secret.yml         All Vault-backed secrets of the component
database/            Shared databases: mysql/, postgres/, mongo/
```

### Secrets

Values live only in Vault (KV v2, mount `secret`). Each `secret.yml` tells Vault Secrets Operator which path to sync.
All database passwords are in one path, `secret/database`.

### Adding a database

1. Add `<APP>_PASSWORD` to `secret/database` in Vault.
2. Add the user and database to `database/<engine>/init.sh`, and the variable to `deployment.yml` next to it.
   The init script runs only on an empty volume, so also run the same SQL once by hand.
3. Allow the app's namespace in `database/network-policy.yml`.
4. Read the password in `<app>/secret.yml` (see `dormitory/secret.yml`).

## Sync Status

<!-- SYNC_TABLE_START -->

<table>
  
  <tr>
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=apps&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=argocd&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=argocd-image-updater&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=authentik&revision=false&showAppName=true" width="200px" /><br /></td>
  </tr>
  
  <tr>
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=authentik-ingress&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=daily-ai&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=dormitory&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=grafana&revision=false&showAppName=true" width="200px" /><br /></td>
  </tr>
  
  <tr>
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=istio-ingress&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=keycap&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=kmu-room-finder&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=minwon-ai&revision=false&showAppName=true" width="200px" /><br /></td>
  </tr>
  
  <tr>
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=monitoring&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=prometheus&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=root&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=spotify&revision=false&showAppName=true" width="200px" /><br /></td>
  </tr>
  
  <tr>
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=terminal&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=tree&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=vault&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=vault-ingress&revision=false&showAppName=true" width="200px" /><br /></td>
  </tr>
  
  <tr>
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=vault-secrets-operator&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=velero&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=velero-secrets&revision=false&showAppName=true" width="200px" /><br /></td>
  
  
  
  <td><img src="https://argo.wlstmd.cloud/api/badge?name=visualized&revision=false&showAppName=true" width="200px" /><br /></td>
  </tr>
  
</table>

<!-- SYNC_TABLE_END -->

## Rights

&copy; 2026. wlstmd. MIT Licensed.
