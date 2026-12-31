import { ClientLine } from 'portfolio-jasper'

export function Default() {
  return (
    <ClientLine
      projects={[
        { client: 'Belastingdienst', period: 'April 2025 – Present' },
        { client: 'DICTU', period: 'June 2022 – May 2025' },
        { client: 'Schiphol Airport', period: 'August 2019 – February 2021' },
      ]}
    />
  )
}
