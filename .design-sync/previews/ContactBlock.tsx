import { ContactBlock } from 'portfolio-jasper'

// emailEncoded is base64: btoa("hello@example.com")
export function Default() {
  return (
    <div style={{ background: '#0f172a' }}>
      <ContactBlock emailEncoded="aGVsbG9AZXhhbXBsZS5jb20=" />
    </div>
  )
}
