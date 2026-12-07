export const openshiftHub = {
  metaTitle:
    "OpenShift Installation, Rebuild, Upgrade & Support | Ramatech",
  metaDescription:
    "OpenShift engineering: fresh install and rebuild, entitled upgrades, cluster health checks, GitOps, and day-two support. We install and operate—we do not sell Red Hat licenses.",
  h1: "OpenShift install, rebuild, upgrade, and day-two support",
  analyticsLabel: "openshift_hub",
  whatsappMessage:
    "Hi Ramatech, I want to discuss OpenShift installation or rebuild for our platform.",
  intro: [
    "Need a new OpenShift cluster, a fresh install on existing hardware, a supported upgrade, or day-two operations help? Ramatech installs and operates OpenShift—IPI and UPI—with cluster health checks and handover your team can run. We do not sell Red Hat licenses; you bring entitlements.",
    "Red Hat OpenShift Container Platform gives enterprises a production-grade Kubernetes foundation with built-in security, operator lifecycle management, and a consistent experience from development to operations. The difference between a cluster that survives its first audit and one that becomes a liability is rarely the install command. It is topology design, DNS and certificate discipline, storage class strategy, GitOps wiring, and observability baked in from day one.",
    "We work with CTOs, platform leads, and SRE teams on greenfield builds, rebuilds when an empty or lightly loaded cluster should start clean, regulated air-gapped environments, and migrations from VMware and legacy VMs onto OpenShift—including OpenShift Virtualization for VMs that cannot be containerised yet. Engagements end with documentation and optional business-hours support; extended coverage is agreed per engagement.",
  ],
  licensesDisclaimer:
    "You bring Red Hat subscriptions and support entitlements. Ramatech provides engineering services (install, migrate, operate, platform)—we are not a Red Hat license reseller and do not claim partner-tier status on this site.",
  whyRamatech: [
    "OpenShift installation (IPI and UPI) and fresh rebuild on existing hardware when that path fits",
    "Supported OpenShift (and ODF where in scope) upgrades toward a recommended stable release—with your entitlements",
    "Cluster health checks across operators and core platform function before and after change",
    "OpenShift Virtualization to run existing VMs alongside containers on one platform",
    "GitOps with Argo CD and OpenShift GitOps so day-two delivery stays repeatable",
  ],
  chooseServiceIntro:
    "Most teams come for install, rebuild, upgrade, or day-two support first. Start with the path that matches where your platform is today; GitOps and platform engineering sit alongside that work.",
  chooseService: [
    {
      situation: "You need a new cluster or a clean rebuild",
      text: "Installation covers IPI and UPI on bare metal, VMware, KVM, AWS (self-managed and ROSA), and air-gapped networks. When the cluster has little or no workload, a fresh install on the same hardware is often clearer than a long multi-hop in-place upgrade.",
      href: "/openshift/installation-services",
      label: "OpenShift installation services",
    },
    {
      situation: "You need an entitled upgrade or a health check",
      text: "Upgrade and support paths cover moving OpenShift (and ODF/Ceph when in scope) toward a recommended stable release with your Red Hat entitlements, plus cluster health checks before and after. We install and operate; we do not sell licenses.",
      href: "/openshift/upgrade-services",
      label: "OpenShift upgrade services",
    },
    {
      situation: "The cluster exists; workloads still need a safe path to production",
      text: "Deployment work covers GitOps pipelines with Argo CD, Helm packaging, Routes and Security Context Constraints, image promotion, and the hardening that production reviews ask for—hand-in-hand with the OpenShift platform you already run.",
      href: "/openshift/deployment-services",
      label: "OpenShift deployment services",
    },
    {
      situation: "Your team cannot keep up with day-two operations",
      text: "Managed and support services cover patching, capacity reviews, and incident escalation, with coverage hours agreed per engagement (business hours by default; extended on request) and handover documentation kept current.",
      href: "/openshift/managed-services",
      label: "Managed OpenShift services",
    },
  ],
  finalCta: {
    headline: "Book a free OpenShift consultation",
    bookLabel: "Book Consultation",
    whatsappLabel: "WhatsApp: +91 98282 41244",
  },
};
