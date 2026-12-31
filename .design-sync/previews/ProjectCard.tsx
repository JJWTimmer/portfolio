import { ProjectCard } from 'portfolio-jasper'

export function Default() {
  return (
    <ProjectCard
      title="DevOps Engineer — Belastingdienst"
      company="Dojoo.io"
      period="April 2025 – Present"
      description="Greenfield system for new tax legislation — designed to become a reusable blueprint for future regulatory implementations across the department."
      bullets={[
        'Collaborated with the Solution Architect and team on a solid building block for future regulatory implementation.',
        'Led a team effort to get high code quality verified by SonarQube and SIG measurements.',
        'Built a DTAP environment for the team on OpenShift with fast Tekton pipelines and ArgoCD feature branch deployments.',
        'Conformed to the organizational Golden Path for software delivery including Observability, Security and Integration best practices.',
      ]}
      tech={['Java 21', 'Quarkus', 'Camunda', 'GitOps', 'MQ', 'OpenShift', 'Tekton', 'ArgoCD']}
    />
  )
}
